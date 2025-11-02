# Luxora Studio – Fashion E-commerce Platform

Luxora Studio delivers a luxury-ready fashion storefront with a modern, minimalist interface and a fully featured commerce engine. It includes catalog browsing, account management, cart persistence, Stripe-powered checkout, and editorial storytelling pages.

## Tech Stack

- **Framework:** Next.js App Router (React 19)
- **Styling:** Tailwind CSS utility system with custom design tokens
- **Auth:** NextAuth.js (Prisma adapter, credentials + optional Google OAuth)
- **Database:** PostgreSQL (Prisma ORM)
- **Payments:** Stripe Checkout & webhooks
- **Runtime:** Node.js (optimized for Vercel deployment)

## Features

- Hero-driven home experience highlighting featured capsules and lookbook imagery
- Dynamic product catalog with filtering, category collections, and rich detail pages
- Variant-aware cart with guest + authenticated persistence and inventory checks
- Secure checkout flow that creates orders, redirects to Stripe, and processes webhooks
- Account dashboard with protected routes and order history
- Editorial support pages (lookbook, appointments, shipping, FAQs, policies)

## Project Structure

```
app/                # App Router pages, layouts, and API routes
components/         # Reusable UI, auth, store, cart, and checkout components
lib/                # Prisma client, NextAuth config, cart utilities, Stripe helper
prisma/schema.prisma# PostgreSQL data model
prisma/seed.ts      # Seed data for categories, products, and variants
types/              # Shared TypeScript types
```

## Getting Started

```bash
npm install
npm run prisma:generate
npm run dev
```

Visit http://localhost:3000 to explore the storefront locally.

### Environment Variables

Copy `.env.example` to `.env` and configure:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-random-secret"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
STRIPE_PRICE_LOOKUP_KEY_STANDARD="price_lookup_key"
GOOGLE_CLIENT_ID="optional"
GOOGLE_CLIENT_SECRET="optional"
```

> Google OAuth is optional—the provider is registered only when the IDs are present.

### Database & Seed Data

Provision a PostgreSQL instance, then:

```bash
npm run prisma:migrate:dev   # or npm run prisma:push during development
npm run db:seed
```

The seed script provisions core categories, products, variants, and inventory.

### Stripe Checkout & Webhooks

Create a Checkout webhook pointing to `/api/stripe/webhook` handling `checkout.session.completed`. During local development, forward events with the Stripe CLI:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Lint the project |
| `npm run prisma:generate` | Generate Prisma Client |
| `npm run prisma:migrate:dev` | Apply Prisma migrations in development |
| `npm run prisma:push` | Push the schema to the database (non-destructive) |
| `npm run db:seed` | Seed sample catalog data |

## Deployment Checklist

1. Configure environment variables in Vercel (matching `.env.example`).
2. Ensure PostgreSQL and Stripe credentials are available to the production runtime.
3. Run `npm run build` locally to verify the bundle.
4. Deploy with `vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-4b6197ad` (per user instructions).
5. Configure Stripe webhook to hit the deployed `/api/stripe/webhook` endpoint.

Luxora Studio is now ready for production release.
