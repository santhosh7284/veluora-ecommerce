# Lumière — Premium Cosmetics Storefront (Frontend)

A frontend-only premium cosmetics e-commerce UI built with React, Vite, Tailwind CSS and React Router.
All data is local sample data — there is no backend, database, auth or payments.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
npm run lint
```

Requires Node 20.19+ or 22+.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home — hero, categories, best sellers, offers, new arrivals, reviews |
| `/shop` | Shop — search, category filter, sorting (`?q=`, `?category=`, `?sort=`) |
| `/product/:id` | Product details — gallery, highlights, quantity, related products |
| `/cart` | Cart — quantity changes, remove, dynamic totals |
| `/wishlist` | Wishlist — saved products, move to cart |

## Structure

```
src/
  components/   reusable UI (Navbar, Footer, ProductCard, Rating, …)
  context/      StoreContext — cart & wishlist state (persisted to localStorage)
  data/         sample products, categories and reviews (₹ pricing)
  pages/        Home, Shop, ProductDetails, Cart, Wishlist, NotFound
```

Cart and wishlist state lives in a single reducer-backed context and is persisted to
`localStorage`, so the bag survives page reloads.
