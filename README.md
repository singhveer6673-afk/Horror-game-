# MASTI MART

Production-oriented Indian e-commerce/dropshipping starter built with React, TypeScript, Vite, Tailwind, Netlify Functions, Supabase, Razorpay and CJdropshipping service boundaries.

## Structure
- `src/components`, `src/pages`, `src/contexts`, `src/lib`, `src/types`: storefront, account, checkout, cart and admin UI.
- `netlify/functions`: secure server-only APIs for Razorpay order creation, payment verification, webhooks and CJ product search proxy.
- `supabase/migrations`: PostgreSQL schema, constraints, indexes and RLS policies.
- `supabase/seed.sql`: safe demo seed notes/categories.

## Setup
1. Install dependencies: `npm install`.
2. Copy `.env.example` to `.env` and fill values. Never expose service-role, Razorpay secret or CJ tokens in browser variables.
3. Run locally: `npm run dev`.
4. Build: `npm run build`.

## Required environment variables
See `.env.example` for Supabase URL/anon key, server-only Supabase service role, Razorpay key/secret/webhook secret, CJ API key/access token/base URL and `APP_URL`.

## Supabase
Run `supabase/migrations/001_masti_mart_schema.sql` in Supabase SQL editor or CLI. Create an admin by inserting the user's auth UUID into `admin_users`. RLS limits customer data to owners and product writes to admins.

## Razorpay
Set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET` in Netlify. Frontend calls `/api/razorpay-create-order`; the function recalculates totals from server catalog data and `/api/razorpay-verify-payment` verifies signatures before any paid state should be persisted.

## CJdropshipping
Set CJ variables server-side. `/api/cj-products?q=` proxies product search without exposing credentials. Use the schema tables `cj_products`, `cj_variants`, `cj_orders`, and `inventory_sync_logs` for import, stock sync, fulfillment and tracking status.

## Netlify deployment
Connect the repository, set build command `npm run build`, publish `dist`, and add the environment variables. `netlify.toml` maps `/api/*` to functions and supports SPA redirects.

## Test checklist
- Authentication: Supabase email/password, Google provider, password reset and email verification after project config.
- Cart: add, remove, quantity bounds, guest local persistence.
- Checkout: customer, address, summary and payment step.
- Payments: Razorpay order creation, signature verification, failed payment and webhook idempotency with real test keys.
- Admin: add user to `admin_users`, verify unauthorized users cannot mutate products.
- CJ: configure sandbox credentials, test search/import, inventory sync failure does not mark products out of stock, test paid-order-only fulfillment.
- Responsive/error states: mobile navigation, empty cart/search, product not found and payment/CJ config failures.
