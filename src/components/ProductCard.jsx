import { Link } from 'react-router-dom';
import { discountPercent, formatPrice } from '../data/products';
import { useStore } from '../context/StoreContext';
import { BagIcon, HeartIcon } from './Icons';
import Rating from './Rating';

export default function ProductCard({ product }) {
  const { addToCart, isInCart, toggleWishlist, isWishlisted } = useStore();
  const discount = discountPercent(product);
  const wishlisted = isWishlisted(product.id);
  const inCart = isInCart(product.id);

  return (
    <article className="group card flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(28,25,23,0.45)]">
      <div className="relative overflow-hidden bg-blush-50">
        <Link to={`/product/${product.id}`} aria-label={product.name}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[11px] font-medium text-white">
            {discount}% OFF
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wishlisted}
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 backdrop-blur transition-colors ${
            wishlisted ? 'text-blush-600' : 'text-ink/60 hover:text-blush-500'
          }`}
        >
          <HeartIcon className="h-4 w-4" filled={wishlisted} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-[11px] uppercase tracking-[0.18em] text-ink/45">{product.brand}</p>

        <Link
          to={`/product/${product.id}`}
          className="line-clamp-2 text-sm font-medium leading-snug text-ink transition-colors hover:text-blush-600"
        >
          {product.name}
        </Link>

        <Rating value={product.rating} reviews={product.reviews} />

        <div className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="text-base font-semibold">{formatPrice(product.price)}</span>
          <span className="text-xs text-ink/40 line-through">
            {formatPrice(product.originalPrice)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => addToCart(product.id)}
          className="btn-outline mt-2 w-full"
        >
          <BagIcon className="h-4 w-4" />
          {inCart ? 'Add Again' : 'Add to Cart'}
        </button>
      </div>
    </article>
  );
}
