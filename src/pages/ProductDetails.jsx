import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';
import QuantityStepper from '../components/QuantityStepper';
import Rating from '../components/Rating';
import SectionHeading from '../components/SectionHeading';
import NotFound from './NotFound';
import { BagIcon, HeartIcon, LeafIcon, ShieldIcon, TruckIcon } from '../components/Icons';
import { useStore } from '../context/StoreContext';
import {
  categoryName,
  discountPercent,
  formatPrice,
  getProductById,
  products,
  reviewsList,
} from '../data/products';

export default function ProductDetails() {
  const { id } = useParams();
  // Remount per product so local state (quantity) resets on navigation.
  return <ProductDetailsView key={id} id={id} />;
}

function ProductDetailsView({ id }) {
  const product = getProductById(id);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  if (!product) return <NotFound />;

  const discount = discountPercent(product);
  const wishlisted = isWishlisted(product.id);
  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container-page py-8">
      <nav className="text-xs text-ink/50">
        <Link to="/" className="hover:text-blush-600">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-blush-600">
          {categoryName(product.category)}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink/70">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl bg-blush-50">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-[4/5] w-full object-cover"
          />
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-ink/45">{product.brand}</p>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            {product.name}
          </h1>

          <div className="mt-3">
            <Rating value={product.rating} reviews={product.reviews} size="lg" />
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-semibold">{formatPrice(product.price)}</span>
            <span className="text-base text-ink/40 line-through">
              {formatPrice(product.originalPrice)}
            </span>
            {discount > 0 && (
              <span className="rounded-full bg-blush-100 px-3 py-1 text-xs font-medium text-blush-600">
                {discount}% off
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-ink/50">Inclusive of all taxes · {product.shade}</p>

          <p className="mt-6 text-sm leading-relaxed text-ink/70">{product.description}</p>

          <ul className="mt-6 space-y-2">
            {product.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2 text-sm text-ink/70">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blush-400" />
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <QuantityStepper value={quantity} onChange={setQuantity} />
            <button
              type="button"
              onClick={() => addToCart(product.id, quantity)}
              className="btn-primary flex-1 px-8 py-3 sm:flex-none"
            >
              <BagIcon className="h-4 w-4" />
              Add to Cart
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-pressed={wishlisted}
              className={`btn-outline px-6 py-3 ${wishlisted ? 'border-blush-400 text-blush-600' : ''}`}
            >
              <HeartIcon className="h-4 w-4" filled={wishlisted} />
              {wishlisted ? 'Wishlisted' : 'Wishlist'}
            </button>
          </div>

          <div className="mt-8 grid gap-4 border-t border-ink/10 pt-6 sm:grid-cols-3">
            {[
              [TruckIcon, 'Free delivery', 'On orders above ₹999'],
              [LeafIcon, 'Clean formula', 'Vegan & cruelty-free'],
              [ShieldIcon, 'Authentic', '100% genuine products'],
            ].map(([Icon, title, text]) => (
              <div key={title} className="flex items-start gap-2">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-blush-500" />
                <div>
                  <p className="text-xs font-medium">{title}</p>
                  <p className="text-xs text-ink/55">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-16">
        <SectionHeading eyebrow="Reviews" title="Customer reviews" />
        <div className="grid gap-5 md:grid-cols-3">
          {reviewsList.map((review) => (
            <figure key={review.id} className="card p-6">
              <Rating value={review.rating} />
              <blockquote className="mt-4 text-sm leading-relaxed text-ink/75">
                “{review.text}”
              </blockquote>
              <figcaption className="mt-5 text-sm font-medium">
                {review.name}
                <span className="ml-2 text-xs font-normal text-ink/50">{review.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-16">
          <SectionHeading
            eyebrow="You may also like"
            title={`More in ${categoryName(product.category)}`}
            linkTo={`/shop?category=${product.category}`}
            linkLabel="View all"
          />
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
