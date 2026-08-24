import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import { BagIcon, HeartIcon, TrashIcon } from '../components/Icons';
import Rating from '../components/Rating';
import { useStore } from '../context/StoreContext';
import { discountPercent, formatPrice } from '../data/products';

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist, addToCart, isInCart } = useStore();

  if (wishlistItems.length === 0) {
    return (
      <div className="container-page py-16">
        <EmptyState
          icon={<HeartIcon className="h-6 w-6" />}
          title="Your wishlist is empty"
          description="Tap the heart on any product to save it here for later."
        />
      </div>
    );
  }

  const moveAllToCart = () => {
    wishlistItems.forEach((item) => {
      addToCart(item.id);
      removeFromWishlist(item.id);
    });
  };

  return (
    <div className="container-page py-10">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Saved for later</p>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Your Wishlist</h1>
          <p className="mt-2 text-sm text-ink/60">
            {wishlistItems.length} item{wishlistItems.length === 1 ? '' : 's'} saved
          </p>
        </div>
        <button type="button" onClick={moveAllToCart} className="btn-outline">
          <BagIcon className="h-4 w-4" />
          Move all to cart
        </button>
      </header>

      <ul className="mt-8 space-y-4">
        {wishlistItems.map((item) => (
          <li key={item.id} className="card flex gap-4 p-4">
            <Link to={`/product/${item.id}`} className="shrink-0">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="h-28 w-24 rounded-xl object-cover sm:h-32 sm:w-28"
              />
            </Link>

            <div className="flex flex-1 flex-col">
              <p className="text-[11px] uppercase tracking-[0.18em] text-ink/45">{item.brand}</p>
              <Link
                to={`/product/${item.id}`}
                className="mt-1 text-sm font-medium leading-snug hover:text-blush-600"
              >
                {item.name}
              </Link>
              <div className="mt-1">
                <Rating value={item.rating} reviews={item.reviews} />
              </div>

              <div className="mt-2 flex flex-wrap items-baseline gap-2">
                <span className="text-sm font-semibold">{formatPrice(item.price)}</span>
                <span className="text-xs text-ink/40 line-through">
                  {formatPrice(item.originalPrice)}
                </span>
                <span className="text-xs font-medium text-blush-600">
                  {discountPercent(item)}% off
                </span>
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
                <button type="button" onClick={() => addToCart(item.id)} className="btn-outline">
                  <BagIcon className="h-4 w-4" />
                  {isInCart(item.id) ? 'Add Again' : 'Add to Cart'}
                </button>
                <button
                  type="button"
                  onClick={() => removeFromWishlist(item.id)}
                  className="btn-ghost px-0 text-xs"
                >
                  <TrashIcon className="h-4 w-4" />
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
