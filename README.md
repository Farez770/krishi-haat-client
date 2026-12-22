# KrishiHaat — Farm-to-Table Pre-order Platform

![Next.js 16](https://img.shields.io/badge/Next.js-16-171717)
![React 19](https://img.shields.io/badge/React-19-087EA4)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![HeroUI](https://img.shields.io/badge/HeroUI-14532D)
![Stripe sandbox](https://img.shields.io/badge/Stripe-sandbox-635BFF)

KrishiHaat connects verified Bangladeshi farmers and cooperatives with buyers who want to reserve fresh produce before harvest. Buyers can see the farm, harvest date, stock, and price before ordering. Operators can gauge demand in advance and plan harvesting, packing, and delivery.

## Project links

| Resource | Location |
| --- | --- |
| Live website | `<deployed-client-url>` — deployment URL pending |
| Client source | [krishi-haat-client](https://github.com/Farez770/krishi-haat-client) |
| Server source and API reference | [krishi-haat-server](https://github.com/Farez770/krishi-haat-server) |

### Demo accounts

The entries below are placeholders. Share credentials for dedicated demo accounts privately.

| Role | Email | Password |
| --- | --- | --- |
| Admin | `<demo-admin-email>` | `<demo-admin-password>` |
| Verified operator | `<demo-operator-email>` | `<demo-operator-password>` |
| Buyer | `<demo-buyer-email>` | `<demo-buyer-password>` |

## What you can do

| Role | Features |
| --- | --- |
| Visitor | Browse seasonal harvests, search by batch or crop name, filter by category and district, and sort by price or harvest date. Filters and pagination stay in the URL. The public navbar switches between English and Bangla and remembers the choice. |
| Buyer | Pre-order by kilogram, pay through Stripe sandbox Checkout, track orders and payment history, and download a PDF invoice for a paid order from **My Orders**. The invoice uses the amounts saved with the order. |
| Operator | Review owned batches, buyer orders, stock and revenue. After admin verification, publish and manage batches and update fulfillment status. |
| Admin | Manage crops, review users and verify operators, monitor batches and transactions, and view platform analytics. |

All signed-in roles can manage their own profiles. BetterAuth handles email and password authentication and supports Google sign-in when configured.

### Gemini Harvest Assistant

Signed-in buyers can ask about seasonal crops, pre-ordering, or available harvests that fit a budget, district, and quantity. The Express API uses Gemini and the current crop and batch data in MongoDB to return guidance and links to matching batches.

### Payments and stock

The server snapshots the price per kilogram and delivery charge, calculates the BDT total, and opens a Stripe-hosted Checkout Session. Verified payments confirm orders and deduct stock atomically. If stock is no longer available when payment is verified, the order enters the refund workflow.

## Technology stack

| Area | npm packages |
| --- | --- |
| Application | `next`, `react`, `react-dom`, `typescript` |
| UI and motion | `@heroui/react`, `@heroui/styles`, `@base-ui/react`, `tailwindcss`, `@tailwindcss/turbopack`, `framer-motion`, `react-icons`, `lucide-react`, `shadcn`, `class-variance-authority`, `cn`, `tw-animate-css` |
| Authentication and data | `better-auth`, `@better-auth/mongo-adapter`, `mongodb`, `jose` |
| PDF invoices | `@react-pdf/renderer` |

## Run locally

Use Node.js 24 and npm. Set up the [Express API](https://github.com/Farez770/krishi-haat-server#run-locally) and use the same transaction-capable MongoDB deployment for both apps.

```bash
git clone https://github.com/Farez770/krishi-haat-client.git
cd krishi-haat-client
npm ci
cp .env.example .env.local
```

In PowerShell, use `Copy-Item .env.example .env.local` for the copy step. Set the values in `.env.local` before starting Next.js.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Express base URL. Use `http://localhost:5000` locally. This value is exposed to the browser. |
| `CLIENT_URL` | Client origin trusted by BetterAuth. Use `http://localhost:3000` locally. |
| `BETTER_AUTH_URL` | BetterAuth base URL, typically the same as `CLIENT_URL`. Match the value in the Express environment. |
| `MONGODB_URL` | Server-only connection URI for the shared `krishi-haat-DB` database. |
| `BETTER_AUTH_SECRET` | Server-only authentication secret. Set a strong value, especially for production. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Server-side Google OAuth configuration for Google sign-in. |
| `IMGBB_API_KEY` | Server-only key for the Next.js image upload route. |

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run build` and `npm start` to run the production build locally. Configure Stripe and Gemini secrets on Express. Keep real environment files and demo passwords out of Git.
