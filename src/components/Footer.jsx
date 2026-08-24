import { Link } from 'react-router-dom';
import { categories } from '../data/products';

const help = ['Track Your Order', 'Shipping & Delivery', 'Returns & Refunds', 'Contact Us', 'FAQs'];
const about = ['Our Story', 'Ingredients', 'Sustainability', 'Store Locator', 'Careers'];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-ink/10 bg-white">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-semibold">Lumière</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/60">
            Clean, dermatologist-tested beauty crafted in small batches. Cruelty-free formulations
            for every skin tone and type.
          </p>
          <form className="mt-5 flex max-w-xs gap-2" onSubmit={(event) => event.preventDefault()}>
            <input
              type="email"
              required
              placeholder="Email address"
              aria-label="Email address"
              className="w-full rounded-full border border-ink/15 bg-cream px-4 py-2.5 text-sm outline-none focus:border-ink/40"
            />
            <button type="submit" className="btn-primary shrink-0">
              Join
            </button>
          </form>
        </div>

        <FooterColumn title="Shop">
          {categories.slice(0, 6).map((category) => (
            <li key={category.slug}>
              <Link className="hover:text-blush-600" to={`/shop?category=${category.slug}`}>
                {category.name}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Help">
          {help.map((item) => (
            <li key={item}>
              <span className="cursor-default">{item}</span>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="About">
          {about.map((item) => (
            <li key={item}>
              <span className="cursor-default">{item}</span>
            </li>
          ))}
        </FooterColumn>
      </div>

      <div className="border-t border-ink/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-ink/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Lumière Beauty. All rights reserved.</p>
          <p>Prices inclusive of all taxes · Secure payments · Made in India</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }) {
  return (
    <div>
      <p className="eyebrow">{title}</p>
      <ul className="mt-4 space-y-2.5 text-sm text-ink/65">{children}</ul>
    </div>
  );
}
