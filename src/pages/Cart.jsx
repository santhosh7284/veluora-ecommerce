import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import QuantityStepper from '../components/QuantityStepper';
import { BagIcon, HeartIcon, TrashIcon } from '../components/Icons';
import { useStore } from '../context/StoreContext';
import { discountPercent, formatPrice } from '../data/products';

export default function Cart() {
  const {
    cartItems,
    cartCount,
    subtotal,
    savings,
    shipping,
    total,
    setQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  if (cartItems.length === 0) {
    return (
      <div className="container-page py-16">
        <EmptyState
          icon={<BagIcon className="h-6 w-6" />}
          title="Your bag is empty"
          description="Discover our best sellers and add your favourites to the bag."
        />
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Shopping bag</p>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Your Cart</h1>
          <p className="mt-2 text-sm text-ink/60">
            {cartCount} item{cartCount === 1 ? '' : 's'} in your bag
          </p>
        </div>
        <button type="button" onClick={clearCart} className="btn-ghost px-0 text-sm">
          Clear cart
        </button>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-4">
          {cartItems.map((item) => (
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
                <p className="mt-1 text-xs text-ink/50">{item.shade}</p>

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
                  <QuantityStepper
                    value={item.quantity}
                    onChange={(next) => setQuantity(item.id, next)}
                  />
                  <button
                    type="button"
                    onClick={() => toggleWishlist(item.id)}
                    className="btn-ghost px-0 text-xs"
                  >
                    <HeartIcon className="h-4 w-4" filled={isWishlisted(item.id)} />
                    {isWishlisted(item.id) ? 'Wishlisted' : 'Save for later'}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="btn-ghost px-0 text-xs"
                  >
                    <TrashIcon className="h-4 w-4" />
                    Remove
                  </button>
                </div>
              </div>

              <p className="hidden self-center text-sm font-semibold sm:block">
                {formatPrice(item.price * item.quantity)}
              </p>
            </li>
          ))}
        </ul>

        <aside className="card h-fit p-6 lg:sticky lg:top-28">
          <h2 className="font-display text-2xl font-semibold">Order Summary</h2>

          <dl className="mt-5 space-y-3 text-sm">
            <Row label={`Subtotal (${cartCount} items)`} value={formatPrice(subtotal)} />
            <Row label="Discount savings" value={`− ${formatPrice(savings)}`} accent />
            <Row
              label="Shipping"
              value={shipping === 0 ? 'Free' : formatPrice(shipping)}
              accent={shipping === 0}
            />
            <div className="border-t border-ink/10 pt-3">
              <Row label="Total" value={formatPrice(total)} bold />
            </div>
          </dl>

          {shipping > 0 && (
            <p className="mt-3 rounded-xl bg-blush-50 px-3 py-2 text-xs text-blush-600">
              Add {formatPrice(999 - subtotal)} more to unlock free shipping.
            </p>
          )}

          <button type="button" className="btn-primary mt-6 w-full py-3">
            Proceed to Checkout
          </button>
          <Link to="/shop" className="btn-ghost mt-2 w-full text-sm">
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value, accent = false, bold = false }) {
  return (
    <div className="flex items-center justify-between">
      <dt className={bold ? 'font-medium' : 'text-ink/60'}>{label}</dt>
      <dd className={`${bold ? 'text-lg font-semibold' : ''} ${accent ? 'text-blush-600' : ''}`}>
        {value}
      </dd>
    </div>
  );
}
