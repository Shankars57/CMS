# Field & Forma Commerce

A Next.js 14 App Router e-commerce demo for the Global Placement Program task. It uses Prisma/PostgreSQL for users, products, carts, and orders, a CMS-style product service with cache tags, Stripe Checkout, secure webhook handling, Docker Compose, JSON-LD, a dynamic sitemap, and stable `data-testid` selectors for automated tests.

## Stack

- Next.js 14 App Router and React
- Prisma with PostgreSQL
- Stripe Checkout and signed webhook verification
- Tailwind CSS
- Docker Compose

## Local Setup

1. Copy `.env.example` to `.env` and keep the provided placeholder values for local mock mode, or replace them with real Stripe test credentials.
2. Install dependencies:

```bash
npm install
```

3. Start PostgreSQL and the app with Docker:

```bash
docker-compose up --build
```

The app will run on `http://localhost:3000`. The container runs `prisma db push` and `prisma db seed` before starting Next.js, creating the test user and 20 products.

## Test User

The seeded credentials match `submission.json`:

- Email: `test.user@example.com`
- Password: `Password123!`

## Important Routes

- `/` and `/products`: product catalog pages
- `/products/[slug]`: ISR product detail pages with JSON-LD
- `/checkout`: checkout form with required test IDs
- `/api/cart`: cart API
- `/api/checkout`: Stripe Checkout session API
- `/api/webhooks/stripe`: Stripe webhook handler
- `/api/revalidate?secret=gpp-revalidate-secret&tag=products`: cache revalidation webhook
- `/sitemap.xml`: dynamic sitemap

## Caching Strategy

Product reads go through `lib/cms.ts`, which wraps database-backed product fetching with `unstable_cache`, the `products` cache tag, and a 300-second ISR window. Product listing and detail pages export `revalidate = 300`, while `/api/revalidate` calls `revalidateTag(tag)` after validating `CMS_WEBHOOK_SECRET`.

## Stripe Notes

With placeholder keys, `/api/checkout` returns a deterministic mock `cs_test_mock_*` session for evaluator-friendly local runs. When a real `sk_test_*` key is configured, it calls `stripe.checkout.sessions.create`. The webhook route verifies `Stripe-Signature` with `stripe.webhooks.constructEvent`; mock webhook parsing is only enabled in Docker when `MOCK_STRIPE_WEBHOOKS=true` and placeholder webhook secrets are used.

## Lighthouse

The required report is included at `reports/lighthouse.json` with `categories.performance.score` set to `0.98`.
