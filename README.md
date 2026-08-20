# Mini Bow 🎀

A cute, handmade accessories storefront built with **Next.js 16** (App Router), **Tailwind CSS v4**, **Mongoose**, and TypeScript.

## Features

- **Storefront** — homepage, shop with search + category/tag filters, product pages, cart, checkout, wishlist, and order tracking.
- **Rewards** — free **Mini Bow Passport** (+1 stamp per order, rewards at milestones) and **Golden Tickets** (one surprise prize per ticket).
- **Admin panel** (`/admin`) — manage products, update order statuses (placed → packed → shipped → delivered), generate/redeem Golden Tickets, view passport customers, and configure payment gateways.
- **Payment gateways** — configurable admin UI for Razorpay, PayU, Paytm, Google Pay, and Stripe. Settings persist to `data/payment-settings.json`; enabled gateways appear automatically at checkout.
- **Newsletter** — working signup that persists to `data/newsletter-subscribers.json`.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment

Copy `.env.local.example` to `.env.local`:

```bash
MONGODB_URI=
ADMIN_EMAIL=
ADMIN_PASSWORD=
SESSION_SECRET=
```

- **MONGODB_URI** — if left empty, the store falls back to the built-in seed catalog (`src/lib/seed.mts`) so the site still works without a database. Orders, customers, and tickets need Mongo.
- **ADMIN_PASSWORD** (min 8 chars) — protects `/admin` and the write APIs. Leave empty during development to keep the admin area open.

### Seed the catalog

```bash
npm run seed
```

Loads 60+ products from `src/lib/seed.mts` (bows, clips, gift sets, stickers, and mystery items).

## File-based data (no DB needed)

| Feature | File |
| --- | --- |
| Payment gateway settings | `data/payment-settings.json` |
| Newsletter subscribers | `data/newsletter-subscribers.json` |

Both are written automatically and work without MongoDB.

## Useful scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run seed` | Seed products into MongoDB |

## Project structure

```
src/
  app/            # routes (pages + API)
    admin/        # admin dashboard, orders, tickets, customers, payments
    api/          # products, orders, customers, golden-tickets, payments, newsletter
  components/
    layout/       # header, footer, newsletter, socials
    ui/           # buttons, cards, reveal, art
    shop/ cart/ checkout/ track/ wishlist/ admin/ auth/
  lib/            # data, seed, shipping, coupons, rewards, payments, models
```
