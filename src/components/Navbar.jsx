import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { categories } from '../data/products';
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon } from './Icons';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop All' },
  { to: '/shop?category=makeup', label: 'Makeup' },
  { to: '/shop?category=serum', label: 'Skincare' },
  { to: '/shop?category=perfume', label: 'Fragrance' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { cartCount, wishlistItems } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  const submitSearch = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
    setQuery('');
    closeMenu();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-cream/90 backdrop-blur">
      <p className="bg-ink py-2 text-center text-[11px] uppercase tracking-[0.2em] text-cream">
        Free shipping on orders above ₹999 · Extra 10% off with code LUMIERE10
      </p>

      <div className="container-page flex h-16 items-center gap-4 lg:h-20">
        <button
          type="button"
          className="btn-ghost -ml-3 px-3 lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>

        <Link to="/" className="font-display text-2xl font-semibold tracking-wide lg:text-[28px]">
          Lumière
          <span className="ml-1 hidden text-[10px] uppercase tracking-[0.3em] text-ink/40 sm:inline">
            Beauty
          </span>
        </Link>

        <nav className="ml-6 hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm transition-colors hover:text-blush-600 ${
                  isActive && location.search === '' ? 'text-blush-600' : 'text-ink/75'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <form onSubmit={submitSearch} className="ml-auto hidden md:block">
          <label className="relative block w-56 lg:w-72">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              type="search"
              placeholder="Search products, brands…"
              aria-label="Search products"
              className="w-full rounded-full border border-ink/10 bg-white py-2.5 pl-9 pr-4 text-sm outline-none transition focus:border-ink/30"
            />
          </label>
        </form>

        <div className="ml-auto flex items-center gap-1 md:ml-2">
          <Link to="/wishlist" className="btn-ghost relative px-3" aria-label="Wishlist">
            <HeartIcon className="h-5 w-5" />
            {wishlistItems.length > 0 && <Badge count={wishlistItems.length} />}
          </Link>
          <Link to="/cart" className="btn-ghost relative px-3" aria-label="Cart">
            <BagIcon className="h-5 w-5" />
            {cartCount > 0 && <Badge count={cartCount} />}
          </Link>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-ink/5 bg-cream px-4 pb-6 pt-4 lg:hidden">
          <form onSubmit={submitSearch} className="mb-4 md:hidden">
            <label className="relative block">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="search"
                placeholder="Search products, brands…"
                aria-label="Search products"
                className="w-full rounded-full border border-ink/10 bg-white py-2.5 pl-9 pr-4 text-sm outline-none focus:border-ink/30"
              />
            </label>
          </form>

          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                className="border-b border-ink/5 py-3 text-sm text-ink/80"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="mt-5 eyebrow">Categories</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {categories.map((category) => (
              <Link
                key={category.slug}
                to={`/shop?category=${category.slug}`}
                onClick={closeMenu}
                className="rounded-full border border-ink/10 bg-white px-3 py-1.5 text-xs text-ink/70"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Badge({ count }) {
  return (
    <span className="absolute right-1 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-blush-600 px-1 text-[10px] font-medium text-white">
      {count}
    </span>
  );
}
