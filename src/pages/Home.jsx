import { Link } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';
import SectionHeading from '../components/SectionHeading';
import Rating from '../components/Rating';
import { LeafIcon, ShieldIcon, SparkleIcon, TruckIcon } from '../components/Icons';
import {
  categories,
  discountPercent,
  formatPrice,
  products,
  reviewsList,
} from '../data/products';

const perks = [
  { icon: TruckIcon, title: 'Free shipping', text: 'On all prepaid orders above ₹999' },
  { icon: LeafIcon, title: 'Clean formulas', text: 'Cruelty-free, vegan & paraben-free' },
  { icon: ShieldIcon, title: '100% authentic', text: 'Sourced directly from brands' },
  { icon: SparkleIcon, title: 'Free samples', text: 'Two deluxe samples with every order' },
];

const bestSellers = products.filter((p) => p.tags.includes('bestseller')).slice(0, 8);
const newArrivals = products.filter((p) => p.tags.includes('new')).slice(0, 8);
const offers = products
  .filter((p) => p.tags.includes('offer'))
  .sort((a, b) => discountPercent(b) - discountPercent(a))
  .slice(0, 4);

export default function Home() {
  return (
    <>
      <Hero />
      <Perks />
      <CategoryStrip />

      <section className="container-page mt-20">
        <SectionHeading
          eyebrow="Loved by 2 lakh+ customers"
          title="Best Sellers"
          description="The cult favourites our community keeps coming back to, month after month."
          linkTo="/shop?sort=rating"
          linkLabel="View all"
        />
        <ProductGrid products={bestSellers} />
      </section>

      <OfferBanner />

      <section className="container-page mt-20">
        <SectionHeading
          eyebrow="Fresh in"
          title="New Arrivals"
          description="Just landed — the newest formulations from our house brands."
          linkTo="/shop?sort=newest"
          linkLabel="View all"
        />
        <ProductGrid products={newArrivals} />
      </section>

      <section className="container-page mt-20">
        <SectionHeading
          eyebrow="Limited time"
          title="Special Offers"
          description="Up to 40% off on select edits. Prices drop automatically at checkout."
          linkTo="/shop?sort=discount"
          linkLabel="Shop offers"
        />
        <ProductGrid products={offers} />
      </section>

      <Reviews />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-blush-50">
      <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
        <div className="animate-fade-up">
          <p className="eyebrow">New season · Skin first</p>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            Beauty that feels
            <span className="block italic text-blush-600">effortlessly luminous</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/65 sm:text-base">
            Dermatologist-tested skincare, high-performance makeup and fine fragrance — crafted with
            clean ingredients and made for Indian skin.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className="btn-primary px-7 py-3">
              Shop the collection
            </Link>
            <Link to="/shop?sort=discount" className="btn-outline px-7 py-3">
              Explore offers
            </Link>
          </div>
          <dl className="mt-10 flex gap-8">
            {[
              ['4.8/5', 'Average rating'],
              ['2L+', 'Happy customers'],
              ['30+', 'Curated products'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-2xl font-semibold">{value}</dt>
                <dd className="text-xs text-ink/55">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[2rem]">
            <img
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=80"
              alt="Premium cosmetics flatlay"
              className="h-[380px] w-full object-cover sm:h-[460px] lg:h-[540px]"
            />
          </div>
          <div className="absolute -bottom-6 left-4 hidden w-56 rounded-2xl bg-white p-4 shadow-lg sm:block">
            <p className="eyebrow">Bestseller</p>
            <p className="mt-1 text-sm font-medium">10% Niacinamide Serum</p>
            <p className="mt-1 text-sm">
              <span className="font-semibold">{formatPrice(949)}</span>{' '}
              <span className="text-xs text-ink/40 line-through">{formatPrice(1399)}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Perks() {
  return (
    <section className="border-y border-ink/5 bg-white">
      <div className="container-page grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {perks.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-start gap-3">
            <Icon className="mt-0.5 h-6 w-6 shrink-0 text-blush-500" />
            <div>
              <p className="text-sm font-medium">{title}</p>
              <p className="text-xs text-ink/55">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CategoryStrip() {
  return (
    <section className="container-page mt-16">
      <SectionHeading
        eyebrow="Shop by category"
        title="Find your ritual"
        linkTo="/shop"
        linkLabel="Shop all"
      />
      <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5">
        {categories.map((category) => (
          <Link
            key={category.slug}
            to={`/shop?category=${category.slug}`}
            className="group w-36 shrink-0 snap-start text-center sm:w-auto"
          >
            <div className="overflow-hidden rounded-2xl bg-blush-50">
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 text-sm font-medium transition-colors group-hover:text-blush-600">
              {category.name}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function OfferBanner() {
  return (
    <section className="container-page mt-20">
      <div className="grid overflow-hidden rounded-3xl bg-ink text-cream md:grid-cols-2">
        <div className="flex flex-col justify-center p-10 lg:p-14">
          <p className="text-xs uppercase tracking-[0.25em] text-blush-300">Festive edit</p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight lg:text-5xl">
            Flat 40% off on the glow essentials
          </h2>
          <p className="mt-4 max-w-sm text-sm text-cream/70">
            Serums, sunscreens and gift-ready sets — curated at their best prices of the season. Use
            code <span className="text-white">LUMIERE10</span> for an extra 10% off.
          </p>
          <Link to="/shop?sort=discount" className="btn mt-8 w-fit bg-cream px-7 py-3 text-ink hover:bg-blush-200">
            Shop the edit
          </Link>
        </div>
        <img
          src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80"
          alt="Festive beauty edit"
          loading="lazy"
          className="h-64 w-full object-cover md:h-full"
        />
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="container-page mt-20">
      <SectionHeading
        eyebrow="Real results"
        title="What our customers say"
        description="Verified reviews from shoppers across India."
      />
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
  );
}
