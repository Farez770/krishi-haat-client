# KrishiHaat

KrishiHaat is a farm-to-home harvest pre-order platform. It connects verified Bangladeshi operators with buyers who want to reserve seasonal produce before harvest.

## Features

- Browse live harvest batches with district and crop filters, price and harvest sorting, and server-side pagination.
- Register as a buyer or operator, update your profile, and use a role-based dashboard.
- Pre-order by kilogram and pay in BDT through Stripe sandbox Checkout. Verified payments update stock atomically.
- Download a PDF invoice from **Dashboard → My Orders** after an order is paid. The invoice uses the quantities and BDT amounts saved with the order.
- Switch between English and বাংলা from the public navbar. The setting is saved in the browser and applies to Home, Harvest Batches, Batch Details, About, and the AI Assistant interface.
- Manage batches, crops, operator verification, orders, and payment records from the appropriate dashboards.
- Ask the Gemini-powered AI Assistant about crops, ordering, or available batches by district, quantity, and budget. Batch prices and stock come from MongoDB. Sign in as a buyer to chat.

## Run locally

1. In the client, copy .env.example to .env.local and fill in the required values. Run npm ci, then npm run dev.
2. In the Express server, copy .env.example to .env. Configure transaction-capable MongoDB and run npm ci, then node index.js.
3. Open http://localhost:3000. Express normally runs at http://localhost:5000.

Google OAuth and ImgBB credentials belong in the Next.js server environment. Gemini and Stripe credentials belong in the Express server environment. Never commit real environment files or personal credentials.

## Submission

- **Source repositories** — [client](https://github.com/Farez770/krishi-haat-client) and [server](https://github.com/Farez770/krishi-haat-server).
- **Live site and API URLs** — pending deployment. The assignment demo URL is a reference site.
- **Admin, verified operator, and buyer test credentials** — provision disposable accounts on the deployed site and supply them privately in the assignment submission.
- **Deployment verification** — confirm CORS, Google login and private route reloads against the deployed URLs, configure the Stripe sandbox webhook, complete a test-card payment, and populate the required demonstration data.

## Main npm packages

- **Client:** Next.js, React, HeroUI, Base UI, Tailwind CSS, Framer Motion, React Icons, Lucide, BetterAuth, MongoDB adapter and driver, jose, and @react-pdf/renderer.
- **Server:** Express, Mongoose, MongoDB, jose, Stripe, @google/genai, cors, and dotenv.
