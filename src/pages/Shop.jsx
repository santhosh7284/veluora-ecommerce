import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';
import EmptyState from '../components/EmptyState';
import { SearchIcon } from '../components/Icons';
import { categories, categoryName, discountPercent, products } from '../data/products';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'discount', label: 'Discount' },
  { value: 'newest', label: 'Newest First' },
];

function sortProducts(list, sort) {
  const sorted = [...list];
  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'discount':
      return sorted.sort((a, b) => discountPercent(b) - discountPercent(a));
    case 'newest':
      return sorted.sort(
        (a, b) => Number(b.tags.includes('new')) - Number(a.tags.includes('new')),
      );
    default:
      return sorted;
  }
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const category = searchParams.get('category') ?? 'all';
  const sort = searchParams.get('sort') ?? 'featured';

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || (key === 'sort' && value === 'featured')) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const visibleProducts = useMemo(() => {
    const term = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory = category === 'all' || product.category === category;
      const matchesQuery =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term) ||
        categoryName(product.category).toLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    });
    return sortProducts(filtered, sort);
  }, [query, category, sort]);

  const heading = category === 'all' ? 'All Products' : categoryName(category);

  return (
    <div className="container-page py-10">
      <header>
        <p className="eyebrow">Shop</p>
        <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">{heading}</h1>
        <p className="mt-2 text-sm text-ink/60">
          {visibleProducts.length} product{visibleProducts.length === 1 ? '' : 's'}
          {query && ` for “${query}”`}
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative block w-full lg:max-w-sm">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <input
            type="search"
            value={query}
            onChange={(event) => updateParam('q', event.target.value)}
            placeholder="Search by product or brand…"
            aria-label="Search products"
            className="w-full rounded-full border border-ink/10 bg-white py-2.5 pl-9 pr-4 text-sm outline-none focus:border-ink/30"
          />
        </label>

        <label className="flex items-center gap-2 text-sm text-ink/60">
          Sort by
          <select
            value={sort}
            onChange={(event) => updateParam('sort', event.target.value)}
            className="rounded-full border border-ink/10 bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-ink/30"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <FilterChip
          active={category === 'all'}
          onClick={() => updateParam('category', 'all')}
          label="All"
        />
        {categories.map((item) => (
          <FilterChip
            key={item.slug}
            active={category === item.slug}
            onClick={() => updateParam('category', item.slug)}
            label={item.name}
          />
        ))}
      </div>

      <div className="mt-8">
        {visibleProducts.length > 0 ? (
          <ProductGrid products={visibleProducts} />
        ) : (
          <EmptyState
            title="No products found"
            description="Try a different search term or browse another category."
            actionTo="/shop"
            actionLabel="Clear filters"
          />
        )}
      </div>
    </div>
  );
}

function FilterChip({ active, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
        active
          ? 'border-ink bg-ink text-white'
          : 'border-ink/10 bg-white text-ink/70 hover:border-ink/30'
      }`}
    >
      {label}
    </button>
  );
}
