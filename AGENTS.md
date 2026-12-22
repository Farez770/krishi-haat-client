<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Permanent project instructions (KrishiHaat — read first)

These instructions apply to the KrishiHaat project only, until the project is complete, including all future sessions. They do not override the Next.js blocks above.

1. **Read `PROJECT_REQUIREMENTS.md` before every task.** It is the checklist of every requirement, business rule, database field, API contract, UI requirement, mandatory feature, challenge, and deployment guideline from the assignment document (Assignment 10 · CAT 0008). Read it fully at the start of a task and re-read the sections the task touches.
2. **Follow all requirements.** Do not skip, silently drop, or substitute requirements. If a requirement cannot be implemented in the current step, keep it unchecked in `PROJECT_REQUIREMENTS.md` and say so explicitly.
3. **Never mark incomplete features as completed.** `[x]` in `PROJECT_REQUIREMENTS.md` means implemented **and verified** (code reviewed, and where applicable lint/typecheck/build or a functional check passed). Use `[~]` for partial work and `[ ]` for not started. Add a short evidence note when a status changes.
4. **Update the checklist after each verified implementation.** Change only the items actually completed, update the "Last status review" date, and note any new deviation under "Known Deviations / Decisions Needed".
5. **Also keep the phase history below up to date** (phase name, files changed, tests run, limitations, suggested commit message, recommended next phase), as previous phases do.
6. **Payments use Stripe, not SSLCommerz.** The assignment team replaced SSLCommerz. Never add SSLCommerz code, env vars, URLs, or docs. Wherever the assignment text says SSLCommerz, implement Stripe (sandbox/test mode).
7. **The Gemini API key stays on the Express server only.** Never expose it to the client bundle or a `NEXT_PUBLIC_` variable. The client must call our own API.
8. **Keep the modular server pattern** for every new feature: `modules/<feature>/` with route, controller, service, and Mongoose model where applicable.
9. **Do not trust client-supplied roles, ownership, prices, or totals.** Authorize from the JWT-verified, freshly loaded MongoDB user; calculate money on the server.
10. **Re-verify before claiming.** When a phase changes behavior, run the project's checks (`npx eslint`, `npx tsc --noEmit`, `npm run build` for the client; `node --check` for server files) and record the results.
11. **Future UI phases use HeroUI for Add, Edit, Delete, and confirmation modals.** For crop/user/batch management and any other future dashboard UI, use HeroUI components (and HeroUI Modal for edit/update forms and delete/cancel confirmations). Keep this instruction in the project instructions for all later phases.

## Project progress

### Login page redesign (current)

- Redesigned only `src/app/(main)/login/page.tsx` to match the provided reference.
- Layout: split card inside a `max-w-6xl` container, with no gap between panels and equal desktop heights (`lg:min-h-[620px]`).
- Left panel: deep forest green (`#14532d`), organic curves and subtle leaf decorations, KrishiHaat branding, "Farm to Home" heading, subtitle, three light-green check benefits, and `public/hero-image.png` near the bottom.
- Right panel: cream background with a centered white login card (~430px wide, 20px radius, 20–32px padding, soft shadow).
- Form: Welcome back heading, email/password fields with icons and eye toggle, Forgot password link, full-width green Login button, "or" divider, Google button, and Sign up link. Remember me removed.
- Icons use React Icons only (`react-icons/fi`, `react-icons/fa6`, `react-icons/fc`); no Lucide icons in this page.
- Mobile: decorative left panel hidden; compact KrishiHaat branding shown above a single-column card.
- Auth behavior preserved: BetterAuth email sign-in, client validation, loading state, success/error status messages (now inline instead of fixed-position), role-based dashboard redirects, and `redirect` query handling.
- No `h-screen`, `min-h-screen`, `100vh`, or fixed positioning in the login section.
- Missing assets: dedicated `auth-farmer.png`, `auth-landscape.png`, and `auth-leaves.png` do not exist. `public/hero-image.png` (landscape photo, not a transparent cutout) is used for the farmer visual. `public/login-page-img.png` and `public/signup-page-img.png` are reference screenshots and are not embedded.
- Google login remains UI-only because `src/lib/auth.ts` has no Google provider configured; it does not fake success.
- Validation run: `npx eslint "src/app/(main)/login/page.tsx"`, `npx tsc --noEmit`, and `npm run build` all pass.
- Visual verification in a browser was not possible in this environment.

### Register page redesign (current)

- Redesigned only `src/app/(main)/register/page.tsx` to match the compact login design and `public/signup-page-img.png` reference.
- Layout: split card inside `max-w-6xl` with a slightly wider right form column (`lg:grid-cols-[0.9fr_1.1fr]`), no gap between panels, equal desktop heights (`lg:min-h-[700px]`), cream background, 20px radius card (~560px max width), and the same soft green shadow.
- Left panel: forest green branding, "Farm-to-Home Harvest Platform" heading with lime accent, subtitle, `public/hero-image.png`, and three feature badges (verified farmers, fresh after harvest, fair price).
- Right card: account type selector for Buyer/Farmer Operator, Full Name, Email, Phone, District, Address, conditional Farm / Group Name box with verification note, Password, Confirm Password, and a Create Account button with a user-plus icon.
- Mobile: decorative panel hidden, compact branding above a single-column form; field grids collapse to one column.
- Icons use React Icons only (`react-icons/fi`, `react-icons/fa6`); Lucide, the Unsplash image, and the UI-only Google button were removed from this page.
- Preserved BetterAuth sign-up, role selection, 64-district list, password rules, confirm-password matching, operator farm-name validation, success/error messages (inline), loading state, and role-based redirects.
- No `h-screen`, `min-h-screen`, `100vh`, or fixed positioning in the register section.
- Validation run: `npx eslint "src/app/(main)/register/page.tsx"`, `npx tsc --noEmit`, and `npm run build` all pass.
- Next: backend work is intentionally not started.

### Auth error toasts

- Uses the installed HeroUI v3 toast: `<Toast.Provider placement="top end" />` is mounted once in `src/app/layout.tsx`; pages call `toast.danger(...)` for errors and `toast.success(...)` for success from `@heroui/react`.
- Login page: toasts for field-validation failure, wrong credentials/API errors, network exceptions, Google sign-in errors, and login success.
- Register page: toasts for field-validation failure, account creation errors (friendly message for existing email), network exceptions, and success.
- Old inline status banners were removed from both pages; field-level validation messages remain under each input.
- No custom toast component/file is used; HeroUI styles come from the existing `@import "@heroui/styles"` in `globals.css`.
- Validation run: ESLint, `npx tsc --noEmit`, and `npm run build` all pass.

### Authentication system completion

- **Password config:** `emailAndPassword.minPasswordLength: 6` so a 6-character password accepted by the form is also accepted by BetterAuth (default was 8).
- **Server hardening:** user create hook rejects operator signup without `farmName`; user update hook rejects any update containing `role` or `isVerified` with a 400 (BetterAuth merges returned hook data with the original payload, so deleting keys is not enough). `additionalFields` MUST live under `user.additionalFields` — at the top level they are silently ignored and nothing is saved.
- **Additional fields verified in MongoDB:** role, phone, district, address, farmName, isVerified are saved and returned by `get-session`.
- **JWT authentication (replaced session-based auth):**
  - `auth.ts` enables `jwt()` from `better-auth/plugins` with issuer/audience `BETTER_AUTH_URL` (default `http://localhost:3000`), `expirationTime: "7d"`, and `definePayload` storing name, email, image, role, isVerified, phone, district, address, farmName in the token. BetterAuth exposes `GET /api/auth/token` (requires the login cookie) and `GET /api/auth/jwks` (public keys). The `jwks` collection is managed by the plugin.
  - `auth-client.ts` includes `jwtClient()` from `better-auth/client/plugins`.
  - `src/lib/jwt-cookie.ts` saves the JWT in the readable (non-HttpOnly) cookie `krishi_jwt`, so the token is visible in DevTools → Application → Cookies. `fetchJwtToken()` calls `/api/auth/token` and saves the cookie; `decodeJwtPayload` is UI-only; `clearJwtTokenCookie()` clears it on logout.
  - Login/Register call `fetchJwtToken()` after success before navigating. Google login sets `callbackURL` to `/auth/jwt?redirect=...`; the `src/app/auth/jwt/page.tsx` page fetches the JWT, saves the cookie, and redirects to the safe redirect or role dashboard.
  - `src/authbtn.tsx` uses `useJwtUser()` (reads/decodes the `krishi_jwt` cookie) instead of `useSession`, and clears the cookie on logout.
  - `src/lib/auth-server.ts` (replaces deleted `session.ts`) verifies the `krishi_jwt` cookie with `jose` against `/api/auth/jwks`, then loads the fresh user from MongoDB by token `sub` (so role/isVerified are always current). `requireUser`/`requireRole` use this instead of `auth.api.getSession`.
  - `src/proxy.ts` verifies the `krishi_jwt` cookie with `jose` + remote JWKS; missing/invalid/expired tokens redirect to `/login?redirect=<path>` and clear a bad cookie. Dashboard pages still export `instant = false`.
  - `src/lib/api.ts` sends `Authorization: Bearer <token>` (from the `krishi_jwt` cookie; refreshes once on 401) and no longer sends cookies.
  - `../krishi-haat-server/index.js` uses `jose` `createRemoteJWKSet` + `jwtVerify` (issuer/audience `BETTER_AUTH_URL || CLIENT_URL || http://localhost:3000`, keys at `/api/auth/jwks`), then loads the fresh user from MongoDB by `sub` ObjectId. No `get-session` call. Express route paths do NOT use the `/api/` prefix:
    - `GET /health`
    - `GET /admin/operators/pending` (admin only)
    - `PATCH /admin/operators/:id/verify` (admin only, sets `isVerified: true`)
    - `POST /batches` (operator only, rejects unverified operators, inserts into `batches`)
  - `jose` added as a direct dependency in both client and server (`package.json`).
  - Note: BetterAuth still uses its own login/session cookie internally to issue JWTs from `/api/auth/token`, but app/API authorization no longer reads or validates that session; it uses the JWT only.
- **Redirect-back guard:** `src/proxy.ts` (Next 16's replacement for middleware) protects `/dashboard/:path*`. Logged-out visitors are redirected to `/login?redirect=<path>`. Dashboard layout plus each page also verify the JWT server-side and enforce role access.
- **Safe redirect:** login rejects `//...` URLs; Google login passes `callbackURL` through `/auth/jwt` so Google users land on the intended page or their role dashboard.
- **New dashboard routes** under `src/app/(main)/dashboard/` (they reuse Navbar/Footer via the `(main)` layout and export `instant = false` because they read JWT/user data at request time):
  - `/dashboard` — redirects to the user's role dashboard.
  - `/dashboard/user` — buyer dashboard.
  - `/dashboard/operator` — shows the pending-verification banner with the exact required wording when `isVerified` is false; Add Batch is disabled.
  - `/dashboard/operator/batches/new` — blocked for unverified operators; verified operators get `AddBatchForm`.
  - `/dashboard/admin` — pending operators list with Verify action via `PendingOperators`.
- **Admin bootstrap:** register a normal account, then in MongoDB Atlas `krishi-haat-DB` → `user` collection set `role: "admin"` (and optionally `isVerified: true`). Existing accounts created before fields were added have no `role`; code treats missing role as `user`.
- **Smoke tests (JWT):** `/api/auth/jwks` returns EdDSA public keys; `/api/auth/token` returns a signed JWT carrying the user claims; dashboard without `krishi_jwt` (even with the BetterAuth session cookie) returns `307` to `/login?redirect=...`; tampered JWT cookie returns `307` and is deleted; Express `/health` is ok; no token/tampered token → `401`; operator token on admin route → `403`; admin token lists pending operators and verifies; unverified operator gets `403` with the exact pending message on `POST /batches`; after verify the same old operator token can create a batch (`201`) and the dashboard banner disappears because Express/server reload the fresh user from MongoDB; all temporary test users/batches were removed.
- Validation run: ESLint (0 errors; one pre-existing warning in `hero.tsx`), `npx tsc --noEmit`, `node --check ../krishi-haat-server/index.js`, and `npm run build` all pass.

### Phase B01 — Backend modular architecture refactoring (complete)

- **Status:** Complete. Backend only was refactored; no frontend pages or auth configuration were changed. Existing endpoints and contracts are preserved.
- **Backend structure (`../krishi-haat-server/`):**
  - `index.js` — connects to MongoDB and starts the Express server.
  - `src/app.js` — Express app setup: CORS, JSON parsing, `/` and `/health`, route registration, 404 and error handlers.
  - `src/config/env.js` — loads `dotenv` and exports `PORT`, `CLIENT_URL`, `AUTH_URL` (issuer/audience), and `MONGODB_URL`.
  - `src/config/database.js` — native MongoDB connection to existing `krishi-haat-DB`; exports `connectToMongoDB`, `getDb`, `isDatabaseConnected`.
  - `src/middleware/verifyToken.js` — reads `Authorization: Bearer <token>`, verifies with `jose` (`createRemoteJWKSet` + `jwtVerify`) against `/api/auth/jwks` using issuer/audience `AUTH_URL`, then loads the fresh user from MongoDB `user` collection by `sub` and sets `req.user`.
  - `src/middleware/verifyUser.js`, `verifyOperator.js`, `verifyAdmin.js` — role checks after `verifyToken`; `verifyOperator` also requires `isVerified: true` (uses exact existing pending-verification 403 message).
  - `src/middleware/errorHandler.js` — JSON 404 handler and central error handler (uses `AppError` status/message; unexpected errors → 500).
  - `src/utils/AppError.js` — small error class with `statusCode` and `message`.
  - `src/modules/admin/` — `admin.route.js`, `admin.controller.js`, `admin.service.js` for pending operators and operator verification.
  - `src/modules/batches/` — `batch.route.js`, `batch.controller.js`, `batch.service.js` for creating harvest batches.
  - `.env.example` — placeholder environment names only (`MONGODB_URL`, `PORT`, `CLIENT_URL`, `BETTER_AUTH_URL`).
- **Endpoints and module locations (paths unchanged — no `/api` prefix):**
  - `GET /` and `GET /health` — `src/app.js`.
  - `GET /admin/operators/pending` — `src/modules/admin/admin.route.js` (`verifyToken`, `verifyAdmin`).
  - `PATCH /admin/operators/:id/verify` — `src/modules/admin/admin.route.js` (`verifyToken`, `verifyAdmin`).
  - `POST /batches` — `src/modules/batches/batch.route.js` (`verifyToken`, `verifyOperator`).
- **Authentication flow:** BetterAuth JWT plugin issues 7-day tokens (`iss`/`aud` = `BETTER_AUTH_URL`); client stores token in readable `krishi_jwt` cookie and sends `Authorization: Bearer <token>`; Express `verifyToken` validates signature/issuer/audience via BetterAuth JWKS using `jose`, then reads the fresh user from MongoDB so role and `isVerified` always reflect the database. Role/email/verification from request body/query is never trusted.
- **Database status:** still native MongoDB driver (no Mongoose installed/configured yet). Existing `krishi-haat-DB` and BetterAuth `user` collection preserved; no new collections, no data migration, and no changes to BetterAuth session/account/verification/jwks collections. IDs remain `ObjectId`.
- **Mongoose migration pending (next phase):** install `mongoose`, add schemas/models per module (users profile fields existing BetterAuth `user`, crops, batches, orders, payments), connect Mongoose to the same `krishi-haat-DB` without altering existing collections/IDs, migrate services gradually from native driver queries to models, verify indexes/fields, and keep existing endpoints/contracts unchanged.
- **API prefix discrepancy:** assignment documents routes with `/api/...`, while existing Express routes intentionally have no `/api` prefix and the frontend `apiFetch` calls match them (`/batches`, `/admin/operators/pending`). Preserve current paths in this phase. Recommended coordinated migration later: mount an `/api` router in `src/app.js`, update all frontend `apiFetch` paths together, update CORS/Stripe callback and webhook URLs and docs, and redirect/alias old routes during transition to avoid breaking clients.
- **Bug found and fixed during refactor:** the committed `index.js` had the JWKS key setup lines commented out, which would break token verification after a server reload. `src/middleware/verifyToken.js` restores the active `createRemoteJWKSet(new URL("/api/auth/jwks", AUTH_URL))`.
- **Security observations (no architecture changes made):**
  - JWT expiry is 7 days; readable `krishi_jwt` cookie is intentional so the token is visible in DevTools, but it is accessible to JavaScript (XSS risk) — consider HttpOnly/Secure cookie or short-lived access token + refresh rotation for production.
  - Stateless JWTs are not individually revoked on logout; logout clears the cookie and BetterAuth session, but a stolen unexpired token remains valid until expiry (server still rejects deleted users via fresh DB lookup). Consider a short expiry and/or revocation/version check in future.
  - Server-side checks are in place: signature/issuer/audience validation, fresh user lookup, role and `isVerified` enforcement, and 401/403 separation.
- **Regression tests passed (with isolated temporary `b01_*` admin/operator/buyer accounts, later removed):** server starts and connects; `GET /health` 200; missing token → 401; tampered token → 401; buyer/operator on admin route → 403; buyer/admin on `POST /batches` → 403 `"Only operator accounts can create batches."`; unverified operator → 403 exact pending message; admin pending list → 200; invalid operator id → 400; missing operator → 404; admin verify → 200 `isVerified: true`; same old operator JWT then creates batch → 201 and invalid body → 400; verified operator removed from pending; CORS preflight allows `Authorization` + `Content-Type` for `http://localhost:3000`; operator/admin dashboards with JWT cookies return 200 and banner disappears after verification. All temporary users/sessions/accounts/batches deleted.
- **Validation:** `node --check` passed for all 15 backend JS files; no frontend files were changed (ESLint/TypeScript/build unchanged from previous passing run). No dependencies installed in this phase.
- **Remaining assignment requirements (next phases):** Mongoose models/modules for crops, final batches (full CRUD/status/lifecycle), orders, payments, dashboard aggregations, Stripe sandbox flow, Gemini AI module, admin/user management pages, seed data, server-side search/filter/sort/pagination with 9 per page, no-overselling atomic update, and final README/deployment docs.

### Important assignment update — payment gateway is now Stripe

- The assignment team replaced **SSLCommerz** with **Stripe Payment Gateway** because SSLCommerz is unavailable.
- Stripe is now the required payment gateway. All future payment planning, schema/design, server routes, payment pages, sandbox testing, and documentation must use **Stripe**, not SSLCommerz.
- Stripe is **not implemented yet**; it will be added in a later phase. Do not add SSLCommerz-related code or docs going forward.

### Phase B02 — Mongoose configuration and database integration (complete)

- **Status:** Complete. Backend migrated from direct native MongoDB driver queries to Mongoose while preserving all existing endpoints, response contracts, JWT authentication, operator verification, batch creation, and frontend behavior.
- **Dependencies:** `mongoose` (`^9.13.6`) installed in `../krishi-haat-server` only (`package.json` and `package-lock.json` updated). Existing `mongodb` dependency kept in the server `package.json` (no direct imports remain in server `src`; BetterAuth on the client still uses its own MongoDB adapter). No frontend dependencies or source files changed.
- **Files created:**
  - `src/modules/users/user.model.js`
  - `src/modules/batches/batch.model.js`
- **Files modified:**
  - `src/config/database.js`
  - `src/middleware/verifyToken.js`
  - `src/modules/admin/admin.service.js`
  - `src/modules/batches/batch.service.js`
  - `package.json`, `package-lock.json`
  - `AGENTS.md`
- **Mongoose connection:**
  - Uses existing `MONGODB_URL` env variable via `src/config/env.js`.
  - Connects to existing `krishi-haat-DB` with `dbName: "krishi-haat-DB"`.
  - Uses one shared Mongoose connection (`mongoose.connect`), `connectToMongoDB()` name preserved, `isDatabaseConnected()` reports `mongoose.connection.readyState === 1`.
  - Connection options set `autoIndex: false` so Mongoose does not add indexes to existing collections.
  - Connection failure logs only `error.name` (no credentials/URI); server startup behavior and `GET /health` `{ status, database }` contract preserved.
  - Old `getDb()` helper removed after all three usages (`verifyToken`, admin service, batch service) were migrated; services now check `isDatabaseConnected()` and return the same `503` message when disconnected.
- **User model (`src/modules/users/user.model.js`):**
  - Maps explicitly to existing BetterAuth collection `user` (not pluralized `users`; no duplicate collection created/renamed).
  - Options: `collection: "user"`, `versionKey: false`, `autoIndex: false`; no unique/index constraints added.
  - Fields: `name`, `email`, `image`, `emailVerified`, `role` (enum `user|operator|admin`, default `user`), `phone`, `district`, `address`, `farmName`, `isVerified` (default `false`), `createdAt`, `updatedAt`.
  - No required constraints added on the BetterAuth collection; existing users (including Google-auth users and the 3 existing docs missing `role`/`isVerified`) remain compatible via fallbacks like `user.role || "user"`.
  - Does not manage passwords, OAuth accounts, sessions, verification records, or JWT keys; BetterAuth keeps ownership of those.
- **Batch model (`src/modules/batches/batch.model.js`):**
  - Maps explicitly to existing collection `batches`; options `collection: "batches"`, `versionKey: false`, `autoIndex: false`; no new indexes.
  - Fields matching current batch documents: `cropName`, `category`, `quantity` (positive number validation), `unit`, `price` (positive number validation), `harvestDate`, `operatorId` (**String**, preserving existing representation), `operatorName`, `farmName`, `district`, `status` (enum `open|dispatched|delivered|cancelled`, default `open`), `createdAt`.
  - Final assignment batch schema (crop refs, `totalKg`, `availableKg`, `pricePerKg`, etc.) is intentionally deferred until after Admin Crop Management.
- **Database operations migrated:**
  - `verifyToken`: `User.findById(userId).lean()` after `mongoose.isValidObjectId` check; still verifies JWT via `jose` + BetterAuth JWKS with issuer/audience, returns same 401/403 behavior, and builds the same `req.user` from the fresh DB record.
  - Admin service: `getPendingOperators()` uses `User.find(...).select(...).sort({ createdAt: 1 }).lean()` and stringifies `_id`; `verifyOperatorById(id)` uses `User.findOneAndUpdate(..., { new: true }).lean()`, keeping 400/404/500 messages and immediate verification visibility.
  - Batch service: `createBatch()` validates body as before, creates with `Batch.create(batchData)`, returns `_id` stringified and same fields; Mongoose `ValidationError`/`CastError` mapped to existing `400` `"Please provide valid batch information."`; other errors to `500` `"Could not create the harvest batch."`.
  - Remaining direct native driver usages in server `src`: **none**.
- **Database verification:** collections remain exactly `account`, `batches`, `jwks`, `session`, `user`, `verification`; `user` indexes remain `_id_` and `user_email_uidx` (unique email from BetterAuth); `batches` indexes remain `_id_`; no `users` collection and no unexpected collections/indexes created. Existing 3 real users retained their IDs/data and still have missing `role`/`isVerified` (treated as `user`/`false`).
- **Regression tests passed (temporary `b02_*` accounts created and fully removed):** BetterAuth signup and login work; JWT tokens issue and verify; missing token/tampered token → 401; buyer/operator on admin route → 403; buyer/admin on `POST /batches` → 403; invalid operator ID → 400; missing operator → 404; unverified operator → 403 exact pending message; admin pending list → 200 with same fields and string `_id`; admin verify → 200 with `isVerified: true` and no `__v`; same old operator JWT works after verification; valid batch → 201 with same response fields (string `operatorId`, string `_id`, `status: "open"`, no `__v`); invalid batch body → 400; Mongoose schema validation failure → 400 same message; verified operator removed from pending; admin/operator dashboards return 200 with JWT cookies and banner disappears after verification. All `b02_*` users/sessions/accounts/batches deleted.
- **Validation:** `node --check` passed for all 18 backend JS files; no frontend files changed, so ESLint/TypeScript/build were not rerun.
- **Security observations:** JWT architecture unchanged; fresh DB role/isVerified lookup preserved; no credentials are logged on connection failure; User model adds no uniqueness/index requirements to BetterAuth collection; existing B01 observations about 7-day JWT expiry, readable `krishi_jwt` cookie (XSS risk), and stateless token revocation still apply.
- **Recommended next phase:** Admin Crop Management (Crop model/module + CRUD/active toggle/delete guard) then final Harvest Batch schema/management, using Stripe for all future payments.

### Phase F03.1 — Harvest Batches Page UI Development (complete)

- **Status:** Complete. Frontend-only phase: the public `/batches` listing page is built with typed temporary mock data. No Express server, Mongoose model, MongoDB record, BetterAuth/JWT config, dashboard, Login/Register behavior, or Home redesign was changed. Stripe remains the required future payment gateway (SSLCommerz is still replaced). Stopped after F03.1 as requested.
- **Dependencies:** None added. Used existing Next.js 16.5.3, TypeScript, Tailwind, Framer Motion, and React Icons.
- **Files created:**
  - `src/types/batch.ts` — `HarvestBatch` (final assignment-compatible shape: `_id, cropId, cropName, category, title, description, image, district, harvestDate, totalKg, availableKg, pricePerKg, minOrderKg, deliveryCharge, status, operatorName, operatorEmail, farmName, createdAt`), `BatchStatus`, `BatchSortOption`, `BatchQuery`, `BatchListResult`.
  - `src/lib/crop-categories.ts` — exact six categories (`Fruit`, `Vegetable`, `Rice & Grain`, `Fish`, `Honey & Dairy`, `Spice`) with type guard.
  - `src/lib/districts.ts` — shared 64-district list + `isDistrict`; Register now imports this instead of its local array.
  - `src/lib/batch-query.ts` — URL parsing/building (`parseBatchQuery`, `buildBatchesHref`), default query/sort, sort option labels, `BATCHES_PER_PAGE = 9`, `hasActiveBatchFilters`. Invalid category/district/sort/page values fall back to defaults; default values are omitted from URLs.
  - `src/data/mock-batches.ts` — 22 temporary mock batches (never inserted into MongoDB): 18 `open` batches across all 6 categories and 15 districts (including 2 open batches with `availableKg: 0`, future harvest dates Jan–Jun 2027 relative to Dec 18 2026, unique 24-hex mock `_id`s, 15 mock `cropId`s) plus 4 non-open batches (dispatched/delivered/cancelled) kept to verify exclusion.
  - `src/data/home-preview-batches.ts` — Home's 6 original preview batches extracted from `open-batches.tsx` (same data/visuals, `_id`s `b1`–`b6`, older 2026 dates kept for Home display only); shared with the temporary details lookup so Home preview links also work.
  - `src/lib/mock-batch-service.ts` — temporary mock processing kept separate from UI: open-only public filter, case-insensitive search over `title + cropName`, category/district filters, 4 sorts (`latest` by `createdAt` desc default, `price-asc`, `price-desc`, `harvest-asc`), 9-per-page slicing, out-of-range page clamping, and `findMockBatchById` (open mock batches + Home preview IDs). Commented for later replacement by `GET /batches`.
  - `src/components/batches/batch-card.tsx` — shared card extracted from `src/components/home/batch-card.tsx` (old file deleted), using the full `HarvestBatch` type, React Icons, Framer Motion with `useReducedMotion`, equal card heights (`h-full`, grid stretch), bottom-aligned button (`mt-auto`), lazy images, and a visible `Sold Out` badge when `availableKg <= 0` while keeping the crop chip and an active `View Details` link to `/batches/[id]`.
  - `src/components/batches/batches-header.tsx` — compact header: “Fresh From the Farm” pill, “Explore Harvest Batches” heading, description “Discover fresh seasonal produce directly from verified farmers across Bangladesh.”, subtle green gradient matching Home.
  - `src/components/batches/batch-filters.tsx` — search input (placeholder `"Search by crop or harvest title..."`), category select (`All Categories` + 6 exact values), district select (`All Districts` + 64 districts), sort select, results count (`Showing X–Y of Z harvest batches` / `0 harvest batches found`), and Clear Filters button; responsive 1/2/4-column grid.
  - `src/components/batches/batch-pagination.tsx` — reusable pagination: Previous/Next, numbered pages with ellipsis, highlighted current page, disabled Previous on first page and Next on last page; hidden when 1 page or fewer.
  - `src/components/batches/batch-empty-state.tsx` — icon, exact heading “No harvest batches found”, description “Try changing your search or filters to discover more harvests.”, Clear Filters button.
  - `src/components/batches/batch-card-skeleton.tsx` — reusable card skeleton and 9-card grid skeleton matching card layout.
  - `src/components/batches/batch-list-skeleton.tsx` — filter bar + grid skeleton used by `loading.tsx` and Suspense fallback.
  - `src/components/batches/harvest-batches-view.tsx` — client view managing URL state: reads/sanitizes URL query via `useSearchParams`, debounces search input 350 ms, pushes filter/sort changes with `router.push(..., { scroll: false })`, resets `page` to 1 on any filter/search/sort change, replaces URL to clamped page when `?page` is out of range, syncs input/select values on browser back/forward and Clear Filters, computes mock results, renders the grid or empty state, and scrolls results into view on page change (respects reduced motion).
  - `src/app/(main)/batches/page.tsx` — metadata (`Harvest Batches | KrishiHaat` + description), header, and `HarvestBatchesView` inside `<Suspense fallback={<BatchListSkeleton />}>`.
  - `src/app/(main)/batches/loading.tsx` — route-level skeleton matching the page.
  - `src/app/(main)/batches/[id]/page.tsx` — minimal clearly temporary details scaffold only (no full details/pre-order/payment): `Temporary details preview` banner, crop/category/title, notice that full details come next phase, Back to Harvest Batches link; resolves open mock + Home preview IDs, calls `notFound()` for unknown or non-open IDs. Uses `export const instant = false` and async `params` (Promise) so Next 16 Cache Components builds cleanly.
- **Files modified:**
  - `src/components/home/open-batches.tsx` — now renders the shared `HarvestBatchCard` with Home's 6 preview batches from `src/data/home-preview-batches.ts`; layout/heading/“View all batches” link unchanged.
  - `src/app/(main)/register/page.tsx` — removed duplicated 64-district array and imported shared `DISTRICTS`; no behavior/markup change.
  - `src/components/home/batch-card.tsx` — deleted (replaced by shared card).
  - `AGENTS.md` — this section.
- **URL state contract:** `/batches?search=mango&category=Fruit&district=Rajshahi&sort=price-asc&page=2`. Defaults are omitted (`latest`, page 1, empty filters), so `/batches` is the clean default URL. Search matches title + crop name; category uses exact values; district uses exact 64-district names; sort values `latest | price-asc | price-desc | harvest-asc`; `page` is a positive integer. Invalid values are safely treated as defaults. Reload restores state, browser back/forward works, and out-of-range pages are replaced with the clamped last page (`?page=99` → `?page=2` for the mock set).
- **Visibility rules (mock layer):** public listing shows only `status: "open"`; open batches with `availableKg: 0` remain listed with a visible `Sold Out` badge and working `View Details` button; `dispatched`, `delivered`, and `cancelled` are excluded. Sold-out cards do not offer ordering (there is no ordering UI yet); the scaffold is read-only.
- **Testing performed:**
  - `npx eslint` (full project): 0 errors, 1 pre-existing warning in `src/components/home/hero.tsx` (unused eslint-disable directive); all new/modified files clean.
  - `npx tsc --noEmit`: passed.
  - `npm run build`: passed; routes unchanged plus `○ /batches` and `◐ /batches/[id]`. Existing routes `/`, `/login`, `/register`, `/auth/jwt`, `/dashboard/*`, `/api/auth/[...all]` remain present.
  - Mock logic Node test (22 batches, 18 open, 2 sold out, 4 non-open, 64 districts, category counts Fruit 6 / Vegetable 4 / Rice & Grain 3 / Fish 2 / Honey & Dairy 2 / Spice 1, case-insensitive search, 4 sort orders, 9-per-page 2 pages, clamp `page=99`→2, invalid query fallback, combined filters, href builder): all passed.
  - Headless Edge CDP end-to-end tests against the production build (`next start`): 54/54 checks passed — default 9 cards + clean `/batches`; header label/heading/description; 3/2/1 grid columns at 1280/820/390 px; pagination Next/Previous with correct disabled states/current page; page 2 has 2 Sold Out badges and active View Details links; category filter (6 Fruit, pagination hidden); filter change from page 2 resets page to 1; district filter (Dinajpur 2); combined search+category+district+sort URL and price-asc order (৳120 then ৳140); reload preserves URL/controls/results; browser back/forward restores controls and results; Clear Filters resets URL/controls and disables when inactive; empty search shows exact empty heading/description/count and its Clear Filters resets; invalid params fall back to defaults; out-of-range `?page=99` clamps to `?page=2` with 9 cards; sold-out card `View Details` navigates to scaffold and browser back returns to `?page=2`; regular card `View Details` works; Home preview `View Details` (`/batches/b1`) reaches scaffold; invalid details ID shows Next not-found UI; Home still renders 6 cards, `View all batches` links, footer; reduced-motion smoke renders 9 cards.
  - Dev server checks: `/batches` 200 (9 articles), `/batches?search=mango` 200 (4), `/batches/b1` 200 (scaffold), `/batches/6721a1b2c3d4e5f6a7b80004` 200 (scaffold), `/` 200 (6 Home cards); `/login` and `/register` 200.
- **Limitations / remaining work:**
  - **Server-side search/filter/sort/pagination are still pending until backend integration.** F03.1 filters the mock array in the browser; the real `GET /batches` API with MongoDB query, open-only visibility, 9-per-page pagination, and matching response contract is not implemented yet.
  - `/batches/[id]` is only a temporary scaffold; full batch details, pre-order form, overselling-safe ordering, and Stripe sandbox payment flow are future phases.
  - Under Cache Components, `/batches` static shell contains header + skeleton and hydrates with URL state on the client; `/batches/[id]` unknown/non-open IDs render the not-found UI but may return HTTP 200 because the PPR shell streams (`instant = false` is set); not a functional blocker for the temporary scaffold.
  - Home preview batches still use short `b1`–`b6` IDs and older 2026 dates for unchanged Home display; they are not part of the `/batches` listing and were intentionally not migrated to the new mock set.
  - Card images are remote Unsplash URLs (network required); no image upload/optimization layer.
  - No pixel-diff screenshot regression was done; layout/responsiveness was verified via computed grid columns and DOM assertions in headless Edge.
- **Recommended next phase:** Full Harvest Batch Details page + pre-order flow (using real/staged data), then backend listing/batch APIs (final Mongoose batch schema, server-side query params and pagination), followed by orders/Stripe payment.

### Project-wide UI component preference (recorded during F03.2)

- For future Edit/Update modals, Delete confirmation dialogs, and similar interactive components, prefer HeroUI.
- Use shadcn/ui only when appropriate.
- Do not install either library during F03.2 or in any future phase unless genuinely required.

### Phase F03.2 — About Page (complete)

- **Status:** Complete. Only the public About page was added; no backend, database, auth, existing page design, AI Assistant, or dependency changes.
- **Files created:** `src/app/(main)/about/page.tsx`.
- **Files modified:** `AGENTS.md`.
- **Route and metadata:** `/about` in the existing `(main)` public layout (reused Navbar + Footer). Server component with metadata title `About KrishiHaat | Farm-to-Home Harvest Pre-Order` and a matching description. The existing Navbar auto-highlights About via `pathname.startsWith(href)`; no Navbar change was needed.
- **Sections:**
  1. About hero — green gradient matching Home, “About KrishiHaat” pill, “Fresh harvests, straight from the farm” heading, farm-to-home introduction, three feature points, and `/hero-image.png` in a rounded frame with a short caption.
  2. Our Story — `/image2.png` produce basket plus copy explaining how produce passes through middlemen, how KrishiHaat shortens that path, and why pre-orders help farmers and buyers.
  3. Our Mission & Vision — two cards with mission and vision statements.
  4. How KrishiHaat Works — reused `src/components/home/how-it-works.tsx` unchanged (Choose a Harvest, Pre-order in kg, Pay Securely, Get It Delivered), keeping Home and About consistent.
  5. Benefits — separate lists for Farmers & Operator Groups and Buyers, with no fake statistics.
  6. Call to action — green panel with exactly two buttons: Browse Harvests → `/batches` and Sell Your Harvest → `/register`.
- **Design and reuse:** existing green/cream palette, `max-w-7xl` containers, Home heading scale, Home button styles, `next/image` for existing public images, and React Icons (`FiArrowRight`, `FiCheckCircle`, `FiSun`, `FiUsers`, `FaLeaf`, `FaSeedling`). No new components or packages; `HowItWorks` is the only reused Home component. No fake statistics, testimonials, or unsupported business claims.
- **Responsive behavior:** hero/story stack on mobile and become two columns on large screens; Mission/Vision and Benefits use 1 column on mobile and 2 from `md`; CTA buttons stack on mobile and sit side by side from `sm`.
- **Testing:**
  - `npx eslint "src/app/(main)/about/page.tsx"`: passed.
  - `npx eslint` (full project): 0 errors, 1 pre-existing warning in `src/components/home/hero.tsx` (unused eslint-disable directive).
  - `npx tsc --noEmit`: passed.
  - `npm run build`: passed; `/about` is statically prerendered (`○ /about`) and all previous routes remain.
  - Production `next start` checks: `/about` → 200 with correct title/description; all required section markers and both CTA links present; `/hero-image.png` and `/image2.png` → 200; About nav link has active classes; `/`, `/batches`, `/login`, `/register` still return 200.
  - Headless Edge checks at 1280/820/390 px: 17/17 passed — content, reused 4 steps, images loaded, active nav, header/footer, no horizontal overflow, Benefits 2 columns on tablet, CTA row on desktop and stacked on mobile.
- **Limitations:** About content is static copy; no live statistics or testimonials were added. The reused `HowItWorks` component still contains the existing “SSLCommerz sandbox” wording and was intentionally left unchanged to avoid redesigning Home; update it when payment integration is finalized (Stripe is the planned gateway).
- **Suggested commit message:** `feat(about): add responsive About page with story, mission, benefits, and CTA`
- **Recommended next phase:** Full Batch Details page + pre-order flow, then backend listing/batch APIs and Stripe integration.

### Phase F03.3.1 — AI Assistant Basic Page Layout (complete)

- **Status:** Complete. Basic `/ai-assistant` page layout only: no message input, chat functionality, fake AI responses, Gemini API integration, backend, database, auth, or dependency changes. Stopped after the layout phase as requested.
- **Files created:** `src/app/(main)/ai-assistant/page.tsx`.
- **Files modified:**
  - `src/components/navbar.tsx` — AI Assistant navigation link changed from `/ai` to `/ai-assistant` so the new route is reachable and highlighted.
  - `src/components/footer.tsx` — Quick Links AI Assistant link changed from `/ai` to `/ai-assistant`.
  - `AGENTS.md` — this section.
- **Route and metadata:** `/ai-assistant` inside the existing `(main)` public layout (reused Navbar and Footer). Server component with metadata title `AI Assistant | KrishiHaat` and a matching description. The AI Assistant nav item is highlighted via the existing `pathname.startsWith(href)` logic now that its href matches the route.
- **Page content:**
  - Green gradient header with a robot-icon pill, heading “KrishiHaat AI Assistant”, and the exact description “Get helpful guidance about seasonal crops, harvests, and pre-ordering.”
  - Centered white chat container with a header strip (robot icon, “KrishiHaat Assistant”, “Seasonal crop & pre-order guide”), a welcome message bubble with a seedling avatar, and the exact welcome text: “Hello! I'm your KrishiHaat AI Assistant. I can help you learn about seasonal crops, discover harvests, and understand the pre-order process.”
  - A small muted note stating that chat input and AI responses are coming in the next phase. No input, textarea, form, or fake responses exist.
- **Design and reuse:** existing green/cream palette, Home heading scale, `rounded-3xl` cards, `max-w-7xl` page header and `max-w-3xl` chat container, React Icons (`FaRobot`, `FaSeedling`, `FiMessageCircle`). No new components or packages.
- **Testing:**
  - `npx eslint "src/app/(main)/ai-assistant/page.tsx" src/components/navbar.tsx src/components/footer.tsx`: passed.
  - `npx eslint` (full project): 0 errors, 1 pre-existing warning in `src/components/home/hero.tsx`.
  - `npx tsc --noEmit`: passed.
  - `npm run build`: passed; `/ai-assistant` statically prerendered (`○ /ai-assistant`) and all previous routes remain.
  - Production `next start` checks: `/ai-assistant` → 200 with correct title/description; heading, description, welcome message, and next-phase note present; nav and footer links point to `/ai-assistant`; active nav class applied; zero `<input>`, `<textarea>`, or `<form>` elements; `/`, `/about`, `/batches`, `/login`, `/register` still 200; no `/ai` references remain in `src`.
  - Headless Edge checks at 1280/820/390 px: 11/11 passed — exact heading and welcome message, active nav, footer link, no form controls, no horizontal overflow, chat container fits desktop and mobile.
- **Limitations / intentionally not implemented:** no message input, chat state, sending/submitting, Gemini API call, AI-generated content, server `modules/ai`, or persistence. Those belong to the upcoming AI Assistant chat/backend phases; the Gemini key must stay server-side in `.env` when implemented.
- **Suggested commit message:** `feat(ai-assistant): add basic AI Assistant page layout`
- **Recommended next phase:** AI Assistant chat UI (message input, loading/error states) and server-side Gemini integration in a modular `modules/ai` feature with real crop/batch context.

### Phase F03.3.1a — AI Assistant spacing refinement (complete)

- **Status:** Complete. UI-only spacing refinement of `src/app/(main)/ai-assistant/page.tsx`; layout, content, colors, components, Navbar, and functionality unchanged. No chat logic or backend work added.
- **Class changes:**
  - Header container: `py-12 lg:py-16` → `pb-10 pt-6 sm:pt-8 lg:pb-12 lg:pt-10` to reduce Navbar-to-header gap and avoid excessive top padding.
  - Heading: `text-4xl sm:text-5xl md:text-6xl` → `text-3xl md:text-4xl lg:text-5xl` for a compact, readable scale.
  - Heading top margin: `mt-4` → `mt-3`; paragraph top margin: `mt-4` → `mt-2 md:mt-3` to tighten heading-to-paragraph spacing.
  - Paragraph: `leading-8` → `leading-7` (keeps `text-base md:text-lg` readability).
  - Chat section: `py-12 lg:py-16` → `py-8 sm:py-10 lg:py-12` for balanced spacing between sections.
- **Validation:** `npx eslint "src/app/(main)/ai-assistant/page.tsx"` passed; `npx tsc --noEmit` passed.
- **Suggested commit message:** `style(ai-assistant): tighten header spacing and responsive heading scale`

### Phase F03.3.1b — AI Assistant chat card width and visual polish (complete)

- **Status:** Complete. UI-only update to the chat card in `src/app/(main)/ai-assistant/page.tsx`; no chat functionality, inputs, backend, Navbar, or content changes. Welcome message, section headings, and description remain exactly the same.
- **Width:** chat wrapper increased from `max-w-3xl` to `max-w-4xl lg:max-w-5xl` (wider on desktop, unchanged on mobile where padding controls width).
- **Visual polish:**
  - Soft green gradient glow behind the card.
  - `rounded-[2rem]` card with `shadow-xl shadow-green-900/10` and a subtle `ring-1 ring-green-50`.
  - Header changed to a green gradient strip with a frosted robot badge and a small “Preview” pill.
  - Body gets a light green-to-white gradient, a larger `min-h-80 md:min-h-96` area, and a white translucent welcome bubble with `backdrop-blur`.
  - Footer note separated with a top border and a second small “Preview” tag.
- **Validation:** ESLint on the page passed; `npx tsc --noEmit` passed.
- **Suggested commit message:** `style(ai-assistant): widen chat card and polish preview styling`

### Phase F03.3.2 — AI Assistant Message Input (complete)

- **Status:** Complete. Added a message input and four suggested question buttons to the existing chat container. No conversation history, message submission, fake responses, Gemini API, backend, or new dependencies. The page remains a Server Component; only the new input component is a Client Component.
- **Files created:** `src/components/ai/ChatInput.tsx` (`"use client"` component).
- **Files modified:**
  - `src/app/(main)/ai-assistant/page.tsx` — imports and renders `ChatInput` in the chat body; removed the outdated “Chat input and AI responses are coming in the next phase.” note and the now-unused `FiMessageCircle` import. Existing layout, header, welcome bubble, colors, and container design preserved.
  - `AGENTS.md` — this section.
- **Component behavior:**
  - Uses React `useState` with `message` (input value) and `setMessage`.
  - HeroUI v3 `Input` (full width) with placeholder `"Ask about crops, harvests or pre-orders..."`, bound with `value={message}` and `onChange={(event) => setMessage(event.target.value)}`.
  - HeroUI v3 `Button` as Send button (`isIconOnly`, `aria-label="Send message"`, `FiSend` icon); disabled via `isDisabled={!canSend}` where `canSend = message.trim().length > 0`.
  - Four HeroUI `Button` (`variant="outline"`, `size="sm"`) suggested questions: “Which crops are in season?”, “How do I pre-order a harvest?”, “How does KrishiHaat work?”, “How can I become an operator?”. Clicking one calls `setMessage(question)` to fill the input.
  - Form `onSubmit` calls `event.preventDefault()` — no message is sent and no state/response is generated.
  - Suggestion area is labeled “Suggested questions” with a small “Preview” tag; layout wraps responsively with `flex-wrap` and consistent green theme.
- **Testing:**
  - `npx eslint "src/app/(main)/ai-assistant/page.tsx" "src/components/ai/ChatInput.tsx"`: passed.
  - `npx tsc --noEmit`: passed.
  - `npm run build`: passed; `/ai-assistant` still statically prerendered.
  - Production `next start` → `/ai-assistant` HTTP 200.
  - Headless Edge checks: 10/10 passed — input present with exact placeholder; Send disabled when empty; four suggestion buttons; outdated note removed; clicking suggestion fills input and enables Send; whitespace-only keeps Send disabled; form submission prevented (no navigation) and input value preserved.
- **Suggested commit message:** `feat(ai-assistant): add message input with suggested questions`
- **Recommended next phase:** Connect the chat UI with conversation state and a modular server-side Gemini `modules/ai` endpoint using real crop/batch context.

### Phase F03.3.2a — Chat box height increase (complete)

- **Status:** Complete. UI-only height adjustment in `src/app/(main)/ai-assistant/page.tsx`; no content, functionality, or component changes.
- **Change:** chat body `min-h-80 ... md:min-h-96` → `min-h-[26rem] sm:min-h-[30rem] md:min-h-[34rem]` (taller chat area on mobile, tablet, and desktop).
- **Validation:** `npx eslint "src/app/(main)/ai-assistant/page.tsx"` and `npx tsc --noEmit` passed.
- **Suggested commit message:** `style(ai-assistant): increase chat box height`

### Phase F03.3.3 — Chat Messages and Conversation State (complete)

- **Status:** Complete. Basic client-side conversation state implemented. No fake assistant responses, Gemini API, loading/error states, persistence (MongoDB/localStorage), backend, or new dependencies. `page.tsx` remains a Server Component.
- **Files created:** `src/components/ai/ChatContainer.tsx` (`"use client"`).
- **Files modified:**
  - `src/components/ai/ChatInput.tsx` — added `onSend: (message: string) => void` prop; submit handler trims the message, ignores empty/whitespace input, calls `onSend(trimmedMessage)`, then clears the input with `setMessage("")`.
  - `src/app/(main)/ai-assistant/page.tsx` — imports and renders `<ChatContainer />` in place of the inline welcome bubble and `<ChatInput />`; removed unused `FaSeedling` import. Header, layout, and metadata unchanged.
  - `AGENTS.md` — this section.
- **ChatContainer behavior:**
  - `ChatMessage` type: `{ id: string; role: "user" | "assistant"; content: string }`.
  - `useState<ChatMessage[]>([])` stores conversation messages; welcome message remains static above the message list.
  - `handleSend` trims content, rejects empty strings, creates `{ id: crypto.randomUUID(), role: "user", content }` and appends with functional update `setMessages((prev) => [...prev, newMessage])`.
  - User messages render right-aligned (`justify-end`) in green (`bg-green-700 text-white`) with a React Icons `FiUser` avatar; assistant messages (supported for future Gemini replies) render left-aligned with the `FaSeedling` avatar.
  - Conversation area is scrollable (`max-h-[20rem] sm:max-h-[24rem] md:max-h-[28rem] overflow-y-auto`) while preserving the existing gradient chat body and HeroUI input/buttons.
  - Enter key submission works through the form; Send button also submits.
- **Testing:**
  - `npx eslint "src/app/(main)/ai-assistant/page.tsx" "src/components/ai/ChatContainer.tsx" "src/components/ai/ChatInput.tsx"`: passed.
  - `npx tsc --noEmit`: passed.
  - `npm run build`: passed; `/ai-assistant` statically prerendered.
  - Production `next start` → `/ai-assistant` HTTP 200.
  - Headless Edge checks: 19/19 passed — welcome preserved, whitespace rejected/disabled, trimmed user message rendered right with green background and white text, no fake assistant reply, input cleared and Send disabled after send, suggestion + Enter submits and clears, multiple messages appended (9 rows), conversation area scrollable (`overflow-y: auto`, `scrollHeight > clientHeight`), mobile has no horizontal overflow.
- **Suggested commit message:** `feat(ai-assistant): add chat messages and client-side conversation state`
- **Recommended next phase:** Add assistant reply integration via a modular server-side Gemini `modules/ai` endpoint using real crop/batch context, plus loading and error states.

### Phase F03.3.4 — AI Assistant Loading and Error States (complete)

- **Status:** Complete. Prepared conditional loading and error UI for future Gemini API integration. No API calls, no `setTimeout` simulation, no fake replies or errors, no backend changes, no new dependencies. Both states are inactive in production (`isLoading = false`, `error = null`).
- **Files modified:** `src/components/ai/ChatContainer.tsx`, `src/components/ai/ChatInput.tsx`, `AGENTS.md`.
- **ChatContainer changes:**
  - Added `const [isLoading, setIsLoading] = useState(false)` and `const [error, setError] = useState<string | null>(null)`.
  - `handleSend` clears any previous error and ensures loading is false when a new message is added (`setError(null)`, `setIsLoading(false)`); no simulated request is started.
  - When `isLoading` is true, renders a left-aligned assistant row with HeroUI `Spinner` (`size="sm"`, `color="current"`) and exact text `"KrishiHaat Assistant is thinking..."` inside a `role="status"` `aria-live="polite"` container.
  - When `error` is non-null, renders HeroUI `Alert` with `status="danger"`, `Alert.Indicator`, `Alert.Title` “Assistant unavailable”, and `Alert.Description` showing the error string; placed between the conversation area and the input so it stays visible.
  - Passes `isLoading={isLoading}` to `ChatInput`.
- **ChatInput changes:**
  - Added required `isLoading: boolean` prop.
  - Input gets `disabled={isLoading}`; Send button uses `isDisabled={!canSend || isLoading}`; all suggested question `Button`s get `isDisabled={isLoading}`.
  - Submit handler returns early when `isLoading` is true, preventing submission.
- **Temporary verification:** States were temporarily set to `true` / a test error string, built, and verified in headless Edge; then reverted to `false` / `null`, rebuilt, and re-verified.
  - Temporary loading/error checks: 13/13 passed — spinner + exact text, danger Alert with title/message, input/Send/all 4 suggestion buttons disabled, disabled suggestion click does not fill input, submission blocked, no horizontal overflow on desktop/mobile.
  - Final normal-state checks after revert: build passed, `/ai-assistant` HTTP 200, no loading/error markup or temp test text in production HTML; previous conversation checks 19/19 passed (typing, sending, suggestions, Enter, scrolling, mobile).
- **Validation:** `npx eslint "src/components/ai/ChatContainer.tsx" "src/components/ai/ChatInput.tsx"` passed; `npx tsc --noEmit` passed; `npm run build` passed.
- **Suggested commit message:** `feat(ai-assistant): add loading and error UI states`
- **Recommended next phase:** Integrate the modular server-side Gemini `modules/ai` endpoint and wire real loading/error state updates into `ChatContainer`.

### Phase F04.2 — Separate Dashboard Route Group (complete)

- **Status:** Complete. Dashboard routes were separated from the public `(main)` layout so they no longer render the public Navbar and Footer. No sidebar, drawer, top bar, new features, route renames, auth changes, backend changes, or dependencies were added.
- **Folder changes:**
  - Moved the entire `src/app/(main)/dashboard/` folder to `src/app/(dashboard)/dashboard/`.
  - Existing files now live at `src/app/(dashboard)/dashboard/layout.tsx`, `page.tsx`, `user/page.tsx`, `operator/page.tsx`, `operator/batches/new/page.tsx`, and `admin/page.tsx`.
  - No `src/app/(dashboard)/layout.tsx` was created; the nested `dashboard/layout.tsx` still wraps all dashboard routes. `src/app/layout.tsx` remains the root layout with `Toast.Provider` and global providers, so HeroUI and toasts stay available everywhere.
  - No import path changes were needed (imports use the `@/` alias or remain at the same depth).
- **Layout change (`src/app/(dashboard)/dashboard/layout.tsx`):** replaced the narrow public styling (`<section>` + `max-w-6xl` wrapper) with a full-width `<main className="min-h-screen w-full bg-[#f7f3e8] px-4 py-8 sm:px-6 lg:px-8">`. `requireUser("/dashboard")` and `export const instant = false` are unchanged.
- **Unchanged:** public `(main)` layout (still renders Navbar + Footer for `/`, `/about`, `/batches`, `/ai-assistant`, `/login`, `/register`), all dashboard page content, `requireUser`/`requireRole`, JWT verification in `proxy.ts` and `auth-server.ts`, operator verification banner/gating, and Add Batch form.
- **URLs preserved (production build route list unchanged):** `/dashboard`, `/dashboard/user`, `/dashboard/operator`, `/dashboard/operator/batches/new`, `/dashboard/admin` — all dynamic (`ƒ`).
- **Testing (production build + `next start`):**
  - `npx eslint "src/app/(dashboard)/dashboard"`: passed.
  - `npx tsc --noEmit`: passed after build regenerated `.next/types` for the moved routes.
  - `npm run build`: passed; all previous routes present including every dashboard route.
  - Unauthenticated curl: all five dashboard URLs return `307` to `/login?redirect=<path>`.
  - Public routes `/`, `/about`, `/batches`, `/login`, `/register`, `/ai-assistant`: `200` with `<header>` + `<footer>`.
  - Headless Edge with temporary `b_f042_*` JWT accounts: 19/19 checks passed — public `/about` and `/batches` keep Navbar + Footer; user `/dashboard` redirects to `/dashboard/user`; user opening admin/operator/new-batch routes redirects to `/dashboard/user`; buyer, operator, and admin dashboards render with zero `<header>`/`<footer>` elements; unverified operator sees the exact verification banner and disabled Add Batch button, and `/dashboard/operator/batches/new` shows “Add Batch is locked”; admin `/dashboard` → `/dashboard/admin` and admin opening user/operator routes redirects to `/dashboard/admin`; logged-out browser visit to `/dashboard/user` lands on `/login?redirect=...`.
  - Verified operator check (temporarily set `isVerified: true`, reused old JWT): `/dashboard/operator` shows “Verified operator” with no pending banner; `/dashboard/operator/batches/new` shows “Add a harvest batch” and all AddBatchForm fields, without Navbar/Footer.
  - All temporary test users, sessions, and accounts were removed afterward.
- **Not performed:** no real batch POST was sent to the Express backend during this UI/routing phase (backend server was not started); Add Batch was verified by rendering the form/fields. No visual pixel-diff regression was run.
- **Suggested commit message:** `refactor(dashboard): move dashboard routes into separate route group`
- **Recommended next phase:** Build the dedicated dashboard layout shell (desktop sidebar, mobile drawer/sheet, top bar) following the guidelines below, then add the missing role-based dashboard pages.

### Future Dashboard UI Guidelines (recorded during F04.2 — do not implement yet)

- Prefer the **shadcn/ui Sidebar** component for desktop navigation and collapsible sidebar functionality.
- Use **HeroUI Drawer** or **shadcn/ui Sheet** for mobile dashboard navigation, depending on compatibility with the chosen sidebar implementation.
- Prefer **HeroUI** for buttons, dropdowns, tables, status chips, loading indicators, and interactive components.
- Prefer **HeroUI Modal** for Edit/Update forms and Delete confirmation dialogs.
- Use shadcn/ui alternatives when appropriate.
- Use **React Icons** for navigation and action icons.
- Use inline Tailwind CSS utility classes for customization.
- Maintain the existing KrishiHaat color theme, typography, and compact spacing.
- Reuse existing components before adding new ones.
- Check installed component versions and compatibility before using them.
- Avoid mixing multiple component libraries for the same functionality unnecessarily.
- These components are not implemented in Phase F04.2; the current phase only records the guidelines.

### Phase F04.3 — Basic Dashboard Sidebar (complete)

- **Status:** Complete. Added a basic shared desktop sidebar using the official shadcn/ui Sidebar. No sidebar role-specific navigation, top bar, mobile trigger/drawer, custom collapse control, page redesign, auth change, backend change, or new external dependency. Layout remains a Server Component.
- **Availability check:** Before installation only `src/components/ui/button.tsx` existed; the Sidebar component was unavailable.
- **Installation:** `npx shadcn add sidebar -y` (shadcn CLI `4.24.1`, project style `base-nova` with `@base-ui/react`). Required dependency: `cn` (already installed; `package.json` and `package-lock.json` unchanged). Existing `button.tsx` was skipped.
- **Files created by shadcn CLI:** `src/components/ui/sidebar.tsx`, `sheet.tsx`, `tooltip.tsx`, `separator.tsx`, `skeleton.tsx`, `input.tsx`, and `src/hooks/use-mobile.ts`.
- **Custom component created:** `src/components/dashboard/DashboardSidebar.tsx` (`"use client"` because it uses `usePathname` for the active Overview link).
  - Uses the official `Sidebar`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarGroupContent`, `SidebarMenu`, `SidebarMenuItem`, and `SidebarMenuButton` primitives with Base UI `render={<Link ... />}`.
  - Content only: KrishiHaat brand/logo linking to `/`, small “Navigation” section label, Overview link to `/dashboard` (active while `pathname.startsWith("/dashboard")`), and Back to Home link to `/`.
  - React Icons used for custom icons: `FaLeaf` (brand), `FiGrid` (Overview), `FiArrowLeft` (Back to Home).
  - Styling uses inline Tailwind utilities and existing green/cream theme tokens; default shadcn width is `16rem` (256px, within the 250–260px requirement). No trigger, rail, custom collapse control, role-specific links, or top bar were added.
  - Official Sidebar behavior: desktop fixed sidebar at `md+` (768px+) with a matching gap element; below `md` no sidebar/drawer is shown (no trigger exists), so existing dashboard content gets full width.
- **Layout updated:** `src/app/(dashboard)/dashboard/layout.tsx` still exports `instant = false` and calls `requireUser("/dashboard")`; it now wraps `<DashboardSidebar />` and `<SidebarInset>` (rendered as `<main>`) in `<SidebarProvider className="min-h-screen w-full bg-[#f7f3e8]">`. Content sits in `<div className="w-full flex-1 px-4 py-8 sm:px-6 lg:px-8">`; `min-w-0` on the inset prevents horizontal overflow. Auth protection remains proxy → layout → page-level `requireRole`.
- **Generated hook adjustment:** `src/hooks/use-mobile.ts` was rewritten to use React `useSyncExternalStore` with the same `useIsMobile()` API (server snapshot `false`) so the generated code passes the project's React 19 `react-hooks/set-state-in-effect` ESLint rule.
- **Tooling note:** Generated Tooltip components exist, but no tooltips are used yet, so `TooltipProvider` was not added to the root layout.
- **Validation:**
  - `npx eslint` (full project): 0 errors, 1 pre-existing warning in `src/components/home/hero.tsx`.
  - `npx tsc --noEmit`: passed.
  - `npm run build`: passed; all routes unchanged (`/dashboard` and role pages remain dynamic; public routes static/partial as before).
  - Production `next start` checks: public `/`, `/about`, `/batches`, `/login`, `/register`, `/ai-assistant` return 200 with Navbar/Footer; all five unauthenticated dashboard URLs return 307 to `/login?redirect=<path>`.
  - Headless Edge checks (temporary `b_f043_*` user/operator/admin accounts, all removed afterward): 58/58 passed — sidebar visible at 768/1024/1280px at ~255–256px with content beside it and no overlap/overflow; sidebar hidden below 768px (767/640/390px) with no Sheet open, content full width and accessible; brand/Navigation/Overview/Back to Home present with only 2 nav links; Overview active and routed through `/dashboard`; Back to Home shows public Navbar/Footer with no visible sidebar; buyer dashboard content; unverified operator banner and locked Add Batch page; admin pending operators section; user/operator/admin wrong-role redirects; logged-out `/dashboard/user` → `/login?redirect=...`; no unexpected browser console/runtime errors.
  - Visual screenshots reviewed at 1280px and 390px.
- **Not performed:** no real batch POST sent to the Express backend (backend not started); no pixel-diff regression.
- **Suggested commit message:** `feat(dashboard): add basic shared desktop sidebar`
- **Recommended next phase:** mobile dashboard navigation/drawer, dashboard top bar, then role-specific sidebar navigation and remaining dashboard pages.

### Phase F04.4 — Role-Based Sidebar Navigation (complete)

- **Status:** Complete. Updated the shared `DashboardSidebar` to render role-specific navigation from the trusted server user. No missing pages/routes created, no route renames, no separate sidebars per role, no top bar/mobile drawer/collapse trigger, no auth/backend changes, no new dependencies, and no redesign.
- **Files modified:** `src/components/dashboard/DashboardSidebar.tsx`, `src/app/(dashboard)/dashboard/layout.tsx`, `AGENTS.md`.
- **Typed props & trusted role source:**
  - `DashboardSidebar` exports `DashboardRole = "user" | "operator" | "admin"` and accepts `{ role: DashboardRole; isVerified?: boolean }`.
  - The dashboard layout remains a Server Component; it now captures `const session = await requireUser("/dashboard")`, derives the typed `role` from `session.user.role` (fresh MongoDB user loaded by `getCurrentUser`), and passes `role` plus `Boolean(session.user.isVerified)` to `DashboardSidebar`.
  - No `localStorage`, `useJwtUser`, or client-decoded JWT is used for role navigation.
- **Role navigation (exact labels/order):**
  - **User:** Overview → `/dashboard/user` (enabled); My Orders (disabled, no page); Payment History (disabled, no page); My Profile (disabled, no page); Back to Home → `/`.
  - **Operator:** Overview → `/dashboard/operator` (enabled); Add Batch → existing `/dashboard/operator/batches/new` (enabled only for verified operators); My Batches (disabled, no page); My Profile (disabled); Back to Home → `/`.
  - **Admin:** Overview → `/dashboard/admin` (enabled); Manage Crops, Manage Users, All Batches, Transactions (all disabled, no pages); My Profile (disabled); Back to Home → `/`.
  - Missing pages are items without `href` and render as native disabled `SidebarMenuButton`s (no link); `requiresVerification` marks Add Batch, which is disabled when an operator is unverified. Existing direct-route lock and banner remain unchanged.
- **Active styling:** uses `usePathname()` with exact matching (`pathname === href`) instead of `startsWith`, so Overview is active only on the role overview URL and Add Batch is active only on `/dashboard/operator/batches/new` (Overview becomes inactive there). Active state keeps the existing `data-active` green highlight.
- **Icons (React Icons):** `FaLeaf` (brand), `FiGrid` (Overview), `FiShoppingBag` (My Orders), `FiCreditCard` (Payment History), `FiPlus` (Add Batch), `FiPackage` (My Batches), `FaSeedling` (Manage Crops), `FiUsers` (Manage Users), `FiLayers` (All Batches), `FiDollarSign` (Transactions), `FiUser` (My Profile), `FiArrowLeft` (Back to Home).
- **Testing:**
  - Temporary accounts `b_f044_*`: user, unverified operator, verified operator, admin. All JWTs were fetched before DB role updates and deliberately carried stale `role: "user"` claims, proving the sidebar used the fresh server DB user.
  - Headless Edge production checks: **89/89 passed on two consecutive runs** — exact nav labels and order per role; option/route hrefs; disabled items are native disabled buttons with faded styling and no navigation; unauthorized role items absent; Overview active background and inactive transparent background; verified operator clicking Add Batch opens the existing form and moves active styling to Add Batch only, then Overview restores it; unverified operator sees disabled Add Batch and locked direct Add Batch page; operator verification banner/verified badge intact; admin pending operators section intact; wrong-role redirects and logged-out redirect intact; Back to Home returns to public home with Navbar/Footer and hidden sidebar; mobile 390px sidebar hidden/no drawer/no overflow; no unexpected browser console/runtime errors.
  - Visual screenshots reviewed for user, admin, and verified operator sidebars.
  - `npx eslint` (full project): 0 errors, 1 pre-existing warning in `src/components/home/hero.tsx`.
  - `npx tsc --noEmit`: passed.
  - `npm run build`: passed; route list unchanged (no new pages).
  - Temporary users/sessions/accounts removed, production server stopped.
- **Not performed:** no real Add Batch POST / backend server run; no pixel-diff regression.
- **Suggested commit message:** `feat(dashboard): add role-based sidebar navigation`
- **Recommended next phase:** dashboard top bar and mobile drawer, then implement missing dashboard pages and enable each nav item as its page is added.

### Phase F04.5 — Dashboard Top Bar (complete)

- **Status:** Complete. Added a shared dashboard top bar using HeroUI (`Avatar`, controlled `Popover`, `toast`) and React Icons. No sidebar collapse trigger, mobile drawer, profile page, sidebar navigation change, route rename, auth/backend logic change, existing page redesign, or new dependency.
- **Files created:** `src/components/dashboard/DashboardTopbar.tsx`.
- **Files modified:** `src/app/(dashboard)/dashboard/layout.tsx`, `AGENTS.md`. `package.json` and `package-lock.json` unchanged; no dependency installation.
- **Typed props & minimal server data:**
  - `DashboardTopbar` is a Client Component accepting `{ name?: string | null; image?: string | null; role: DashboardRole }`.
  - The Server Component layout passes only `session.user.name`, `session.user.image`, and the already-derived trusted `role` from `requireUser("/dashboard")`; no email, phone, district, farm, or full user object is sent to the client component.
  - Role labels come from the server-derived `role` prop, not `localStorage` or a decoded JWT.
- **Left side:** `Dashboard` heading and a green pill reading `User Panel`, `Operator Panel`, or `Admin Panel` per role.
- **Right side:**
  - HeroUI `Avatar` with `Avatar.Image` when the user has an image and an `Avatar.Fallback` showing up to two initials from the name (or `FiUser` if no name) on a green background.
  - Shows the real authenticated user's name (fallback `KrishiHaat user`) and short role (`User`, `Operator`, `Admin`) plus a chevron that rotates while open.
  - Trigger opens a controlled HeroUI `Popover` (`placement="bottom end"`, `offset={8}`) with a profile header (avatar, name, full role panel label) and options: **My Profile** (native disabled button, no link), **Back to Home** (Next `Link` to `/`, closes menu), **Logout**.
- **Logout behavior:**
  - Reuses the existing sequence: `authClient.signOut()` → check returned `error` → `clearJwtTokenCookie()` → close menu → `toast.success("Logged out successfully.")` → `router.push("/")` and `router.refresh()`.
  - While pending, the Logout button shows `FiLoader` with `Logging out...` and is disabled.
  - Returned error or thrown failure resets pending state, shows `toast.danger("Could not log out. Please try again.")`, keeps the user on the dashboard, and leaves the JWT cookie/session untouched.
- **Icons (React Icons):** `FiUser`, `FiChevronDown`, `FiArrowLeft`, `FiLogOut`, `FiLoader`.
- **Layout & styling:** `DashboardTopbar` renders inside `SidebarInset` above the existing page content wrapper (existing `px-4 py-8 sm:px-6 lg:px-8` content padding preserved). It is a sticky `<header>` (`top-0 z-30`, cream `#f7f3e8/95` with backdrop blur, bottom green border, `min-h-16`) matching the green/cream theme. Trigger caps width on mobile with name truncation; popover uses `w-64 max-w-[calc(100vw-2rem)]`.
- **Responsive:** Full-width on mobile (no sidebar); begins beside the sidebar at `md+` (768px+). Name, role, role panel label, and avatar remain visible at 320px and 390px with no horizontal overflow.
- **Testing:**
  - Temporary `b_f045_*` user/operator/admin accounts were created, logged in while still `role: "user"` (all JWTs deliberately carried stale `role: "user"` claims), then their DB roles were set to user/operator/admin. Admin had `image: "/hero-image.png"`; other accounts tested fallback initials.
  - Production build test server ran on port 3100 with `BETTER_AUTH_URL=http://localhost:3100` so browser sign-out passed BetterAuth origin checks (env-only, no code change).
  - Headless Edge checks: **99/99 passed** — exact left heading and role panel label per role; real name and role; admin image avatar plus initial fallbacks (`TU`/`TO`); sticky compact top bar beside sidebar; popover opens, closes on outside pointer click, fits desktop/tablet/mobile viewports; My Profile disabled with no link; Back to Home href `/` and navigation to public home with Navbar/Footer and no dashboard chrome; sidebar role navigation unchanged; 1280/768/390/320 widths without horizontal overflow; blocked sign-out request shows danger toast, keeps user on dashboard and keeps JWT; unblocked logout shows success toast, clears `krishi_jwt`, lands on `/` with public Navbar/Footer, and revisiting `/dashboard/user` redirects to `/login?redirect=...`; public `/about` and logged-out dashboard redirects unchanged; no unexpected browser console/runtime errors.
  - Visual screenshots reviewed for user/admin popovers and 390px/320px mobile menus.
  - `npx eslint` (full project): 0 errors, 1 pre-existing warning in `src/components/home/hero.tsx`.
  - `npx tsc --noEmit`: passed.
  - `npm run build`: passed; route list unchanged (no new pages).
  - Temporary users/sessions/accounts removed (3 users, 9 sessions, 3 accounts), production server stopped; pre-existing dev/backend processes left untouched.
- **Not performed:** no real backend API calls from the top bar (profile page and further actions do not exist yet); no pixel-diff regression; sidebar collapse trigger/mobile drawer not implemented.
- **Suggested commit message:** `feat(dashboard): add dashboard top bar with profile menu and logout`
- **Recommended next phase:** mobile dashboard navigation/drawer and sidebar collapse trigger, then implement missing dashboard pages and enable each nav item as its page is added.

### Phase F04.6 — Sidebar Collapse Trigger and Mobile Drawer (complete)

- **Status:** Complete. Added the existing shadcn `SidebarTrigger` to the dashboard top bar, enabled desktop icon-only collapse and expand, and enabled the built-in shadcn mobile `Sheet` drawer. No separate mobile sidebar component, new pages/routes, sidebar role navigation changes, dashboard redesign, auth/backend logic changes, logout flow changes, or dependency installs. `package.json` and `package-lock.json` unchanged.
- **Files modified:** `src/components/dashboard/DashboardSidebar.tsx`, `src/components/dashboard/DashboardTopbar.tsx`, `src/components/ui/sidebar.tsx`, `AGENTS.md`. The dashboard layout was unchanged in this phase; it still passes the trusted server `role` and `isVerified` from `requireUser("/dashboard")` to `DashboardSidebar` and `DashboardTopbar`.
- **Desktop collapse/expand:**
  - `DashboardSidebar` renders the existing shadcn `Sidebar` with `collapsible="icon"` and reads `isMobile`, `setOpenMobile`, and `state` from `useSidebar()`.
  - At `md+` (768px+), sidebar is `16rem` (256px) expanded and `3rem` (48px) collapsed. Content/top bar inset and sidebar gap match (`256px` / `48px`); sticky top bar starts beside the sidebar.
  - `DashboardTopbar` now renders `SidebarTrigger` left of the `Dashboard` heading and panel pill, styled `size-9 shrink-0 rounded-xl border border-green-900/10 bg-white text-green-800 shadow-sm hover:bg-green-50 hover:text-green-900`. Its generated accessible name remains `Toggle Sidebar`.
  - Toggle works by mouse click and keyboard (`Enter`/`Space` when focused, plus generated `Ctrl+B`; macOS uses `Cmd+B` via the existing generated handler). The generated provider writes the `sidebar_state` cookie.
  - Collapsed rail shows only icons: brand logo stays visible, brand text becomes `sr-only`, and the Navigation group label is hidden. Enabled/disabled nav items keep `sr-only` labels and visible icons. The brand still has `aria-label="KrishiHaat home"` and `title`.
  - All nav items keep role-based labels, order, icon-only rail sizing, active background, `data-active`, and `aria-current="page"` (exact `pathname === href` match). Collapsing preserves navigation: clicking Add Batch as a verified operator navigates and remains collapsed.
- **Collapsed tooltips:**
  - Enabled nav links keep the shadcn `SidebarMenuButton` built-in `tooltip={item.label}` (shown on hover and keyboard focus while collapsed; suppressed when expanded and in mobile drawer).
  - Disabled items keep the same look/tooltips with a workaround because Base UI `TooltipTrigger` consumes the `disabled` prop and drops the native `disabled` attribute: each disabled button is wrapped in local `Tooltip` + `TooltipTrigger render={<span className="block w-full" />}` + `TooltipContent hidden={state !== "collapsed" || isMobile}`. They render as native `<button disabled>` (no `href`, faded, skipped in tab order) and still show their label tooltip on hover when collapsed on desktop.
- **Narrow mobile top-bar fix (320px):**
  - HeroUI `Popover.Trigger` renders a wrapper `div.popover__trigger` around the profile button. At 320px the wrapper would not shrink, so the profile trigger overflowed and widened the mobile layout viewport.
  - Fixed by adding `className="min-w-0"` to `Popover.Trigger` and `w-full` to the profile button (keeping `max-w-[12rem] min-w-0` and truncating name/role spans). At 320px the button now shrinks beside the trigger + heading (right edge 304px inside the 16px padding) and document `scrollWidth` stays 320px. Logout/profile behavior is otherwise unchanged.
- **Mobile drawer (below 768px):**
  - Uses the shadcn `Sidebar` built-in `Sheet` mobile rendering; the same `DashboardSidebar` renders role navigation in mobile mode. `handleNavClick` calls `setOpenMobile(false)` only on enabled links, so selecting any enabled link (including the current route link) closes the drawer; disabled items do nothing and keep it open.
  - Drawer width fix in generated `src/components/ui/sidebar.tsx`: `w-(--sidebar-width)` → `w-(--sidebar-width)!` on the mobile Sheet sidebar. The Sheet default `data-[side=left]:w-3/4` was overriding the CSS variable (293px at 390px); drawer is now `18rem`/288px at 320, 390, and 767px viewports. Full-height at 320/390/767, left-anchored, overlay covers the layout viewport, background scroll locks while open.
  - Closing works with Escape, outside/backdrop click, and enabled-link selection. Focus moves into the dialog on open; Escape closes and restores focus to the trigger. Trigger opens via mouse click or keyboard `Enter`/`Space` focus.
  - No tooltips open inside the mobile drawer. Role-based disabled items, unverified-operator gating (pending banner, disabled Add Batch, locked `/dashboard/operator/batches/new`), admin content, and active navigation styling remain unchanged.
- **Testing:**
  - Temporary `b_f046_*` accounts: user, verified operator, unverified operator, and admin, all with JWT `role` claims deliberately issued as stale `"user"` before DB role updates. Backend on port 5000 was offline; admin page's existing fetch-error toast was allowed to clear before top-bar interaction, and only expected offline-backend console/network messages were ignored.
  - **Headless Edge CDP production checks: 241/241 passed** on the final build:
    - Desktop 1280 role matrix for all 4 roles: redirect, sticky top bar, heading/panel pill, trigger placement/size/label, 256px expanded sidebar and aligned inset/topbar, no overflow, brand/Navigation label, exact role nav labels/order/hrefs/disabled states/active styling/icons, no tooltips expanded, profile menu opens/outside click closes.
    - Desktop collapse: trigger click → 48px icon rail, aligned content/topbar, no overflow, brand text + Navigation label hidden, all labels `sr-only`, icons visible, native disabled states and active styling kept, `sidebar_state=false` cookie; hover tooltip on enabled Overview and disabled My Batches inside viewport, tooltips hide on mouse leave; Shift+Tab from trigger reaches Back to Home → Add Batch → Overview → brand (disabled items skipped) with focus tooltips and no overflow; Enter on Add Batch navigates to `/dashboard/operator/batches/new`, stays collapsed, updates active state; Enter on Overview returns and reactivates Overview. Trigger Enter/Space/click and `Ctrl+B` toggle collapse/expand with labels restored and no overflow.
    - Desktop 1024 admin: expanded 256px, collapse to 48px no overflow, expand again. Desktop 768 boundary: uses desktop sidebar (no mobile sheet), collapses 48px and expands 256px.
    - Mobile 390 role matrix for all 4 roles: `/dashboard` redirect, top bar only with trigger left of heading, no desktop sidebar, closed drawer has no nav items; trigger opens Sheet dialog with 288×844 drawer + viewport overlay, scroll lock, focus inside drawer, brand/Navigation label, exact role nav labels/disabled/hrefs/active/icons all inside sheet; no tooltips in drawer; Escape closes and restores usable page.
    - Mobile 390 behaviors: outside click closes; keyboard Enter opens, focus enters drawer, Escape closes and restores focus to trigger; verified operator Add Batch navigates and closes drawer, same-route Overview closes drawer; unverified operator shows pending verification content, disabled Add Batch click does not navigate and keeps drawer open, direct Add Batch route stays locked; admin Back to Home leaves dashboard chrome and returns public Navbar/Footer.
    - Mobile 320: top bar/trigger/profile trigger fit without overflow (after popover wrapper fix); drawer 288×720 inside 320, labels visible, overlay covers viewport, outside click closes. Mobile 767 boundary: no desktop sidebar, drawer 288×900 (not 75%), overlay covers, selecting Overview closes.
    - Cross-cutting: all temp JWT claims still `"user"` (fresh server DB drove roles); logged-out `/dashboard/user` redirects to login with redirect query; public `/about` still has Navbar/Footer, no top bar, no overflow; no unexpected browser console/runtime errors.
  - Visual screenshots reviewed: 1280 operator expanded/collapsed, enabled/disabled/focus tooltips; 1024 admin collapsed; 768 desktop; 390 user/unverified/admin drawers; 320 topbar and user drawer; 767 user drawer.
  - Final validation: full-project `npx eslint` → 0 errors, 1 pre-existing warning in `src/components/home/hero.tsx`; `npx tsc --noEmit` → passed; `npm run build` → passed with route list unchanged.
  - Cleanup: all 4 temporary `b_f046_*` users, 4 sessions, and 4 accounts removed from MongoDB (0 leftovers); production preview on port 3100 stopped; existing dev server on port 3000 and backend files/processes untouched.
- **Limitations / not performed:**
  - Missing dashboard pages remain unimplemented and their sidebar entries remain disabled; no new pages were added.
  - No real backend/batch POST was exercised; the admin pending-operators page's existing offline fetch-error toast can briefly overlap the top bar on mobile while the Express server is unavailable (pre-existing behavior, unchanged).
  - Profile menu open/outside-close was regression-checked; logout flow was not modified or re-run in this phase.
  - Desktop collapse state cookie was observed; cross-reload persistence was not separately asserted. Keyboard shortcut tested on Windows (`Ctrl+B`).
  - No pixel-diff regression.
- **Suggested commit message:** `feat(dashboard): add sidebar collapse trigger and mobile drawer`
- **Recommended next phase:** implement the missing dashboard pages (starting with profile or admin crop/user management) and enable each sidebar item as its page is added.

### Phase FS01.2.1 — Environment Configuration (complete)

- **Status:** Complete. Backend-only environment hardening. No API routes, response shapes, JWT/role middleware, database names, models, collections, records, dependencies, or client files were changed. Real `.env` values were not read, printed, or modified.
- **Files modified (server repo `../krishi-haat-server/`):** `src/config/env.js`, `src/config/database.js`, `index.js`, `.gitignore`, `.env.example`. No new files; no dependencies installed.
- **Startup validation (`src/config/env.js`):**
  - `dotenv.config()` still loads `.env` first; validation then runs before Express or Mongoose loads.
  - Collects every problem and throws one `EnvironmentError` (`name = "EnvironmentError"`) listing variable names only — values are never included in messages.
  - `PORT`: optional; defaults to `5000`. If present must be a whole number in `1–65535`.
  - `CLIENT_URL`: must be an absolute `http(s)` URL with a host name, no spaces, no placeholder `<`/`>`, no embedded credentials. In development it defaults to `http://localhost:3000`; in production (`NODE_ENV=production`) it is required.
  - `BETTER_AUTH_URL`: same URL validation. In development it falls back to `CLIENT_URL` (then `http://localhost:3000`); in production it is required explicitly.
  - `MONGODB_URL`: always required. Format-only validation (no credentials printed): must start with `mongodb://` or `mongodb+srv://`, no whitespace, no placeholder `<`/`>`, parseable with a host name.
  - Trailing slashes are stripped from both URLs (all trailing slashes, not just one). Exports `PORT`, `CLIENT_URL`, `AUTH_URL` (unchanged names), `MONGODB_URL`, plus `isProduction` and `EnvironmentError`.
- **Fail-fast database startup (`src/config/database.js`, `index.js`):**
  - `connectToMongoDB()` now throws on failure (logs only `error.name`) instead of swallowing the error.
  - `index.js` loads config with dynamic imports inside `try/catch` so an invalid environment prints `KrishiHaat API did not start: Invalid server configuration: ...` and sets `process.exitCode = 1` instead of showing a stack trace or starting Express.
  - The initial MongoDB connection is awaited before `app.listen`; if it fails, the server logs "the initial MongoDB connection failed." and exits `1` without listening. Same `dbName: "krishi-haat-DB"`, `autoIndex: false` connection options, and same `isDatabaseConnected()` helper.
- **Git ignore / template:**
  - Server `.gitignore` now ignores `.env` and `.env.*` but un-ignores `.env.example` (`!.env.example`); `node_modules` still ignored.
  - `.env.example` rewritten with safe placeholder values only: `NODE_ENV=development`, local MongoDB placeholder `mongodb://127.0.0.1:27017/krishi-haat-DB`, a commented Atlas placeholder example, `PORT=5000`, `CLIENT_URL=http://localhost:3000`, `BETTER_AUTH_URL=http://localhost:3000`, with short comments explaining production requirements. No real credentials.
- **Tests performed (all passed):**
  - `node --check` on `index.js`, `src/config/env.js`, `src/config/database.js`.
  - Safe startup failures (all exit code `1`, no "listening" line): missing/empty `MONGODB_URL`; `PORT=abc`; `PORT=70000`; `NODE_ENV=production` with empty `CLIENT_URL` and `BETTER_AUTH_URL` (both problems reported together); `MONGODB_URL=not-a-mongo-url`; placeholder `mongodb+srv://<user>:<pass>@cluster/db`; `CLIENT_URL=ftp://example.com`; `BETTER_AUTH_URL=not-a-url`.
  - DB failure: unreachable local MongoDB (short selection timeout) → `MongoDB connection failed: MongooseServerSelectionError`, server did not start, exit `1`. Same result with `NODE_ENV=production` and valid production URLs, confirming URL validation passes for valid production config while DB failure still blocks startup.
  - Valid startup against real `.env` on an isolated test port (`PORT=5055` override): connected to MongoDB, listened successfully; `GET /health` → `200 {"status":"ok","database":true}`; `GET /` → `200` text; `GET /admin/operators/pending` without token → `401 {"message":"Please log in to continue."}`; unknown route → `404 {"message":"Route not found."}`; CORS preflight for `http://localhost:3000` → `204` with `Access-Control-Allow-Origin: http://localhost:3000`, `Access-Control-Allow-Headers: Content-Type,Authorization`. Test server stopped afterward.
  - Git ignore checks: `.env` ignored, `.env.local` and `.env.production` ignored, `node_modules` ignored, `.env.example` NOT ignored (`git status` shows `?? .env.example`).
- **Not performed:** no real database writes, no changes to admin/batch routes or middleware, no production deployment check, no client changes.
- **Suggested commit message:** `feat(server): validate environment configuration and fail fast on startup errors`
- **Recommended next phase:** server-side `/api` prefix migration or the `crops` module (Admin Crop Management), using the existing route/controller/service/model pattern.

### Phase FS01.2.2 — JWT Verification Hardening (complete)

- **Status:** Complete. Backend-only change to `../krishi-haat-server/src/middleware/verifyToken.js`. No dependencies installed; no route, role middleware, token issuance, expiration duration, logout, database model/record, or client changes. No tokens, keys, or secrets were printed.
- **Algorithm confirmation:** `krishi-haat-client/src/lib/auth.ts` uses the BetterAuth `jwt()` plugin without overriding the algorithm; the installed BetterAuth JWT plugin's default is `jwks.keyPairConfig.alg = "EdDSA"` with curve `Ed25519` (`node_modules/better-auth/dist/plugins/jwt/adapter.mjs`, `utils.mjs`, `types.d.mts`). The live `GET /api/auth/jwks` response publishes keys with `kty: "OKP"`, `crv: "Ed25519"`, `alg: "EdDSA"`. Therefore the server allowlist is `["EdDSA"]`.
- **Change in `verifyToken.js`:**
  - Added `const ALLOWED_ALGORITHMS = ["EdDSA"]` and passed `algorithms: ALLOWED_ALGORITHMS` to `jwtVerify`.
  - Added `requiredClaims: ["sub", "exp"]` to `jwtVerify`.
  - Replaced the case-sensitive `startsWith("Bearer ")` + `slice` parsing with `/^Bearer[ \t]+(\S+)$/i` on the trimmed header, so the scheme is case-insensitive, multiple spaces are accepted, surrounding whitespace is tolerated, and tokens containing spaces are rejected. Missing/empty/malformed headers still return the same generic `401 { message: "Please log in to continue." }`.
  - Preserved: `issuer`/`audience` = `AUTH_URL`, `createRemoteJWKSet` against `/api/auth/jwks`, generic `401` invalid/expired message for any `jwtVerify` failure, `503 "Database is not connected yet."` when DB is not connected, `401 "Invalid login token."` for non-ObjectId sub, fresh `User.findById(userId).lean()` load, `401 "User not found. Please log in again."` for deleted users, and the `req.user` shape used by role middleware.
- **Tests performed (temporary test script in server dir, removed afterward; temporary `b_fs0122_*` BetterAuth account deleted — verified 0 leftover users/batches; test servers on ports 5056/5057 and harness JWKS server on 5100 stopped): 37/37 checks passed.**
  - Real BetterAuth flow: temporary account created via `POST /api/auth/sign-up/email`, signed in via `POST /api/auth/sign-in/email`, real JWT fetched from `GET /api/auth/token`.
  - Real JWT accepted with `Bearer`, `bearer`, `BEARER`, `bEaReR`, multiple spaces, and surrounding spaces → reached role check (`403 "Admin access is required."` for a buyer).
  - Generic 401 for no header, empty header, `Bearer`, `Bearer   `, wrong scheme (`Token ...`), `Basic ...`, token containing a space. Malformed tokens (`abc.def.ghi`, `not-a-jwt`) → `401` invalid/expired message. Tampered payload (changed role in payload, original signature) → `401` invalid/expired.
  - Role authorization still works with the real JWT: buyer `POST /batches` → `403 "Only operator accounts can create batches."`; after DB role change to unverified operator → `403` exact pending-verification message; after DB role change to admin → `GET /admin/operators/pending` → `200` array (old JWT claims still said `role: "user"`, proving fresh DB lookup is preserved). `GET /health` → `200`.
  - Harness JWKS server + separate Express instance (`BETTER_AUTH_URL` pointed at the harness) for edge tokens signed with test keys: valid EdDSA token accepted (reached role check); expired token → `401`; token missing `exp` (valid signature and sub) → `401` (requiredClaims); token missing `sub` → `401`; token signed by a different Ed25519 key → `401`; validly signed `RS256` token whose RSA key **was published in the JWKS** → `401` (proves the algorithm allowlist rejects unapproved algorithms); `HS256` → `401`; `alg: none` → `401`; wrong issuer → `401`; wrong audience → `401`; valid token for a non-existent user → `401 "User not found. Please log in again."`.
  - Direct middleware call with a valid EdDSA token while Mongoose was not connected → `503 "Database is not connected yet."` and `next` not called.
  - `node --check src/middleware/verifyToken.js` passed.
- **Not performed / unverified:** no live production check; expiry boundary/clock-skew window not tested at the second level (normal expired token tested); no load/concurrency test; no changes to server env validation or database records beyond the temporary test account that was removed.
- **Suggested commit message:** `fix(server): harden JWT verification with EdDSA allowlist and required claims`
- **Recommended next phase:** backend `/api` prefix migration or `crops` module, then orders/payments with Stripe and the remaining protected routes reusing the hardened `verifyToken`.

### Phase FS02.1 — Crop Mongoose Model (complete)

- **Status:** Complete. Server-only phase: created `../krishi-haat-server/src/modules/crops/crop.model.js`. No API routes, controllers, services, seed data, frontend components, dependencies, existing models, or existing database records were changed or added.
- **Model (`src/modules/crops/crop.model.js`):**
  - Follows existing conventions (`import mongoose from "mongoose"`, `mongoose.models.Crop || mongoose.model("Crop", cropSchema)`, `versionKey: false`, `autoIndex: false`).
  - Collection name is exactly `"crops"`; IDs are automatic Mongoose `ObjectId`s.
  - Fields: `name` (String, required, `unique: true`, trim), `category` (String, required, enum `Fruit | Vegetable | Rice & Grain | Fish | Honey & Dairy | Spice`), `image` (String, required), `season` (String, required, trim), `description` (String, required, trim), `isActive` (Boolean, default `true`), `createdAt` (Date, default `Date.now`).
  - Named exports: `CROP_CATEGORIES` (reusable category list, matching client `src/lib/crop-categories.ts`), `cropSchema`, and `ensureCropIndexes()`.
- **Unique index initialization (safe, documented in model comments):**
  - `autoIndex: false` on the shared connection and schema means Mongoose does not create indexes on startup and does not touch other collections.
  - `name: { unique: true }` declares the unique index in the schema (`cropSchema.indexes()` → `[{ name: 1 }, { unique: true, _autoIndex: false }]`).
  - `ensureCropIndexes()` checks `isDatabaseConnected()`, then runs `Crop.collection.createIndex({ name: 1 }, { unique: true })`. It is idempotent (a repeat call is a no-op), never drops other indexes, and fails loudly if duplicates already exist. Intended to be called once after `connectToMongoDB()` from a deployment step or one-off migration script when the crops API/startup wiring is added.
  - After the index exists, duplicate names raise MongoDB error code `11000`; future crop services must catch it and return a friendly conflict/validation message.
- **Tests performed (temporary `.tmp-fs021-test.mjs` in server dir, removed afterward): 47/47 passed.**
  - `node --check src/modules/crops/crop.model.js` passed.
  - Valid document passes validation; `_id` is `ObjectId`; model name `Crop`; collection name `crops`; `batches` and `user` models/collections unchanged.
  - Defaults: `isActive` is `true`, `createdAt` is a current `Date`; custom `false`/date accepted.
  - Trimming: `name`, `season`, `description` trimmed (and trimmed values validate).
  - Required: missing or empty `name`, `category`, `image`, `season`, `description` each fail; whitespace-only `name` fails after trim.
  - Category: all six exact categories accepted; `Fruits`, `fruit`, `FISH`, `Other`, `Honey`, `Rice and Grain`, `" Spice "` rejected with enum validation error.
  - Index definition: schema declares exactly one non-`_id` index on `{ name: 1 }` with `unique: true`.
  - `ensureCropIndexes()` rejects with `"Database is not connected yet."` before connecting.
  - Against MongoDB: connected, ran `ensureCropIndexes()` twice (idempotent), verified `crops` collection exists and has index `name_1` (`{ name: 1 }`, `unique: true`); `crops` has 0 documents (no test data inserted); existing `batches` indexes unchanged (only `_id_`). Disconnected cleanly.
  - Test used `validateSync()`; Mongoose 9 prints a deprecation warning for it (test-only, not in app code).
- **Limitations / not done:** no CRUD routes/controllers/services, no seed data, no startup/migration wiring for `ensureCropIndexes()` yet, duplicate-insert error path not exercised because no documents were written to the database, and the collection was created implicitly by the unique-index creation (empty, no records). Mongoose validation is not a substitute for the unique index; the index is the enforcement.
- **Suggested commit message:** `feat(server): add Crop Mongoose model with unique name index helper`
- **Recommended next phase:** Crop module route/controller/service (Admin Crop CRUD) reusing `ensureCropIndexes()` and HeroUI modals for the future admin UI.

### Phase FS02.2 — Create and Read Crop APIs (complete)

- **Status:** Complete. Server-only phase: added the crop create/read module and wired it into Express. No update/delete/toggle endpoints, image upload, seed data, frontend components, packages, existing models, or existing records were changed. The permanent HeroUI instruction for future Add/Edit/Delete/confirmation modals remains in place (permanent rule #11).
- **Files created (server repo `../krishi-haat-server/`):**
  - `src/modules/crops/crop.route.js` — Express router mounted at `/crops` in `src/app.js`.
  - `src/modules/crops/crop.controller.js` — `addCrop`, `listCrops`, `listActiveCrops`.
  - `src/modules/crops/crop.service.js` — validation, duplicate handling, and queries using the existing `Crop` model and `AppError`.
  - `src/middleware/verifyVerifiedOperatorOrAdmin.js` — allows an admin or a verified operator (`role === "operator" && isVerified === true`); returns `401 "Please log in to continue."` if `req.user` is missing and `403 "Only verified operators or admins can access active crops."` otherwise.
- **Files modified:**
  - `src/app.js` — imports `crop.route.js` and mounts `app.use("/crops", cropRouter)` (paths have no `/api` prefix, matching existing routes).
  - `index.js` — calls `ensureCropIndexes()` after the initial `connectToMongoDB()` and before `app.listen(...)`; if it fails, logs the error type only, closes the Mongoose connection so the process can exit, sets exit code `1`, and does not start listening.
  - `AGENTS.md`, `PROJECT_REQUIREMENTS.md` — verified progress recorded.
- **Endpoints (all reuse `verifyToken`; response conventions follow existing modules):**
  - `POST /crops` — `verifyToken` + `verifyAdmin`. Success: `201 { message: "Crop created successfully.", crop }`; `crop` has string `_id`, no `__v`, `isActive` defaults to `true` (optional boolean accepted), `createdAt` from model default. Invalid input → `400` with a specific friendly message; duplicate name → `409 "A crop with this name already exists."`.
  - `GET /crops` — `verifyToken` + `verifyAdmin`. Returns a raw JSON array of all crops (active and inactive), sorted by `name` ascending, with string `_id`.
  - `GET /crops/active` — `verifyToken` + `verifyVerifiedOperatorOrAdmin`. Returns a raw JSON array of `isActive: true` crops only, sorted by `name` ascending. Buyers and unverified operators → `403`.
- **Validation in `crop.service.js`:**
  - Body must be a JSON object (arrays/non-objects treated as `{}`); string fields are trimmed. Required: `name`, `category`, `image`, `season`, `description` — missing/empty/whitespace/non-string values return `400` with field-specific messages.
  - `category` must be one of the six exact values (`Fruit`, `Vegetable`, `Rice & Grain`, `Fish`, `Honey & Dairy`, `Spice`); message: `"Category must be one of: ..."`.
  - `image` must be an absolute `http://` or `https://` URL with a hostname; rejects relative paths, protocol-relative URLs, `ftp:`, `javascript:`, `data:`, URLs with spaces, and URLs containing `<`/`>`.
  - `isActive` if provided must be a boolean (`"isActive must be true or false."`).
  - Duplicate handling: friendly `findOne({ name })` pre-check plus a catch for MongoDB duplicate-key error `11000` (race-safe with the unique index) → `AppError(409, ...)`. Mongoose `ValidationError`/`CastError` → `400 "Please provide valid crop information."`; other database errors log only `error.name` and return `500 "Could not create the crop."` / `"Could not load crops."` / `"Could not load active crops."`; disconnected DB → `503 "Database is not connected yet."` (`verifyToken` normally catches this first).
- **Tests performed (temporary `.tmp-fs022-test.mjs` in server dir, removed afterward; temporary `b_fs022_*` BetterAuth accounts and crops deleted; test server on port 5058 stopped): 60/60 checks passed.**
  - Startup with real env: server connected to MongoDB, created/confirmed `name_1` unique index on `crops` before listening, `/health` → `200 { status: "ok", database: true }`.
  - Authorization: no token on all three routes → `401 "Please log in to continue."`; buyer → `403` admin-required on `POST/GET /crops` and `403` verified-operator/admin message on `/crops/active`; unverified operator → same `403`s; verified operator → `403` admin-required on `POST/GET /crops` but `200` array on `GET /crops/active`. Tokens were issued while accounts still had `role: "user"`, then DB roles were changed — proving fresh DB role lookup.
  - Validation: empty body, whitespace/non-string name, missing/invalid category, missing/invalid image URLs (relative, non-URL, `ftp`, `javascript`, protocol-relative, space, angle brackets, `data:`), missing/whitespace season and description, non-boolean `isActive`, and JSON array body all rejected with `400`; no crops created by invalid requests.
  - Creation: valid admin create → `201` with exact message, string 24-hex `_id`, matching fields, `isActive: true`, valid `createdAt`, no `__v`; trimmed fields and `http://` image accepted; explicit `isActive: false` accepted; duplicate name (exact and with surrounding spaces) → `409`; concurrent duplicate requests → exactly one `201` and one `409` via the unique index.
  - Reads: admin `GET /crops` returned all created crops including inactive, sorted ascending, string `_id`, no `__v`; admin and verified operator `GET /crops/active` returned only active crops (excluded the inactive one), sorted; existing `GET /admin/operators/pending` (200 array) and buyer `POST /batches` guard (403) still work.
  - Cleanup verified: temporary crops, users, sessions, accounts all removed (0 leftovers); pre-existing crop/user counts and names unchanged. The user's dev server on port 3000 was only used for temporary BetterAuth signup/sign-in/token requests and was left running.
  - `node --check` passed for all new/changed server files.
- **Limitations / not verified:**
  - No update, delete, or active-toggle APIs yet; no seed data; no image upload; no public crop listing.
  - `POST /crops` accepts an optional boolean `isActive`; omitting it creates an active crop (default `true`).
  - The startup failure branch for `ensureCropIndexes()` was not exercised end-to-end (would need duplicate names or a failing index build); `ensureCropIndexes()` itself was verified in FS02.1.
  - Duplicate-name matching is case-sensitive (MongoDB default unique index behavior).
  - No automated test files were added to the repo; tests were run with a temporary script and removed.
- **Suggested commit message:** `feat(server): add crop create and read APIs with admin authorization`
- **Recommended next phase:** Admin Crop update/delete/active-toggle APIs (FS02.3), then final Harvest Batch schema/API, using HeroUI modals for the later admin crop UI.

### Phase FS02.3 — Update and Delete Crop APIs (complete)

- **Status:** Complete. Server-only phase: reused the existing crop route/controller/service files to add crop update/delete, make the public crop list active-only, and add an admin-only "all crops" list. No new files, packages, frontend components, database models, seed data, or unrelated code were changed. Existing `POST /crops` and `GET /crops/active` behavior is preserved. HeroUI instruction for future crop UI modals remains in permanent rule #11.
- **Files modified (server repo `../krishi-haat-server/`):**
  - `src/modules/crops/crop.route.js` — new route layout (public list, admin all list, preserved active route, admin PATCH/DELETE).
  - `src/modules/crops/crop.controller.js` — added `editCrop` and `removeCrop`; `listActiveCrops` now also serves the public list.
  - `src/modules/crops/crop.service.js` — shared field validators (`parseName`, `parseCategory`, `parseImage`, `parseSeason`, `parseDescription`, `parseIsActive`), added `updateCropById` and `deleteCropById`, imports existing `Batch` model for reference checks.
  - `AGENTS.md`, `PROJECT_REQUIREMENTS.md` — verified progress recorded (including remaining reference-integrity checks for the final Batch implementation).
- **Endpoints (all routes remain without the `/api` prefix):**
  - `GET /crops` — **Public** (no token). Returns active crops only (`isActive: true`), sorted by name, raw JSON array with string `_id` and no `__v`. Reuses `getActiveCrops`.
  - `GET /crops/all` — `verifyToken` + `verifyAdmin`. Returns every crop (active + inactive), sorted by name. This replaces the old admin-only `GET /crops` listing.
  - `GET /crops/active` — **preserved**: `verifyToken` + `verifyVerifiedOperatorOrAdmin`, returns active crops only.
  - `POST /crops` — **unchanged**: `verifyToken` + `verifyAdmin`, `201 { message: "Crop created successfully.", crop }`, validations now use the shared helpers.
  - `PATCH /crops/:id` — `verifyToken` + `verifyAdmin`. Success: `200 { message: "Crop updated successfully.", crop }` with string `_id`, no `__v`, updated fields returned.
    - Validates ObjectId → `400 "Invalid crop id."`; missing crop → `404 "Crop not found."`.
    - Only `name`, `category`, `image`, `season`, `description`, `isActive` may be updated. Unknown fields (e.g. `createdAt`, `_id`, `foo`) → `400 "Only name, category, image, season, description, and isActive can be updated."`; empty/non-object body → `400 "Please provide at least one field to update."`
    - Provided fields use the same validation and trimming as create; `isActive` must be boolean and activates/deactivates the crop.
    - Duplicate name (trimmed, different crop) → `409 "A crop with this name already exists."` (pre-check + unique-index error `11000` catch). Saving the same crop's own name is allowed.
    - Does not modify `createdAt`.
  - `DELETE /crops/:id` — `verifyToken` + `verifyAdmin`. Success: `200 { message: "Crop deleted successfully." }`. Invalid id → `400 "Invalid crop id."`; missing crop → `404 "Crop not found."`; crop used by any batch → `409 "This crop cannot be deleted because one or more batches are using it."` (friendly message, crop kept).
- **Reference integrity behavior:**
  - `DELETE /crops/:id` checks `Batch.exists({ $or: [{ cropId: crop._id }, { cropId: crop._id.toString() }, { cropName: crop.name }] })`. It blocks for new-schema batches linked by `cropId` (ObjectId or string) and for legacy batches linked only by `cropName`.
  - `PATCH /crops/:id` rename: when the name changes, legacy batches without a `cropId` are updated with `Batch.updateMany({ cropName: oldName, cropId: { $exists: false } }, { $set: { cropName: newName } })`, so legacy references follow the rename and delete protection keeps working. Batches with `cropId` keep their `cropId` reference untouched. The current `Batch` model does not yet define `cropId`; Mongoose preserves the raw `cropId` filter (verified via `getFilter()`), and the field is queried directly.
  - No `Batch` model changes: `batch.model.js` is untouched.
- **Tests performed (temporary `.tmp-fs023-test.mjs` in server dir, removed afterward; temporary `b_fs023_*` BetterAuth accounts, crops, and batches deleted; test server on port 5059 stopped): 80/80 checks passed.**
  - Startup with real env on isolated port 5059; server connected, crop unique index available, `/health` OK.
  - Access rules: public `GET /crops` returns active crops without token; `GET /crops/all` requires admin (no token 401; buyer/verified operator/unverified operator 403; admin 200); preserved `GET /crops/active` still 401 without token, 403 for buyer/unverified operator, 200 for verified operator/admin; `POST /crops` auth and validation regressions pass; `PATCH`/`DELETE` require admin (401 no token, 403 buyer/operators) and unauthorized requests changed nothing.
  - Id/not-found: invalid ids → 400 `"Invalid crop id."`; unknown valid ObjectId → 404 `"Crop not found."` for both PATCH and DELETE.
  - PATCH validation: empty body, JSON array body, unknown fields (`foo`, `createdAt`, `_id`, allowed+unknown), bad name/category/image URLs/season/description/`isActive` types all rejected with the expected 400 messages; crop unchanged after all invalid requests.
  - PATCH success: single-field update trimmed and preserved other fields/`createdAt`/no `__v`; multi-field update including name/category/image/description; duplicate name (exact and with surrounding spaces) → 409 with crop unchanged; same-name save allowed; `isActive: false` hides crop from public `GET /crops` and `/crops/active` while still visible in `/crops/all`; `isActive: true` re-activates it publicly.
  - Legacy batch reference: created via real `POST /batches` (no `cropId`); DELETE crop → 409 friendly error and crop kept; rename crop → 200 and legacy batch `cropName` updated (other fields/id preserved); delete still blocked after rename; second rename kept batch name in sync.
  - New-schema reference: batch with `cropId` ObjectId blocks deletion and keeps referencing renamed crop; batch with string `cropId` also blocks deletion.
  - Unreferenced delete: `DELETE` returns 200 message, crop removed from DB and `/crops/all`; second delete → 404. Final public list had only remaining active crops sorted.
  - DB-disconnected guard (direct service call in the parent process): `updateCropById`/`deleteCropById` reject with 503 `"Database is not connected yet."`.
  - Cleanup verified: 5 temp crops (1 deleted in test, 4 cleaned), 3 temp batches (1 legacy via API + 2 direct), 4 users, sessions, and accounts all removed; pre-existing crop/batch/user counts and IDs unchanged. Dev server on port 3000 was only used for temporary BetterAuth signup/sign-in/token calls and left running.
  - `node --check` passed for all modified crop files.
- **Limitations / remaining reference-integrity checks for the final Batch implementation:**
  - `batch.model.js` does not define `cropId` yet — final Batch schema must add it (`ObjectId`, ref `Crop`) and batch creation must set it, require the crop to exist and be active, and copy `cropName`/`category` from the stored crop.
  - Legacy batches (cropName only) still need a backfill/migration plan; until then dual `cropId` + `cropName` checking remains necessary.
  - Renaming a crop does not update copied `cropName` on `cropId`-linked batches (their reference is preserved via `cropId`); category changes do not sync batch `category`; decide these snapshot/sync rules during final Batch implementation.
  - Legacy batch name matching is exact and case-sensitive; legacy batch creation trims `cropName`, so pre-existing documents with untrimmed/odd-cased names may need migration.
  - Crop update and legacy batch rename sync are sequential without a transaction; if the second step fails unexpectedly, the crop is renamed but legacy batch names are not updated (rare; documented).
  - Duplicate rename race is handled by the `11000` catch but was not separately concurrency-tested in this phase.
  - No indexes on `batches.cropId` / `batches.cropName` yet (`autoIndex` is off); consider when finalizing Batch schema.
  - No automated test files were added to the repo; tests used a temporary script that was removed.
- **Suggested commit message:** `feat(server): add crop update and delete APIs with batch reference protection`
- **Recommended next phase:** Final Harvest Batch schema and APIs (cropId reference, active-crop rule, batch creation validation) incorporating the reference-integrity checks recorded above.

### Phase FS02.5 — Admin Manage Crops Page UI (complete)

- **Status:** Complete. Frontend-only phase in `krishi-haat-client`: added the Admin Manage Crops page with a read-only HeroUI Table backed by the existing protected `GET /crops/all` endpoint, loading/error/empty states, and enabled the "Manage Crops" admin sidebar link. No modals, image upload, mutation calls, mocks, new routes beyond `/dashboard/admin/crops`, packages, backend changes, or database changes. The permanent HeroUI modal rule (#11) remains in place for the next crop UI phase.
- **Files created:**
  - `src/app/(dashboard)/dashboard/admin/crops/page.tsx` — Server Component with `export const instant = false`, route metadata (`Manage Crops | KrishiHaat` + description), `await requireRole("admin", "/dashboard/admin/crops")` admin guard, and `<AdminCrops />`.
  - `src/components/dashboard/admin-crops.tsx` — `"use client"` component containing the header, states, table, and real data loading.
- **Files modified:**
  - `src/components/dashboard/DashboardSidebar.tsx` — admin "Manage Crops" item now has `href: "/dashboard/admin/crops"`, so it renders as an enabled link (desktop expanded/collapsed and mobile drawer) and uses the existing exact-match active logic (`pathname === href`). Other unimplemented admin items remain disabled placeholders.
  - `AGENTS.md`, `PROJECT_REQUIREMENTS.md` — verified progress recorded.
- **Page header:** dark green `rounded-[24px] bg-[#14532d]` card matching the admin overview; lime pill "Admin · Crop management" with `FaSeedling`; heading "Manage Crops"; description "Maintain the master crop list used by harvest batches. Active crops are available to verified operators when they create a batch."; HeroUI `Button` "Add Crop" with `FiPlus` and `isDisabled` (no modal yet), lime-styled with Tailwind utilities; header uses `flex-wrap` so the button stacks below the text on narrow/mobile widths.
- **Data loading:** `apiFetch<Crop[]>("/crops/all")` (existing helper sends the JWT as `Authorization: Bearer` and refreshes once on 401). Initial load runs in `useEffect` with a `cancelled` flag cleanup; retry/refresh uses `loadCrops()` which resets loading/error and re-fetches. Crop type: `_id`, `name`, `category`, `image`, `season`, optional `description`, `isActive`.
- **States:**
  - **Loading:** white rounded card with HeroUI `Spinner` (`size="lg" color="current"`, green text color) and "Loading crops..." inside a `role="status"` `aria-live="polite"` container.
  - **Error:** HeroUI `Alert status="danger"` with `Alert.Indicator`, title "Could not load crops", description showing the API/network error message, and an enabled HeroUI "Try Again" outline button (`FiRefreshCw`) that calls `loadCrops()`.
  - **Empty:** dashed green empty card with `FaSeedling` icon, heading "No crops yet", explanatory text ("No crops have been added yet. Once crops are created, they will appear in this table."), and an enabled "Refresh list" outline button.
- **Crops table:** HeroUI `Table variant="secondary"` in a white rounded card; `Table.ScrollContainer` (horizontal scroll inside the card) wrapping `Table.Content className="min-w-[860px]"` with `aria-label="Crops list"`. Columns: **Image**, **Name** (row header), **Category**, **Season**, **Status**, **Actions**; header cells styled with light green background. Each row shows:
  - 56px rounded thumbnail (`<img loading="lazy">` with `alt={crop.name}`) — uses `<img>` with a documented `eslint-disable-next-line @next/next/no-img-element` because crop images can be any admin-entered URL and `next/image` remote host patterns are not configured;
  - bold name + optional 2-line muted description;
  - category and season text from real data;
  - status HeroUI `Chip` (`variant="soft"`): `color="success"` "Active" or `color="default"` "Inactive";
  - three disabled icon-only HeroUI `Button`s (all `isDisabled`), each with an SVG icon from React Icons and an `aria-label` that includes the crop name: Edit (`FiEdit2`, `aria-label="Edit <name>"`), Activate/Deactivate (`FiPower`, amber styling when active with `aria-label="Deactivate <name>"`, green styling when inactive with `aria-label="Activate <name>"`), Delete (`FiTrash2` red styling, `aria-label="Delete <name>"`). HeroUI v3 Button TypeScript props do not include `title`, so no native `title` attributes are used.
- **Sidebar/navigation behavior:** the "Manage Crops" admin link is active (`aria-current="page"`, `data-active`, highlighted) only on `/dashboard/admin/crops`; "Overview" is inactive there and "Manage Crops" stays an enabled link on `/dashboard/admin`. Clicking the link in the desktop sidebar or mobile drawer navigates to the page; selecting it in the mobile drawer closes the Sheet.
- **Responsive:** no horizontal page overflow at 1280, 1024, 768, 390, or 320 px. At 1280 px the desktop sidebar is visible (256px) and the table fits without internal scrolling. At 768 px (desktop sidebar still visible) and at 390/320 px the table scrolls horizontally inside its card while the header, description, Add Crop button, and top bar fit the viewport. At 390 px the desktop sidebar is hidden and the top-bar trigger opens the drawer with the enabled Manage Crops link.
- **Testing performed:**
  - Targeted ESLint on the new/modified files: 0 errors/warnings. Full-project `npx eslint`: 0 errors, 1 pre-existing warning in `src/components/home/hero.tsx` (unused eslint-disable directive).
  - `npx tsc --noEmit`: passed. `npm run build`: passed; route list now includes `ƒ /dashboard/admin/crops` (no route renamed; all previous routes remain).
  - Temporary browser verification script (`.tmp-fs025-test.mjs`, removed afterward) ran against the production build (`next start` on isolated port 3100), the running backend on port 5000, and real MongoDB: **57/57 checks passed**.
    - Used temporary `b_fs025_*` admin/buyer/verified-operator accounts (DB roles changed after JWT issuance, so tokens kept stale `role: "user"` claims — proving fresh DB role lookup), and 3 temporary crops created via the backend (`POST /crops`).
    - Verified: logged-out `/dashboard/admin/crops` → `307 /login?redirect=/dashboard/admin/crops`; buyer → `/dashboard/user` and operator → `/dashboard/operator` redirects with no Manage Crops link in their sidebars; admin page title/header/description and disabled Add Crop button; initial load requests real `GET /crops/all` with Bearer auth and shows the Spinner + "Loading crops..." state; real empty state (no crops yet) with Refresh list and no table; after creating real crops via the backend (2 active, 1 inactive), Refresh list renders the HeroUI table with 6 headers, sorted rows, real images/alts/names/descriptions/categories/seasons, Active/Inactive Chips (`chip--success`/`chip--default` + `chip--soft`), and 3 disabled icon buttons per row with correct labels/colors; failed request reload shows danger Alert "Could not load crops" + message and enabled "Try Again" (no table), and Try Again recovers the table; admin sidebar exact link order, enabled Manage Crops link, active states for Overview ↔ Manage Crops navigation; responsive checks at 1280/1024/768/390/320; mobile drawer opens with the enabled Manage Crops link, navigates, closes, and loads the table; after deleting temp crops the empty state returns; no unexpected browser console/runtime errors.
    - Note: because the running backend's `CLIENT_URL` allows `http://localhost:3000` and the isolated production test ran on `http://localhost:3100`, the headless Edge verification launched with `--disable-web-security` + `--remote-allow-origins=*` so cross-origin test requests from port 3100 reached the backend. No CORS/backend configuration was changed; on the normal port-3000 origin requests are allowed.
    - Cleanup verified: temporary users, sessions, accounts, and crops all removed; pre-existing crops/batches/users unchanged.
  - Screenshots reviewed at 1280px and 390px (desktop table with Active/Inactive chips and disabled actions; mobile header + internally scrolling table).
- **Limitations / intentionally not implemented:**
  - Add Crop, Edit, Activate/Deactivate, and Delete are disabled UI placeholders — no HeroUI modals, mutation requests, toasts, or confirmation dialogs are wired yet (the crop update/delete/toggle APIs already exist from FS02.3).
  - No crop image upload; images remain validated URLs.
  - No search, filter, sort, or pagination on the crops table.
  - On mobile/tablet the 6-column table requires horizontal scrolling inside its card.
  - Uses a centered spinner (not skeleton) for loading.
  - Manage Crops is now enabled in the admin sidebar; Manage Users, All Batches, Transactions, and My Profile remain disabled placeholders.
- **Suggested commit message:** `feat(dashboard): add admin manage crops list page`
- **Recommended next phase:** Admin crop Add/Edit HeroUI Modal and Activate/Deactivate/Delete confirmation dialogs wired to the existing crop APIs (permanent rule #11), then final Harvest Batch schema and APIs.

### Phase FS02.6.1 — Admin Add Crop Modal UI (complete)

- **Status:** Complete. UI-only phase in `krishi-haat-client`: enabled the Admin Manage Crops "Add Crop" button and added a HeroUI Modal form with inline validation, local image preview, and reset-on-close behavior. Submission is intentionally disabled and no API call is made. No backend, model, database, package, or dependency changes; the existing table/states/sidebar behavior is untouched.
- **Files created:**
  - `src/components/dashboard/add-crop-modal.tsx` — `"use client"` HeroUI Modal + form component.
- **Files modified:**
  - `src/components/dashboard/admin-crops.tsx` — added `isAddModalOpen` state, removed `isDisabled` from the header "Add Crop" button (`onClick={() => setIsAddModalOpen(true)}`), and rendered `<AddCropModal isOpen={isAddModalOpen} onOpenChange={setIsAddModalOpen} />`.
  - `src/lib/auth-server.ts` — included Cache Components fix: `getCurrentUser()` now calls `await io()` from `next/cache` before `jwtVerify` so `jose`'s internal time check never runs during prerendering for `/dashboard/admin` and `/dashboard/admin/crops`.
  - `AGENTS.md`, `PROJECT_REQUIREMENTS.md` — verified progress recorded.
- **Modal structure and controlled behavior:**
  - Uses official HeroUI v3 composition: `Modal` → `Modal.Backdrop isOpen={isOpen} onOpenChange={handleOpenChange} variant="blur"` → `Modal.Container size="lg" placement="center" scroll="inside"` → `Modal.Dialog className="max-h-[calc(100dvh-2rem)] sm:max-w-xl"` with `Modal.CloseTrigger`.
  - Header: forest-green seedling icon badge (`FaSeedling`), heading "Add a new crop", and note "Add the crop details now. Saving will be connected in the next phase."
  - Body contains `Form id="add-crop-form"` (grid, 1 column on mobile, 2 columns from `sm`) inside `Modal.Body`; footer is outside the form and the disabled submit button references the form via `form="add-crop-form"`.
  - Closing via Cancel, X close trigger, Escape, or backdrop click calls `handleOpenChange(false)`, which resets all fields, touched flags, preview image, and the file input before closing. Reopening always starts clean.
- **Form fields:**
  - **Crop name** (`TextField` + `Input`, required, placeholder "e.g. Himsagar Mango").
  - **Category** (HeroUI `Select` + `Select.Trigger`/`Value`/`Indicator` + `Select.Popover`/`ListBox`, required, placeholder "Select a category") populated from the shared `CROP_CATEGORIES` in `src/lib/crop-categories.ts`: exactly `Fruit`, `Vegetable`, `Rice & Grain`, `Fish`, `Honey & Dairy`, `Spice`.
  - **Season** (`TextField` + `Input`, required, placeholder "e.g. May to July").
  - **Image** (styled `Label htmlFor="cropImage"` upload area, required red asterisk, `sr-only` `<input type="file" accept="image/*">`). Selecting a file creates a local `URL.createObjectURL` preview shown in a 64px `img` with filename and the note "Local preview only. Upload is not connected yet."; a Remove button clears the preview/file and triggers the required error. Object URLs are revoked on preview change/unmount via `useEffect`.
  - **Description** (`TextField` + `TextArea rows={3}`, required, placeholder "Short description of the crop and its harvest.").
- **Validation and inline errors:**
  - Required errors are shown per field after blur or submit attempt: "Crop name is required.", "Please select a crop category.", "Season is required.", "Description is required.", "Please choose a crop image."
  - Text fields/description use HeroUI `FieldError` with `isInvalid`; image uses a `role="alert"` message. Field errors clear as soon as the value becomes valid.
  - Footer submit button "Add Crop" (`type="submit"`, `FiPlus`, `isDisabled`) stays disabled even with a complete valid form; `handleSubmit` only calls `preventDefault()` and marks all fields touched; it never calls `fetch`/`apiFetch`. No toast, navigation, or fake success state is produced.
  - Footer also shows the note "Saving crops will be enabled in the next phase." and a Cancel button using `slot="close"`.
- **Testing performed:**
  - Targeted ESLint on `src/components/dashboard/add-crop-modal.tsx` and `src/components/dashboard/admin-crops.tsx`: passed; `npx tsc --noEmit`: passed; `npm run build`: passed with route list unchanged (including `ƒ /dashboard/admin/crops`).
  - Temporary headless Edge CDP test against the production build (`next start` on port 3100) with a temporary `b_fs0261_*` admin account (role updated in DB after JWT issuance): **43/43 checks passed** — header Add Crop button enabled; modal opens with heading, all fields, Cancel, and disabled Add Crop submit; real-click blur shows all three required text errors; category select lists exactly the six categories in order and selects Fruit; file chooser sets `hero-image.png` and renders a blob preview (`naturalWidth > 0`) with filename and local-only note; remove image clears preview and shows the image required error; text inputs accept values and clear their errors; submit stays disabled with a complete form; Cancel, Escape, X close trigger, and outside backdrop click all close the modal; reopening after each method shows empty fields, placeholder category, no preview, empty file input, and no validation errors; no `POST /crops` network request occurred; modal fits within viewport with visible submit at 1280×900, 1024×768, 768×900, 390×844, and 320×720 with no horizontal overflow.
  - Screenshots reviewed at 1280px (2-column desktop dialog) and 390px (single-column dialog with scrollable body and stacked full-width Cancel/Add Crop buttons).
  - Test script and temporary admin user/sessions/accounts were removed; production test server on port 3100 was stopped. Existing dev server on port 3000 and backend on port 5000 were left running.
- **Limitations / intentionally not implemented:**
  - Add Crop submission is disabled; no `POST /crops` request, image upload, success toast, list refresh, or server error handling is wired yet.
  - Edit modal, Activate/Deactivate, and Delete confirmations remain disabled placeholders.
  - Image validation only enforces a file being chosen and relies on the browser `accept="image/*"` filter; no client-side file-size/type validation or remote upload exists yet.
  - No automated test files were added; verification used a temporary script removed afterward.
- **Suggested commit message:** `feat(dashboard): add admin Add Crop modal UI`
- **Recommended next phase:** Wire Add Crop submission (image upload or validated image URL handling, `POST /crops`, duplicate-name/server error toast, refresh list, close modal on success), then Edit Crop modal and Activate/Deactivate/Delete confirmation dialogs using HeroUI Modal (permanent rule #11).

### Phase FS02.6.2 — Image Upload and Create Crop API Integration (complete)

- **Status:** Complete. Client-only phase (`krishi-haat-client`): made the Admin Add Crop HeroUI Modal fully functional — validates the selected image (JPG/PNG/WebP, max 5 MB), uploads it to ImgBB through an authenticated Next.js server route that keeps `IMGBB_API_KEY` server-only, submits the crop + image URL to `POST /crops` via the existing `apiFetch` helper, shows HeroUI success/error toasts and loading states, prevents duplicate submissions, and closes/resets/refreshes the crop table on success. No packages installed, no Express server files changed, no database or other dashboard behavior changed.
- **Environment setup:** `IMGBB_API_KEY` exists in the client `.env` as a server-only variable (no `NEXT_PUBLIC_` prefix) and is referenced only in the server route handler. If missing, the upload route returns `500` with `"Image upload is not configured. Add IMGBB_API_KEY to the server environment and restart the app."` and the modal shows that message as a danger toast. No fake key or fake success is used. Verified the key value does not appear in any `.next/static` browser chunk.
- **Files created:**
  - `src/lib/upload-image.ts` — reusable client helper exporting `MAX_IMAGE_SIZE_BYTES` (5 MB), `ALLOWED_IMAGE_TYPES` (`image/jpeg`, `image/png`, `image/webp`), `validateImageFile(file)` (checks MIME type, allows extension fallback when the browser leaves `file.type` empty, rejects empty files and files over 5 MB with friendly messages), and `uploadImage(file)` (native `fetch` POST of multipart `FormData` (`image`) to same-origin `/api/uploads/image`, parses JSON, throws the API/network message on failure, returns the uploaded URL).
  - `src/app/api/uploads/image/route.ts` — authenticated Next.js Route Handler `POST /api/uploads/image`: checks `IMGBB_API_KEY` (500 setup message if missing), requires a logged-in admin via `getCurrentUser()` (401 `"Please log in to continue."`, 403 `"Only admins can upload crop images."`), parses `request.formData()`, requires an `image` File field, validates MIME is JPG/PNG/WebP, rejects empty files and files over 5 MB with 400 messages, uploads the bytes as multipart `image` to `https://api.imgbb.com/1/upload?key=<server key>`, validates the returned `data.data.url` is an `http(s)` URL, returns `201 { url }`; ImgBB/network/parse failures return `502 { message: "Could not upload the image. Please try again." }`. The key is never logged or returned to the browser.
- **Files modified:**
  - `src/components/dashboard/add-crop-modal.tsx` — added `onCreated: () => void | Promise<void>` prop; replaced the disabled submit with real submission:
    - `handleSubmit` prevents default, blocks duplicate submits with `isSubmitting` state plus a `submittingRef` guard, marks all fields touched, shows all inline required errors if invalid, then runs `uploadImage(imageFile)` followed by `apiFetch("/crops", { method: "POST", body: JSON.stringify({ name, category, image, season, description }) })` (trimmed strings).
    - Loading state: submit shows `FiLoader` spinner + `"Uploading..."`; all inputs/select/textarea, image chooser, Remove button, Cancel and Close (X) are disabled; Escape/backdrop dismissal is disabled; preview note switches to `"Uploading image and saving crop..."`.
    - Success: `toast.success("Crop created successfully.")`, form/values/preview/file input are reset, modal closes, then `await onCreated()` refreshes the table. Reopening starts clean.
    - Failure (upload or API): `toast.danger(message)` with the server/helper error message; modal stays open with all entered values, category, and image preview preserved; submit becomes enabled again.
    - Image validation errors are shown inline under the image field (`"Image must be a JPG, PNG, or WebP file."`, `"Please choose a valid image file."`, `"Image must be 5 MB or smaller."`); file input `accept` is `image/jpeg,image/png,image/webp`. Only the inline messages remain (no fake/next-phase notes); footer note now reads `"Saving uploads the image and adds the crop right away."` and preview note `"Ready to upload when you save."`.
    - Form `ref` sets `noValidate` so clicking Add Crop with empty fields shows the five inline required errors instead of native browser validation popups.
  - `src/components/dashboard/admin-crops.tsx` — passes `onCreated={loadCrops}` to `AddCropModal` so the table refreshes after creation.
  - `src/lib/auth-server.ts` — carries the uncommitted Cache Components fix from FS02.6.1 (`await io()` before `jwtVerify` in `getCurrentUser`).
  - `AGENTS.md`, `PROJECT_REQUIREMENTS.md` — verified progress recorded.
- **Testing performed:**
  - Targeted and full-project ESLint: 0 errors (1 pre-existing warning in `src/components/home/hero.tsx`); `npx tsc --noEmit`: passed; `npm run build`: passed with route list adding `ƒ /api/uploads/image` and all previous routes unchanged.
  - Temporary headless Edge CDP test against the production build (`next start` on ports 3100 and 3101, temporary `b_fs0262_*` admin/buyer accounts; role updated in DB after JWT issuance): **44/44 checks passed**.
    - Route handler directly: 401 without cookie; 403 for buyer; 400 missing `image` field; 400 `text/plain` file; 400 empty file; 400 file over 5 MB; 201 real ImgBB upload returning an `https://i.ibb.co/...` URL; missing-key server (port 3101 with `IMGBB_API_KEY=` empty) returns 500 message mentioning `IMGBB_API_KEY`; invalid image bytes labelled `image/png` rejected by ImgBB → 502 friendly error.
    - Browser modal: initial empty state loaded; Add Crop enabled; empty submit shows all five required inline errors and makes no upload request; client rejects TXT file and >5 MB file without calling the upload route; valid PNG shows preview and clears image error; fields + category accepted.
    - Loading/duplicate: submit shows `Uploading...`, disables fields/Cancel/submit, Escape is blocked, modal stays open, and rapid `requestSubmit()` calls produce exactly one upload request.
    - Upload failure (intercepted 502, delayed): danger toast shown, modal stays open with values/category/preview preserved and submit re-enabled, no crop created.
    - Successful creation (real upload + real `POST /crops`): loading state shown, success toast `"Crop created successfully."`, modal closes, `GET /crops/all` re-fetched and table shows the new row with image (`https://i.ibb.co/...`), name, description, category `Fruit`, season `May to July`, Active chip; exactly one upload and one `POST /crops`; crop stored in MongoDB with uploaded image URL and fields; reopening modal shows clean reset fields/no preview/no errors.
    - Duplicate name: real `409` message `"A crop with this name already exists."` shown as danger toast, modal stays open with values/preview preserved, only one crop exists and table shows one row.
    - API error (intercepted 500, upload mocked): danger toast with server message `"Could not create the crop."`, modal stays open with values/preview preserved, `POST /crops` called once with exact trimmed payload including the uploaded image URL, no crop created.
  - Test environment note: production test servers were started with `BETTER_AUTH_URL=http://localhost:3000` so issued JWTs matched the running backend's issuer/audience (`http://localhost:3000`), and Edge used `--disable-web-security` because the backend CORS allowlist only includes the normal `http://localhost:3000` origin. No app/backend/CORS configuration was changed.
  - Cleanup: temporary `b_fs0262_*` users/sessions/accounts and `FS0262*` crops removed (0 leftovers; database back to 0 crops and 4 pre-existing users); temporary test script removed; test servers on 3100/3101 stopped; existing dev server on 3000 and backend on 5000 left untouched.
- **Limitations / not implemented:**
  - ImgBB upload happens before `POST /crops`; if crop creation then fails (duplicate name, API error), the already-uploaded ImgBB image is not deleted (orphan remote image), and resubmitting uploads it again. No ImgBB delete integration exists.
  - Server checks MIME type/size, not file magic bytes; invalid bytes disguised as an image are rejected downstream by ImgBB (friendly 502).
  - When the browser reports an empty MIME type, the client helper falls back to the filename extension for validation, but the server route requires an allowed MIME type.
  - External ImgBB network availability is required for uploads; temporary verification uploads created a few tiny test images in the configured ImgBB account that could not be deleted via the API.
  - Edit Crop modal, Activate/Deactivate, and Delete UI actions remain disabled placeholders; no image cleanup on crop delete.
  - No automated test files were added; verification used a temporary script removed afterward. No visual pixel-diff regression.
- **Suggested commit message:** `feat(dashboard): wire Add Crop image upload and create API`
- **Recommended next phase:** Edit Crop modal and Activate/Deactivate/Delete confirmation dialogs using HeroUI Modal wired to the existing crop APIs (permanent rule #11), then final Harvest Batch schema and APIs.

### Phase FS02.7.1 — Edit Crop Modal and API Integration (complete)

- **Status:** Complete. Client-only phase (`krishi-haat-client`): enabled the Admin Manage Crops table's Edit button and added a HeroUI v3 Edit Crop Modal that pre-fills the selected crop, displays its current image with optional replacement (uploading only when a new image is chosen), submits changes via `apiFetch` `PATCH /crops/:id`, and handles validation, loading/duplicate-submit protection, toasts, and table refresh. No packages installed, no Express server files changed, and Activate/Deactivate/Delete remain disabled placeholders.
- **Files created:**
  - `src/components/dashboard/edit-crop-modal.tsx` — `"use client"` HeroUI Modal + form component. Props: `{ crop, onClose, onUpdated }` where `crop` supplies `_id`, `name`, `category`, `image`, `season`, `description?`.
    - Pre-fills form state from the selected crop on mount (modal is keyed by `crop._id` in the table and unmounted on close, so every open starts from fresh crop data); displays the current crop image from `crop.image` with `"Current crop image"` and `"The current image will be kept unless you choose a new one."`.
    - Reuses `validateImageFile`/`uploadImage` from `src/lib/upload-image.ts` and `CROP_CATEGORIES`; hidden file input `#editCropImage` (`accept="image/jpeg,image/png,image/webp"`) under label `"Choose a new crop image (optional)"` with `"JPG, PNG, or WebP up to 5 MB"`. Selecting a valid file shows a local blob preview, filename, `"New image ready to upload."`, and a `"Remove new image"` button that reverts to the current image. Invalid type/size shows the existing inline image error messages (`"Image must be a JPG, PNG, or WebP file."`, `"Image must be 5 MB or smaller."`) and keeps the current image. No upload happens on selection.
    - Required validation for name, category, season, description uses the same inline `FieldError` pattern and messages as Add Crop; form `ref` sets `noValidate` so empty submits show inline errors instead of native browser popups.
    - Submit (`handleSubmit`) uses `submittingRef` + `isSubmitting` duplicate-submit protection. If a new image is selected, calls `uploadImage(newImageFile)` once; builds PATCH body with trimmed `name`, `category`, `season`, `description`, and includes `image: uploadedUrl` **only** when a replacement image was chosen (otherwise `image` is omitted so the existing URL is preserved). Calls `apiFetch("/crops/" + crop._id, { method: "PATCH", body })`.
    - Loading: submit shows `FiLoader` + `"Saving..."`; all fields/select/image input/Remove new image/Cancel/X are disabled; Escape/backdrop dismissal blocked; note shows `"Uploading image and saving changes..."` when a new image is uploading or `"Saving changes..."` otherwise.
    - Success: `toast.success("Crop updated successfully.")`, closes the modal (`onClose()`, unmount resets state/preview and revokes object URL), then awaits `onUpdated()` to refresh the crop table.
    - Failure (upload or PATCH): `toast.danger(message)` with the server/helper message; modal stays open with all edited values, selected category, and any new image preview preserved; submit re-enabled by `finally`. Closing via Cancel/X/Escape discards changes; reopening re-prefills from the crop row.
    - Footer note: `"Changes are saved right away. The current image stays unless a new one is selected."`; actions: Cancel (`slot="close"`) and `"Save Changes"` (`FiEdit2`, `form="edit-crop-form"`).
  - `AGENTS.md`, `PROJECT_REQUIREMENTS.md` — verified progress recorded.
- **Files modified:**
  - `src/components/dashboard/admin-crops.tsx` — imported `EditCropModal`, added `editingCrop` state, enabled the table Edit icon button (`onClick={() => setEditingCrop(crop)}`, removed `isDisabled`, added hover styling, kept `aria-label="Edit <name>"`), and conditionally renders `<EditCropModal key={editingCrop._id} crop={editingCrop} onClose={() => setEditingCrop(null)} onUpdated={loadCrops} />`. Activate/Deactivate and Delete buttons remain disabled placeholders.
- **Testing performed:**
  - Targeted ESLint on `edit-crop-modal.tsx` and `admin-crops.tsx`: passed; full-project `npx eslint`: 0 errors (1 pre-existing warning in `src/components/home/hero.tsx`); `npx tsc --noEmit`: passed; `npm run build`: passed with the route list unchanged (`ƒ /dashboard/admin/crops` present).
  - Temporary headless Edge CDP test against the production build (`next start` on port 3100 with `BETTER_AUTH_URL=http://localhost:3000` to match the running backend's issuer/audience, and `--disable-web-security` for the port-3100 origin; temporary `b_fs0271_*` admin account whose role was set in MongoDB after JWT issuance, seeded `FS0271*` crops with a real ImgBB seed image): **46/46 checks passed**.
    - Table: seeded crops loaded; Edit button enabled; Activate and Delete still disabled; no upload/PATCH on opening modal.
    - Prefill/display: heading `"Edit crop"`, name/category/season/description prefilled; current crop image shown with correct `src`/`alt` and current-image helper text; `"Choose a new crop image (optional)"` present.
    - Validation: clearing name/season/description and submitting shows all three inline errors with no requests; TXT replacement rejected inline while current image stays; >5 MB PNG rejected inline; no upload requests from invalid choices; valid PNG shows blob preview/filename/ready note/remove button; removing new image reverts to current image and clears file input.
    - Close/reset: Cancel closes and reopening restores original prefilled values; Escape closes and reopens clean; X close trigger closes on mobile without saving; no extra PATCH from closing.
    - Duplicate name (no new image): real backend `409` toast `"A crop with this name already exists."`; modal stays open preserving values (including changed category `Spice`) and current image; exactly one PATCH sent with no `image` field; no upload; both crops unchanged in MongoDB.
    - API error (intercepted 500 delay): toast `"Could not update the crop."`; modal stays open with edited season/description preserved; one PATCH with no `image` field; no upload; crop unchanged in MongoDB.
    - Successful edit without image replacement (intercepted delayed PATCH to observe loading): loading shows `"Saving..."`, disables fields/Cancel/submit with `"Saving changes..."`; Escape blocked; rapid `requestSubmit()` calls produced exactly one PATCH; modal closes; `GET /crops/all` refresh shows renamed/edited row with new category/season/description, Active chip, old name gone, original image URL preserved; PATCH body has no `image` field; exactly one PATCH and no upload; MongoDB updated with preserved `image`, untouched `isActive`/`createdAt`.
    - Successful edit with optional image replacement: modal prefilled updated crop; new distinct valid PNG shows blob preview; submit uploads once to ImgBB and PATCH contains `image` equal to the new uploaded URL (different from original); modal closes; table refresh shows row with new image URL; other fields preserved in MongoDB; exactly one row.
    - Mobile viewport (390×844): edit modal fits within viewport, no horizontal overflow, `"Save Changes"` visible.
  - Cleanup: temporary `b_fs0271_*` users/sessions/accounts and `FS0271*` crops removed (0 leftovers; database back to 0 crops and 4 pre-existing users); temporary test script removed; test server on 3100 stopped; existing dev server on 3000 and backend on 5000 left untouched.
- **Limitations / not implemented:**
  - Replacement image is uploaded before PATCH; if PATCH then fails (duplicate name/API error), the uploaded ImgBB image is not deleted and resubmitting re-uploads it again. No ImgBB delete integration.
  - The current image cannot be removed, only replaced; if a valid replacement is selected and PATCH fails, the new preview stays so the user can retry (still one upload only on next submit success path, but each retry re-uploads).
  - ImgBB may return the same URL when identical image bytes are uploaded, so replacing with an identical image may not visibly change the URL.
  - Activate/Deactivate and Delete remain disabled placeholders; no image cleanup on crop delete. No automated test files committed; no pixel-diff regression; test uploads created small temporary ImgBB images.
- **Suggested commit message:** `feat(dashboard): add edit crop modal and update API integration`
- **Recommended next phase:** Activate/Deactivate and Delete confirmation dialogs using HeroUI Modal wired to the existing crop APIs (permanent rule #11), then final Harvest Batch schema and APIs.

### Phase FS02.7.2 — Activate and Deactivate Crop (complete)

- **Status:** Complete. Client-only phase (`krishi-haat-client`): enabled the existing Admin Manage Crops Activate/Deactivate button and added one reusable HeroUI v3 confirmation modal (`CropStatusModal` inside `admin-crops.tsx`) for both actions, wired to `PATCH /crops/:id` with `{ isActive: !crop.isActive }` through `apiFetch`. No new files created, no packages installed, no Express server files changed, and Delete remains a disabled placeholder.
- **Files modified:**
  - `src/components/dashboard/admin-crops.tsx` — imported `Modal`, `toast`, `useRef`, `FiLoader`; added `statusCrop` state (`Crop | null`); enabled the table status button (`onClick={() => setStatusCrop(crop)}`), kept dynamic `aria-label` (`Deactivate <name>` when active, `Activate <name>` when inactive) and amber/green styling with hover states; conditionally renders `<CropStatusModal key={statusCrop._id} crop={statusCrop} onClose={() => setStatusCrop(null)} onUpdated={loadCrops} />`. Delete button remains disabled.
  - `AGENTS.md`, `PROJECT_REQUIREMENTS.md` — verified progress recorded.
- **Reusable `CropStatusModal` behavior:**
  - One local component reused for both actions; action derived from `crop.isActive` (`Deactivate` when active, `Activate` when inactive) and update sends `{ isActive: !crop.isActive }`.
  - HeroUI `Modal.Backdrop isOpen` with blur variant, centered `Modal.Container size="md"`, `Modal.Dialog sm:max-w-md`, `Modal.CloseTrigger`, `Modal.Icon` (`FiPower`, amber when deactivating / green when activating), heading `"Deactivate this crop?"` or `"Activate this crop?"`, and explanatory text:
    - Deactivate: `"Inactive crops are hidden from the public crop list and cannot be used for new harvest batches."`
    - Activate: `"Active crops are available in the public crop list and to verified operators when creating harvest batches."`
  - Body shows a compact crop summary card (real crop image thumbnail with `alt={crop.name}`, crop name, category · season) and a confirmation sentence naming the crop: `"Are you sure you want to deactivate <name>? It will be marked as inactive right away."` / activate equivalent.
  - Footer: Cancel (`slot="close"`, secondary) and confirm button (`FiPower` + `"Deactivate Crop"` / `"Activate Crop"`, amber for deactivate / green for activate). Cancel/X/Escape/backdrop-close simply call `onClose()` and send no API request.
  - Loading/duplicate guard: `isSubmitting` state + `submittingRef`; while pending the confirm button shows `FiLoader` + `"Updating..."` with `aria-busy`, Cancel, X, Escape, and backdrop dismissal are disabled/blocked, and repeated clicks are ignored.
  - Success: `toast.success("Crop deactivated successfully.")` or `"Crop activated successfully."`, closes the modal (`onClose()`), then awaits `onUpdated()` (`loadCrops`) to refresh the table.
  - Failure: `toast.danger(message)` with the API/helper error message (fallback `"Could not update the crop status. Please try again."`); modal stays open and the confirm/Cancel buttons are re-enabled so the admin can retry.
- **Testing performed:**
  - Targeted ESLint on `admin-crops.tsx`: passed; `npx tsc --noEmit`: passed; `npm run build`: passed with route list unchanged (`ƒ /dashboard/admin/crops` present).
  - Temporary headless Edge CDP test against the production build (`next start` on port 3100 with `BETTER_AUTH_URL=http://localhost:3000` to match the running backend's issuer/audience, `--disable-web-security` for the port-3100 origin; temporary `b_fs0272_*` admin account with role set in MongoDB after JWT issuance; two seeded crops via backend: one active, one inactive; seed image uploaded through the real ImgBB route): **37/37 checks passed**.
    - Table: both seeded rows loaded; status buttons enabled with correct labels (`Deactivate` on active row, `Activate` on inactive row); no `Activate` on the active row and no `Deactivate` on the inactive row; Delete buttons remained disabled.
    - Deactivate modal: opens without any PATCH; shows heading, consequence text, crop summary image/name/category/season, confirmation sentence, Cancel, and "Deactivate Crop".
    - Cancel: closes modal, sends no API request, leaves crop active in MongoDB, and leaves the table row Active with the Deactivate button.
    - Escape and X close trigger: close modal with no API request.
    - API error (intercepted 500 with message `"Could not update the crop status."`): error toast shown; modal stays open with confirm/Cancel re-enabled; exactly one PATCH to `/crops/<id>` with body exactly `{ "isActive": false }`; crop remained active in MongoDB and table row stayed Active.
    - Successful deactivation (intercepted delayed PATCH to observe loading): loading shows `"Updating..."`, confirm and Cancel disabled, Escape blocked, modal stays open; rapid repeated confirm clicks produced exactly one PATCH; success closes modal and shows toast `"Crop deactivated successfully."`; table re-fetched `GET /crops/all`, row now shows Inactive chip and enabled `Activate` button; exactly one PATCH with exact body `{ "isActive": false }`; MongoDB updated to `isActive: false` with other fields intact.
    - Activate modal: shows heading, benefit text, crop summary, confirmation sentence, Cancel, and "Activate Crop"; no PATCH on open; successful activation closes modal, shows toast `"Crop activated successfully."`, refreshes table to show Active chip and `Deactivate` button, sends one PATCH with exact body `{ "isActive": true }`, and updates MongoDB to `isActive: true` with other fields intact.
    - Reuse/inversion: reopening the same modal component for the same crop after activation shows Deactivate confirmation; Cancel sends no API request.
    - Mobile 390×844: modal fits viewport with no horizontal overflow and visible action/Cancel buttons; Cancel closes with no request.
    - No DELETE requests were sent; Delete remains untouched.
  - Cleanup: temporary `b_fs0272_*` users/sessions/accounts and `FS0272*` crops removed (0 leftovers; database back to 0 crops and 4 pre-existing users); temporary test script removed; test server on 3100 stopped; existing dev server on 3000 and backend on 5000 left untouched.
- **Limitations / not implemented:**
  - Delete remains a disabled placeholder (backend guard exists; no HeroUI delete confirmation or `DELETE /crops/:id` call yet).
  - No image cleanup on deactivate/delete (image URL stays in crop record / ImgBB).
  - Confirm modal state is keyed by `crop._id`; after a status change the table refresh supplies new crop data. If a status change succeeds on the server but the follow-up `GET /crops/all` refresh fails, the existing table error/retry state handles reloading.
  - No automated test files committed; no pixel-diff regression; test upload created a tiny temporary ImgBB image.
- **Suggested commit message:** `feat(dashboard): wire crop activate/deactivate confirmation modal`
- **Recommended next phase:** Delete Crop HeroUI confirmation dialog wired to `DELETE /crops/:id` (permanent rule #11, including the server's in-use 409 error toast), then final Harvest Batch schema and APIs.

### Phase FS02.7.3 — Delete Crop Confirmation (complete)

- **Status:** Complete. Client-only phase (`krishi-haat-client`): enabled the existing Admin Manage Crops Delete button and added a reusable HeroUI v3 delete confirmation modal (`CropDeleteModal` inside `admin-crops.tsx`) wired to `DELETE /crops/:id` via `apiFetch`. No new files created, no packages installed, no Express server files changed, and no image deletion implemented.
- **Files modified:**
  - `src/components/dashboard/admin-crops.tsx` — added `deletingCrop` state; enabled the table Delete icon button (`onClick={() => setDeletingCrop(crop)}`, removed `isDisabled`, added `hover:bg-red-100`, kept `aria-label="Delete <name>"` and red styling); conditionally renders `<CropDeleteModal key={deletingCrop._id} crop={deletingCrop} onClose={() => setDeletingCrop(null)} onDeleted={loadCrops} />`. The new local `CropDeleteModal` reuses the same structure as `CropStatusModal`.
  - `AGENTS.md`, `PROJECT_REQUIREMENTS.md` — verified progress recorded.
- **`CropDeleteModal` behavior:**
  - HeroUI `Modal.Backdrop isOpen` (blur), centered `Modal.Container size="md"`, `Modal.Dialog sm:max-w-md`, `Modal.CloseTrigger`, red `Modal.Icon` with `FiTrash2`, heading `"Delete this crop?"`, and note `"Crops that are used by one or more harvest batches cannot be deleted."`
  - Body shows the crop summary card (real crop image thumbnail, name, category · season) and a red permanent-deletion warning box: `"This action cannot be undone."` plus `"Deleting <name> permanently removes it from the crop list. It will no longer be available to admins or operators."`
  - Footer: Cancel (`slot="close"`, secondary) and red confirm button (`FiTrash2` + `"Delete Crop"`). Cancel/X/Escape/backdrop-close simply call `onClose()` and send no API request.
  - Loading/duplicate guard: `isDeleting` state + `deletingRef`; while pending the confirm button shows `FiLoader` + `"Deleting..."` with `aria-busy`, Cancel, X, Escape, and backdrop dismissal are disabled/blocked, and repeated clicks are ignored.
  - Success: `toast.success("Crop deleted successfully.")`, modal closes (`onClose()`), then awaits `onDeleted()` (`loadCrops`) to refresh the table.
  - Failure: `toast.danger(message)` with the API/server message (fallback `"Could not delete the crop. Please try again."`); modal stays open with buttons re-enabled so the admin can cancel or retry. The server's in-use guard surfaces its HTTP 409 message `"This crop cannot be deleted because one or more batches are using it."`.
- **Testing performed:**
  - Targeted ESLint on `admin-crops.tsx`: passed; `npx tsc --noEmit`: passed; `npm run build`: passed with route list unchanged (`ƒ /dashboard/admin/crops` present).
  - Temporary headless Edge CDP test against the production build (`next start` on port 3100 with `BETTER_AUTH_URL=http://localhost:3000`, `--disable-web-security` for the port-3100 origin; temporary `b_fs0273_*` admin account plus a temporary verified operator account whose roles were set in MongoDB after JWT issuance; four seeded crops via backend `POST /crops` with a real ImgBB seed image; one real batch created for the operator via backend `POST /batches` with `cropName` of the in-use crop): **33/33 checks passed**.
    - Table: all seeded rows loaded; Delete buttons enabled with correct aria-labels.
    - Modal content: heading, permanent-deletion warning, batch-reference note, crop name/summary image, Cancel and "Delete Crop"; opening sent no DELETE.
    - Cancel: closes modal, sends no DELETE request, crop remains in MongoDB and table.
    - Escape and X close trigger: close modal with no DELETE request.
    - Mobile 390×844: delete modal fits viewport with no horizontal overflow and visible Delete/Cancel buttons; Cancel makes no request.
    - Real referenced-crop protection (HTTP 409 from running backend): danger toast shows exact server message `"This crop cannot be deleted because one or more batches are using it."`; modal stays open with Delete/Cancel re-enabled; exactly one DELETE to the crop id; crop remains in MongoDB and table.
    - Intercepted API 500 (delayed): loading shows `"Deleting..."` with Delete/Cancel disabled; Escape blocked; rapid repeated clicks produced exactly one DELETE; error toast `"Could not delete the crop."`; modal stays open with buttons re-enabled; exactly one DELETE to the crop id with no request body; crop unchanged in MongoDB/table.
    - Successful deletion (delayed real DELETE): loading shows `"Deleting..."` with actions disabled; duplicate click sends only one DELETE; modal closes; success toast `"Crop deleted successfully."`; table re-fetched `GET /crops/all` and the deleted row disappeared while other rows remained; exactly one DELETE to `/crops/<id>` with no body; crop removed from MongoDB; non-deleted crops still present.
    - Final Cancel after deletion sent no additional DELETE request.
  - Cleanup: temporary `b_fs0273_*` users/sessions/accounts, `FS0273*` crops, and the temporary batch removed (0 leftovers; database back to 0 crops, 0 batches, 4 pre-existing users); temporary test script removed; test server on 3100 stopped; existing dev server on 3000 and backend on 5000 left untouched.
- **Limitations / not implemented:**
  - No ImgBB image deletion: deleting a crop only removes the MongoDB crop document, not the uploaded image.
  - If deletion succeeds on the server but the follow-up `GET /crops/all` refresh fails, the existing table error/retry state handles reloading.
  - No automated test files committed; no pixel-diff regression; test upload created a tiny temporary ImgBB image.
- **Suggested commit message:** `feat(dashboard): wire crop delete confirmation modal`
- **Recommended next phase:** final Harvest Batch schema and APIs (cropId reference, active-crop rule, validation) or the next admin dashboard feature.

### Phase FS02.9 — Final Admin Crop Management Review (complete)

- **Status:** Review complete. No application code modified, no packages installed, no new files created. Reviewed all crop feature files in `krishi-haat-client` and `krishi-haat-server` against `PROJECT_REQUIREMENTS.md`; reused the existing FS02.1–FS02.7.3 test reports (47/47 + 60/60 + 80/80 + 57/57 + 43/43 + 44/44 + 46/46 + 37/37 + 33/33 checks) without repeating extensive testing. Only shared documentation updated (`AGENTS.md`, `PROJECT_REQUIREMENTS.md`).
- **Verified complete (against assignment requirements):**
  - **Crop model & CRUD APIs:** `src/modules/crops/crop.model.js` (`crops` collection, exact six categories, unique `name` index created safely by `ensureCropIndexes()` before listening), plus route/controller/service for `POST /crops`, `GET /crops` (public active list), `GET /crops/all` (admin all), `PATCH /crops/:id` (validated partial updates + `isActive`), `DELETE /crops/:id` (in-use guard). `cropSchema` is exported but unused elsewhere (minor unnecessary export, harmless).
  - **Admin authorization & public listing:** Express routes use `verifyToken` + `verifyAdmin` (fresh DB user lookup, verified in FS02.2/FS02.3); client page uses `requireRole("admin", "/dashboard/admin/crops")`; public `GET /crops` returns only active crops sorted by name.
  - **HeroUI modals:** Add Crop (separate `add-crop-modal.tsx`), Edit Crop (separate `edit-crop-modal.tsx`), and one reusable `CropStatusModal` + `CropDeleteModal` inside `admin-crops.tsx`. All use HeroUI v3 Modal with blur backdrop, inline validation, loading labels, duplicate-submit refs, blocked dismissal while saving, success/danger toasts, table refresh on success, and values preserved on failure (verified in FS02.6.1–FS02.7.3).
  - **ImgBB upload & API integration:** `src/lib/upload-image.ts` (client validation JPG/PNG/WebP, non-empty, ≤5 MB + upload helper) → admin-authenticated Next route `POST /api/uploads/image` (`IMGBB_API_KEY` server-only, verified absent from `.next/static`), then `POST /crops`; Edit uploads only when a replacement image is selected and omits `image` otherwise.
  - **Used crop deletion protection:** server blocks `DELETE /crops/:id` with `409 "This crop cannot be deleted because one or more batches are using it."` when a batch references the crop by `cropId` (ObjectId or string) or legacy `cropName`; UI shows the exact message as a danger toast and keeps the modal open (verified with a real batch in FS02.7.3).
  - **States & responsiveness:** loading spinner, friendly error Alert + Try Again, empty state, real data table, Active/Inactive chips; internally scrolling table on narrow screens; no horizontal overflow verified at 1280/1024/768/390/320 px and modals verified at desktop/tablet/mobile.
  - **Docs sync:** stale checklist items corrected in `PROJECT_REQUIREMENTS.md` (crop image upload endpoint now exists; workflow step 2 complete; section 14.2 table marked complete).
- **Bugs found:** none blocking. Minor code observations:
  - `cropSchema` exported from `crop.model.js` is not imported anywhere (unnecessary export).
  - `CropStatusModal` and `CropDeleteModal` duplicate some layout/guarding code (~2 local components); acceptable for simplicity, could be shared later if more confirm modals are added.
  - Legacy batch matching for deletion protection/rename sync is exact and case-sensitive; odd-cased/whitespace legacy batch `cropName` values could bypass name-based matching until backfilled.
- **Remaining limitations:** ImgBB images are not deleted when a crop is deleted or replaced (orphans remain; retrying after a failed PATCH re-uploads the replacement); server validates image MIME/size, not magic bytes; Edit/Status/Delete modals were verified at 390 px (Add Crop also at 320 px) — other modals not separately tested at 320 px; no crop seed data yet (global seed phase); no search/pagination on the crops table; no automated test files committed.
- **Pending Batch reference-integrity checks (re-confirmed; still open for the final Batch phase):**
  - Add `cropId` (ObjectId ref `crops`) to `batch.model.js` (delete/rename currently query the raw `cropId` field).
  - On batch creation, load the crop by `cropId`, reject missing/inactive crops, and copy `cropName`/`category` from the stored crop (enforces the active-crop business rule; client values must not be trusted).
  - Always set `cropId` on new batches; backfill/migrate legacy `cropName`-only batches.
  - Decide rename/category sync rules for `cropId`-linked batches (currently only legacy batches without `cropId` follow a rename).
  - Consider indexes on `batches.cropId` and `batches.cropName` (`autoIndex` is off globally).
  - Make crop rename + legacy batch `cropName` sync atomic (currently sequential, no transaction).
- **Suggested commit message:** `docs: record final admin crop management review and pending batch reference checks`
- **Recommended next phase:** final Harvest Batch schema and APIs, resolving the pending reference-integrity checks above.

### Phase FS03.1 — Existing User Management Audit (complete)

- **Status:** Read-only audit complete in `krishi-haat-server` (no application code, packages, files, or database records changed). Only shared documentation updated (`AGENTS.md`, `PROJECT_REQUIREMENTS.md`).
- **Existing pieces that can be reused:**
  - **User model:** `src/modules/users/user.model.js` maps BetterAuth's `user` collection (explicit collection `"user"`, `versionKey: false`, `autoIndex: false`) with `name`, `email`, `image`, `emailVerified`, `role` (`user|operator|admin`, default `user`), `phone`, `district`, `address`, `farmName`, `isVerified` (default `false`), `createdAt`, `updatedAt`. Passwords/sessions live in BetterAuth's `account`/`session` collections, not in `user`.
  - **BetterAuth protection:** `krishi-haat-client/src/lib/auth.ts` create hook only allows roles `user`/`operator` (operators need `farmName`) and forces `isVerified: false`; update hook rejects any client attempt to change `role` or `isVerified`. Admin changes use Mongoose directly (bypasses the hook intentionally).
  - **Auth & admin middleware:** `verifyToken` (EdDSA-only JWKS check + required `sub`/`exp` + fresh MongoDB user load; sets trusted `req.user` with role/isVerified fallback) followed by `verifyAdmin` (`403 "Admin access is required."`). `verifyUser`, `verifyOperator` (role + `isVerified`), and `verifyVerifiedOperatorOrAdmin` also exist. `errorHandler` + `AppError` handle async errors and friendly JSON messages.
  - **Existing admin module:** `src/modules/admin/admin.route.js` mounted at `/admin` (no `/api` prefix), with `GET /admin/operators/pending` (pending operators sorted by `createdAt`, safe `.select("name email phone district farmName createdAt")`, string `_id`) and `PATCH /admin/operators/:id/verify` (validates ObjectId `400`, requires existing `role: "operator"` `404`, sets `isVerified: true` + `updatedAt`, returns updated user). Client `pending-operators.tsx` consumes both and currently sits on `/dashboard/admin`.
- **Missing Admin User Management requirements (section 14.3):**
  - `GET /admin/users` (or `/api/admin/users`) to list **all** users with safe fields (photo/image, name, email, role, district, joined date/createdAt, verification status, plus optional phone/farmName for operators).
  - Role filtering (`?role=user|operator|admin`) with validation (`400` on invalid role).
  - Unverify operator API — no endpoint exists; existing verify only sets `true` and only matches operators.
  - Response hardening on verify route: it currently returns the full user document; new endpoints should return a safe `.select(...)` projection and string `_id`.
  - Assignment route naming uses `/api/admin/users` and `/api/admin/users/:id/verify`; existing routes lack `/api` and use `/admin/operators/...` (known project deviation).
  - UI `/dashboard/admin/users` (table, role filter, verify/unverify) and moving verification off `/dashboard/admin` are future frontend phases, not part of this server audit.
- **Recommended simplest implementation plan (next server phase, no duplication):**
  1. Add `getAllUsers(role)` in `admin.service.js`: validate optional role against `["user", "operator", "admin"]`; query `User.find(role ? { role } : {})`; `.select("name email image role phone district farmName isVerified createdAt").sort({ createdAt: -1 }).lean()`; map `_id` to string. Never query `account`/`session` collections and never return password/session data.
  2. Generalize the operator verification service into one helper (e.g. `setOperatorVerifiedById(id, isVerified)`) used by both verify and unverify; keep `verifyOperatorById` behavior and the existing `/admin/operators/:id/verify` route working for the current client until the UI moves.
  3. Add routes in `admin.route.js` (all `verifyToken` + `verifyAdmin`): `GET /admin/users` (optional `?role=`), `PATCH /admin/users/:id/verify`, `PATCH /admin/users/:id/unverify` (or one toggle endpoint). Only change `isVerified` on `role: "operator"` accounts; reject invalid ids (`400`) and missing/non-operator users (`404`); validate boolean input if a toggle body is used; always return safe fields.
  4. Later frontend phase: build `/dashboard/admin/users` (HeroUI Table + role filter + confirmation modals for verify/unverify), reuse `apiFetch`, and move/retire the old pending-operators card from `/dashboard/admin`.
- **Sensitive-data / security notes:** `user` documents contain no password hash (stored in `account`); still use explicit safe projections on every list/verify response. Role/verification must only change through admin-guarded endpoints using fresh DB `req.user` (never trust body role/isVerified). Admin verify/unverify cannot touch `role` itself. Legacy user docs missing `role` are treated as `user` by middleware but would not match exact `role` filters until normalized.
- **Suggested commit message:** `docs: record existing user management backend audit`
- **Recommended next phase:** implement the Admin User Management APIs (`GET /admin/users`, verify/unverify) in the server `admin` module, then build `/dashboard/admin/users`.

### Phase FS03.2 — Admin User Listing API (complete)

- **Status:** Complete. Server-only phase in `krishi-haat-server`: added `GET /admin/users` by reusing the existing admin route/controller/service and `User` model. No verify/unverify changes, packages, new files, frontend code, migrations, or existing record changes. Temporary test data was removed afterward.
- **Files modified (server repo `../krishi-haat-server/`):**
  - `src/modules/admin/admin.service.js` — added `USER_ROLES`, `toSafeUser(user)`, and `getAllUsers(role)`.
  - `src/modules/admin/admin.controller.js` — added `listUsers(req, res)`.
  - `src/modules/admin/admin.route.js` — added `router.get("/users", verifyToken, verifyAdmin, listUsers)`.
  - Client `AGENTS.md` and `PROJECT_REQUIREMENTS.md` — verified progress recorded.
- **Endpoint (`GET /admin/users`, no `/api` prefix):**
  - Protected by `verifyToken` + `verifyAdmin`: no/malformed token → `401`, buyer or operator (verified or not) → `403 "Admin access is required."`.
  - Returns a raw JSON array of all users sorted by newest `createdAt` (`sort({ createdAt: -1 })`), with string `_id`.
  - Optional `?role=user|operator|admin`; missing or empty `?role=` means all users; any other value (unknown role, wrong case, spaces, repeated query param) → `400 "Role filter must be one of: user, operator, admin."`.
  - Legacy normalization: missing/null/empty `role` is treated as `"user"` both in the `?role=user` filter (`$or: [{ role: "user" }, { role: { $exists: false } }, { role: null }, { role: "" }]`) and in the response; missing `isVerified` becomes `false`. Legacy docs therefore appear under the `user` filter, never operator/admin.
  - Explicit safe projection `.select("name email image role phone district farmName isVerified createdAt").lean()` plus `toSafeUser` returns exactly: `_id`, `name`, `email`, `image`, `role`, `district`, `phone`, `farmName`, `isVerified`, `createdAt` (missing values become `null`). `address`, `emailVerified`, `updatedAt`, passwords, and `__v` are never returned.
  - Empty result returns `[]`; disconnected DB → `503 "Database is not connected yet."`; unexpected DB failure logs only `error.name` and returns `500 "Could not load users."`.
  - Existing `GET /admin/operators/pending` and `PATCH /admin/operators/:id/verify` are unchanged.
- **Testing performed (temporary `.tmp-fs032-test.mjs` in server dir, removed afterward; temporary `b_fs032_*` BetterAuth accounts and legacy docs deleted; isolated test server on port 5095 stopped): 58/58 checks passed.**
  - `node --check` passed for all three modified server files.
  - Real BetterAuth signup/sign-in/JWT via the running dev server on port 3000; accounts received JWTs while still `role: "user"` / operator, then roles were changed directly in MongoDB (stale claims), proving fresh DB role lookup.
  - Authorization: `/health` 200; no token 401 `"Please log in to continue."`; malformed token 401; buyer, unverified operator, and verified operator 403 `"Admin access is required."`; admin 200 array.
  - Listing: all temp accounts + legacy docs present; newest-first `createdAt` order verified; every item has exactly the 10 safe fields, 24-hex string `_id`, and no forbidden fields; values verified for image, district, phone, farmName, role, isVerified; admin `address` never exposed.
  - Legacy docs (inserted directly via `User.collection`): missing role + missing `isVerified` → `role: "user"`, `isVerified: false`, missing strings `null`; `role: null` → user/false; operator with missing `isVerified` → `role: "operator"`, `isVerified: false` under `?role=operator`.
  - Role filters: `user` includes explicit user + legacy missing/null role docs and excludes operators/admins; `operator` includes verified, unverified, and legacy operators; `admin` includes only admins; all three lists exactly partition the unfiltered list (sum of counts equals total); each filtered list sorted newest-first; empty `?role=` behaves like no filter.
  - Invalid filters: `?role=superadmin`, `?role=USER`, `?role=123`, `?role=user&role=admin`, and `?role=%20user` all → 400 with the exact message; subsequent list unchanged.
  - Existing APIs regression: pending list requires admin (401/403), includes unverified + legacy operator, excludes verified operators and non-operators, unchanged field shape; verify invalid id 400 `"Invalid operator id."`; verify non-operator 404 `"Operator not found."`; verify operator 200 `"Operator verified successfully."` with `operator.isVerified: true`; verified operator disappears from pending and appears as `isVerified: true` in `GET /admin/users?role=operator`; public `GET /crops` still 200 array.
  - Service-level checks: `getAllUsers` returns `[]` when the query returns no users (test stub); after `mongoose.disconnect()` rejects with 503 `"Database is not connected yet."`.
  - Cleanup verified: temp users/sessions/accounts and legacy docs removed (7 users removed: 4 BetterAuth + 3 legacy); DB back to the original 4 pre-existing users with unchanged role/verification distribution; no crops or batches created; temp test script removed; test server stopped; dev server on 3000 and backend on 5000 left untouched.
- **Limitations / not implemented:**
  - Operator verify/unverify endpoints (`PATCH /admin/users/:id/verify` / unverify) and safe projection on the existing verify response are intentionally left for the next phase.
  - No pagination or search on `GET /admin/users`; it returns every matching user.
  - Legacy docs with an invalid non-empty role string (not one of the three roles) would be returned as-is in the all-users list and missing from the three role filters until data is normalized; no migration was performed.
  - No automated test files committed; verification used a temporary test script removed afterward.
- **Suggested commit message:** `feat(server): add admin user listing API with role filter`
- **Recommended next phase:** Admin operator verify/unverify APIs with safe responses, then build `/dashboard/admin/users`.

### Phase FS03.3 — Operator Verify and Unverify APIs (complete)

- **Status:** Complete. Server-only phase in `krishi-haat-server`: refactored operator verification into one shared helper and added admin user verify/unverify endpoints. No packages, new files, frontend code, migrations, or existing record changes. Temporary test data was removed afterward.
- **Files modified (server repo `../krishi-haat-server/`):**
  - `src/modules/admin/admin.service.js` — added private `updateOperatorVerification(id, isVerified, action)`; existing `verifyOperatorById(id)` now wraps it (same full-document response); added exported `setUserVerificationById(id, isVerified)` returning `toSafeUser(...)`.
  - `src/modules/admin/admin.controller.js` — added `verifyUser` and `unverifyUser`; existing `verifyOperator` preserved.
  - `src/modules/admin/admin.route.js` — added `PATCH /users/:id/verify` and `PATCH /users/:id/unverify` with `verifyToken` + `verifyAdmin`; existing routes preserved.
  - Client `AGENTS.md` and `PROJECT_REQUIREMENTS.md` — verified progress recorded.
- **Endpoints (no `/api` prefix):**
  - `PATCH /admin/users/:id/verify` → `200 { message: "Operator verified successfully.", operator: <safe user> }`.
  - `PATCH /admin/users/:id/unverify` → `200 { message: "Operator unverified successfully.", operator: <safe user> }`.
  - Shared rules: protected by `verifyToken` + `verifyAdmin`; only `role: "operator"` accounts can change (`findOneAndUpdate({ _id: id, role: "operator" }, { $set: { isVerified } }, { new: true })`); invalid ObjectId → `400 "Invalid operator id."`; missing or non-operator account → `404 "Operator not found."`; only `isVerified` is written (no `updatedAt` or other field changes); repeated verify/unverify requests are idempotent (`200` with the same value); responses reuse the safe 10-field `toSafeUser` shape (`_id`, `name`, `email`, `image`, `role`, `district`, `phone`, `farmName`, `isVerified`, `createdAt`; no `address`, `emailVerified`, `updatedAt`, passwords, or `__v`).
  - Existing `PATCH /admin/operators/:id/verify` preserved for frontend compatibility: same `{ message: "Operator verified successfully.", operator }` response with the full operator document (same keys as before, string `_id`, no `__v`), now using the shared helper (updates only `isVerified`). `GET /admin/operators/pending` unchanged.
- **Testing performed (temporary `.tmp-fs033-test.mjs` in server dir, removed afterward; temporary `b_fs033_*` BetterAuth accounts, legacy docs, and 2 batches deleted; isolated test server on port 5096 stopped): 55/55 checks passed.**
  - `node --check` passed for all three modified server files.
  - Real BetterAuth signup/sign-in/JWT via the running dev server on port 3000; operator and admin tokens were issued while accounts still had stale role claims, then DB roles were changed — proving fresh DB authorization/role checks.
  - Authorization on both new endpoints: no token 401 `"Please log in to continue."`, malformed token 401, buyer/unverified operator/verified operator 403 `"Admin access is required."`; unauthorized attempts changed nothing.
  - Invalid IDs on both endpoints → 400 `"Invalid operator id."`.
  - Non-operator protection: buyer account, admin account, legacy missing-role user, and random valid ObjectId → 404 `"Operator not found."` on both endpoints; those raw documents stayed unchanged; admin self-target left `role: "admin"` and `isVerified: false`.
  - Verify/unverify: responses 200 with exact messages, only `message` + `operator`, safe 10-key `operator` (no forbidden fields); raw DB before/after comparison proved only `isVerified` changed (including `updatedAt` unchanged); repeated verify and repeated unverify each returned 200 idempotently with no other document changes; `GET /admin/users?role=operator` and pending list reflected every change; legacy operator doc missing `isVerified` verified via the old endpoint adding only `isVerified` (no `updatedAt` added).
  - Immediate access changes with existing JWT: same operator JWT before verification → `POST /batches` 403 exact pending message; after new verify → 201 batch created; after new unverify → 403 exact pending message again; operator2's existing JWT after new unverify → 403, then after old verify endpoint → 201 — all without refreshing tokens.
  - Existing API compatibility: `PATCH /admin/operators/:id/verify` returns `{ message, operator }` with the same full-document key set as the raw DB doc plus string `_id` (no `__v`), `isVerified: true`; repeated call idempotent; invalid id 400, non-operator 404, no token 401, buyer 403; pending list 401/403 preserved.
  - Service-level: `verifyOperatorById` and `setUserVerificationById` reject with 503 `"Database is not connected yet."` after DB disconnect.
  - Cleanup verified: temp users, sessions, accounts, legacy docs, and 2 batches removed; DB restored to the original 4 users with unchanged role/verification distribution, 0 batches, 0 crops; temp script removed; test server stopped; dev server 3000 and backend 5000 untouched.
- **Limitations / not implemented:**
  - Existing `PATCH /admin/operators/:id/verify` still returns the full operator document (not the safe projection) to preserve frontend compatibility; the new `/admin/users` endpoints return safe fields only. Update/retire the old route when the frontend moves to the new endpoints.
  - Only operator accounts can be verified/unverified; buyer/admin verification fields are never changed (404 for those targets).
  - Unverifying an operator does not affect batches already created; only future batch creation is blocked by `verifyOperator`.
  - No `/dashboard/admin/users` UI yet (table, role filter, verify/unverify confirmation modals remain for the next frontend phase); no pagination on the user list; no audit history of verification changes.
  - No automated test files committed; verification used a temporary test script removed afterward.
- **Suggested commit message:** `feat(server): add admin operator verify and unverify APIs`
- **Recommended next phase:** build `/dashboard/admin/users` UI with role filter and verify/unverify HeroUI confirmation modals, and move operator verification off `/dashboard/admin`.

### Phase FS03.4 — Manage Users Page UI (complete)

- **Status:** Complete. Frontend-only phase in `krishi-haat-client`: added the admin-only `/dashboard/admin/users` page with a read-only HeroUI Table backed by the existing protected `GET /admin/users` endpoint, loading/error/empty states, and enabled the "Manage Users" admin sidebar link. No role filter UI, verification modals, mutation calls, packages, backend changes, or database changes. Verify/Unverify buttons are disabled placeholders; the existing admin overview operator-verification card is unchanged.
- **Files created:**
  - `src/app/(dashboard)/dashboard/admin/users/page.tsx` — Server Component with `export const instant = false`, metadata title `Manage Users | KrishiHaat` and description, `await requireRole("admin", "/dashboard/admin/users")`, renders `<AdminUsers />`.
  - `src/components/dashboard/admin-users.tsx` — `"use client"` component with the header, states, users table, and real data loading.
- **Files modified:**
  - `src/components/dashboard/DashboardSidebar.tsx` — admin "Manage Users" item now has `href: "/dashboard/admin/users"`, so it renders as an enabled link and uses the existing exact-match active logic (`pathname === href`). Other unimplemented admin items remain disabled placeholders.
  - `AGENTS.md`, `PROJECT_REQUIREMENTS.md` — verified progress recorded.
- **Page header:** dark green `rounded-[24px] bg-[#14532d]` card matching Manage Crops, lime "Admin · User management" pill with `FiUsers`, heading "Manage Users", and description "Review registered buyers, operators, and admins. Verified operators can create harvest batches for buyers to pre-order."
- **Data loading:** `apiFetch<ManagedUser[]>("/admin/users")` (Bearer token + refresh-on-401 handled by `apiFetch`). Initial load uses `useEffect` with a `cancelled` flag; `loadUsers()` resets loading/error for Try Again and Refresh list. Type fields: `_id`, `name`, `email`, `image`, `role`, `district`, `phone`, `farmName`, `isVerified`, `createdAt`.
- **States:**
  - **Loading:** white rounded card with HeroUI `Spinner` (`size="lg" color="current"`) and "Loading users..." in `role="status" aria-live="polite"`.
  - **Error:** HeroUI `Alert status="danger"` titled "Could not load users" with the API/network message and an enabled "Try Again" outline button (`FiRefreshCw`) calling `loadUsers()`.
  - **Empty:** dashed green card with `FiUsers` icon, heading "No users yet", text "No user accounts were found. Once people register, they will appear in this table.", and enabled "Refresh list" outline button.
- **Users table:** HeroUI `Table variant="secondary"` in a white rounded card; `Table.ScrollContainer` wraps `Table.Content aria-label="Users list" className="min-w-[880px]"` (cells/headers use `px-2` for compact desktop fit). Columns: **User** (row header), **Role**, **District**, **Joined**, **Farm & Phone**, **Verification**, **Actions**. Rows show:
  - User: HeroUI `Avatar` with `Avatar.Image` when `image` is set and initials (`Avatar.Fallback`) or `FiUser` icon fallback (broken image falls back to initials/icon); bold name and muted email with mail icon. Long emails wrap via `break-all`.
  - Role: soft HeroUI `Chip` — `Admin` accent, `Operator` warning, `User`/legacy/missing default. Unknown non-empty role strings display as-is.
  - District: value or muted "Not provided".
  - Joined: formatted `en-US` date (`Dec 21, 2026`) or "Not available" for missing/invalid dates.
  - Farm & Phone: for operators only, farm name (home icon) and phone (phone icon) with "Farm not provided"/"Phone not provided" fallbacks; non-operators show muted "—".
  - Verification: operators show `Verified` (success) or `Unverified` (warning) soft Chip; non-operators show "Not applicable".
  - Actions: operators show one disabled contextual HeroUI `Button` (`Verify` green styling with `FiUserCheck` when unverified, `Unverify` amber styling with `FiUserX` when verified) with `aria-label="Verify <name>"` / `"Unverify <name>"`; non-operators show muted "—". Buttons have no click handler and make no API call.
  - Missing name falls back to "Unnamed user"; missing email to "No email provided".
- **Sidebar/navigation:** "Manage Users" is enabled and active (`aria-current="page"`, `data-active`) only on `/dashboard/admin/users`; "Overview" is inactive there and "Manage Users" stays an enabled link on `/dashboard/admin`. Desktop expanded/collapsed rail and mobile drawer all show the link; selecting it in the mobile drawer closes the Sheet. User/operator sidebars do not contain the link; wrong-role access redirects via `requireRole`.
- **Responsive:** verified at 1280, 1024, 768, 390, and 320 px with no page horizontal overflow. At 1280 px the table fits its card without internal scrolling (client 943 px = scroll 943 px, columns User 218 / Role 103 / District 114 / Joined 120 / Farm & Phone 144 / Verification 112 / Actions 132); below 1280 px the table scrolls horizontally inside its card. On mobile the desktop sidebar is hidden and the top-bar trigger opens the drawer with the enabled Manage Users link.
- **Testing performed:**
  - Targeted ESLint on `admin-users.tsx` and `page.tsx`: passed; full-project `npx eslint`: 0 errors and 1 pre-existing warning in `src/components/home/hero.tsx`; `npx tsc --noEmit`: passed; `npm run build`: passed with route list adding `ƒ /dashboard/admin/users` and all previous routes intact.
  - Temporary headless Edge CDP test against the production build (`next start` on port 3100 with `BETTER_AUTH_URL=http://localhost:3000`; `--disable-web-security` for the port-3100 origin; temporary `b_fs034_*` accounts whose roles were changed in MongoDB after JWT issuance so tokens carried stale `user` claims; a legacy user doc missing name/role/createdAt/image; temp data cleaned up): **51/51 checks passed**.
    - Authorization/redirects: logged-out `/dashboard/admin/users` → `/login?redirect=/dashboard/admin/users`; buyer → `/dashboard/user` with no Manage Users/Manage Crops link; operator → `/dashboard/operator` with no Manage Users link; admin stays on the page.
    - Loading: delayed real request shows spinner + "Loading users...", no table, and captures `GET http://localhost:5000/admin/users` with `Authorization: Bearer <token>`.
    - Error/retry: intercepted 500 shows danger Alert "Could not load users" + server message "Temporary test failure.", enabled "Try Again", no table; clicking Try Again refetches and recovers the real table.
    - Empty/refresh: intercepted `[]` shows "No users yet" + "No user accounts were found.", enabled "Refresh list", no table; clicking refreshes and recovers the table.
    - Page/sidebar: title `Manage Users | KrishiHaat`; header pill/heading/description; 7 columns in exact order + `aria-label="Users list"`; Manage Users link href/active state; Overview inactive; All Batches/Transactions/My Profile disabled; zero role filters/dropdowns and zero dialogs.
    - Rows (9 total: 4 pre-existing + 5 temp): admin with `/hero-image.png` image, Admin accent chip, district, formatted joined date, "Not applicable", no action button; buyer with initials "FB" fallback, User chip; verified operator shows farm, phone, success Verified chip, warning Operator chip, disabled `Unverify` button with `aria-label="Unverify FS034 Verified Operator"`; unverified operator with broken image URL falls back to initials "FS" and shows District/Farm/Phone fallbacks, warning Unverified chip, disabled `Verify` button; legacy doc missing name/role/photo/date shows "Unnamed user", email, User chip, "Not provided", "Not available", "—", "Not applicable", and `FiUser` icon fallback.
    - Actions: Verify/Unverify buttons appear only on operator rows, all native disabled; clicking the disabled Verify button sends no request and opens no dialog; no non-GET request was made from the page.
    - Navigation/regression: Overview link returns to `/dashboard/admin`, pending operators render, and the existing overview Verify button still verifies the temporary unverified operator (`PATCH /admin/operators/<id>/verify`, success toast, pending card removed); returning to Manage Users reloads and shows the operator as `Verified` with disabled `Unverify`. Collapsing the sidebar keeps the Manage Users link active and usable with no overflow.
    - Responsive: no page horizontal overflow at 1280/1024/768/390/320; 1280 table fits without internal scroll; 1024/768/390/320 table scrolls internally (verified `scrollLeft` changes).
    - Mobile 390: desktop sidebar hidden, trigger visible, drawer lists Manage Users (active, enabled) and Overview; navigating via Overview closes the drawer with no overflow; reopening and selecting active Manage Users closes the drawer.
    - No unexpected browser console/runtime errors (only the intentional missing avatar test request).
  - Cleanup verified: all temporary users, sessions, accounts, and legacy doc deleted (0 leftovers; DB back to 4 pre-existing users, 2 sessions, 6 accounts, 0 batches, 0 crops); temp test script and output files removed; test server on port 3100 stopped; existing dev server on port 3000 and backend on port 5000 untouched.
- **Limitations / intentionally not implemented:**
  - Role filter is not in the UI yet (`GET /admin/users?role=` already supports it).
  - Verify/Unverify buttons are disabled placeholders; no HeroUI confirmation modal, API mutation, toast, or refresh flow is wired yet. The existing admin overview pending-operator Verify flow remains the only working verification UI.
  - Moving/retiring operator verification from `/dashboard/admin` is still pending (recorded deviation).
  - No search, sort, or pagination on the users table; long lists render all rows.
  - At widths below 1280 px the 7-column table requires horizontal scrolling inside its card.
  - No automated test files committed; verification used a temporary script removed afterward. No pixel-diff regression.
- **Suggested commit message:** `feat(dashboard): add admin manage users page with real user table`
- **Recommended next phase:** wire Verify/Unverify through HeroUI confirmation modals with toasts + table refresh, add role filter UI, then move verification off the admin overview and continue with the final Harvest Batch schema/APIs.

### Phase FS03.5 — Role Filter Integration (complete)

- **Status:** Complete. Frontend-only phase in `krishi-haat-client`: added a HeroUI Select role filter to the existing Manage Users page. Only `src/components/dashboard/admin-users.tsx` was modified in code (plus `AGENTS.md` and `PROJECT_REQUIREMENTS.md`). No new files, packages, API changes, or backend changes. Loading, error + Try Again, and empty + Refresh list states are reused; Verify/Unverify buttons remain disabled placeholders.
- **Files modified:**
  - `src/components/dashboard/admin-users.tsx` — added HeroUI `Select` + `ListBox` import, `RoleFilter` type (`"all" | "user" | "operator" | "admin"`), `ROLE_FILTER_OPTIONS` (`All Roles`, `User`, `Operator`, `Admin`), `roleFilter` state defaulting to `"all"`, and `getUsersEndpoint(role)` (`/admin/users` for All Roles, `/admin/users?role=<role>` otherwise). Initial load `useEffect` now depends on `roleFilter` and loads `getUsersEndpoint(roleFilter)` with a `cancelled` cleanup flag so stale responses are ignored; `loadUsers()` (used by Try Again and Refresh list) fetches the currently selected role. Added a white rounded filter card below the header with "Filter by role" heading and helper text "Show buyers, operators, or admins.", and a full-width-on-mobile / `sm:w-56` HeroUI Select (`name="role"`, `aria-label="Filter users by role"`, `fullWidth`) with `Select.Trigger` / `Select.Value` / `Select.Indicator`, `Select.Popover`, `ListBox` items with `All Roles`, `User`, `Operator`, `Admin` and `ListBox.ItemIndicator`.
  - `AGENTS.md`, `PROJECT_REQUIREMENTS.md` — verified progress recorded.
- **Behavior:**
  - Default selection is `All Roles`; initial request is `GET /admin/users` with no query parameters.
  - Selecting `User`, `Operator`, or `Admin` requests `GET /admin/users?role=user`, `?role=operator`, or `?role=admin` respectively and shows only matching rows.
  - Selecting `All Roles` again requests `GET /admin/users` with no query string.
  - The filter card stays visible above the loading/error/empty/table states; changing filter shows the existing loading spinner, and filtered failures/empty results show the existing error Alert + Try Again / empty state + Refresh list.
  - The selected filter remains selected during error and empty states; Try Again and Refresh list refetch the currently selected role (not always all users).
- **Testing performed:**
  - `npx eslint "src/components/dashboard/admin-users.tsx"`: passed; full-project `npx eslint`: 0 errors, 1 pre-existing warning in `src/components/home/hero.tsx`; `npx tsc --noEmit`: passed; `npm run build`: passed with route list unchanged (`ƒ /dashboard/admin/users` present).
  - Temporary headless Edge CDP test against the production build (`next start` on port 3100 with `BETTER_AUTH_URL=http://localhost:3000`; `--disable-web-security` for the port-3100 origin; temporary `b_fs035_*` admin account whose role was set in MongoDB after JWT issuance; baseline 4 users + temp admin; CDP Fetch interception for error/empty states; temporary script and data removed afterward): **16/16 checks passed**.
    - Initial load defaulted to All Roles, requested `GET http://localhost:5000/admin/users` with no `?`, and rendered all 5 users.
    - Filter card heading/helper text and visible Select trigger with "All Roles" present; no page overflow at 1280.
    - Options listed in order: `All Roles`, `User`, `Operator`, `Admin`.
    - Selecting `User` requested `/admin/users?role=user` and showed 2 only-User rows; `Operator` requested `/admin/users?role=operator` and showed 1 Operator row; `Admin` requested `/admin/users?role=admin` and showed 2 Admin rows; `All Roles` requested `/admin/users` with no query and restored all 5 rows.
    - Intercepted 500 on selecting Operator showed the danger error Alert "Could not load users" + "Temporary test failure.", kept the Operator filter selected, showed no table, and showed enabled Try Again; clicking Try Again refetched `/admin/users?role=operator` and recovered the Operator row.
    - Intercepted `[]` on selecting User showed the empty state "No users yet" + "No user accounts were found." with User filter still selected, no table, and enabled Refresh list; clicking Refresh list refetched `/admin/users?role=user` and recovered the User rows.
    - 390px: filter trigger visible inside the viewport and no horizontal page overflow.
    - No unexpected browser console errors/runtime exceptions (only the intentional intercepted 500 message).
  - Cleanup verified: temporary admin user, sessions, and accounts removed (0 leftovers; DB back to 4 pre-existing users, 2 sessions, 6 accounts, 0 batches, 0 crops); temp script/output files removed; test server on port 3100 stopped; existing dev server on port 3000 and backend on port 5000 untouched.
- **Limitations / not implemented:**
  - Filter state is component state only (not stored in the URL), so reloading `/dashboard/admin/users` returns to All Roles.
  - Filtered empty state reuses the existing `No users yet` / `No user accounts were found...` wording without role-specific copy.
  - Verify/Unverify modal actions remain disabled placeholders; no verification mutation was added.
  - No automated test files committed; verification used a temporary script removed afterward. No visual pixel-diff regression.
- **Suggested commit message:** `feat(dashboard): add role filter to admin manage users page`
- **Recommended next phase:** wire Verify/Unverify through HeroUI confirmation modals with toasts + table refresh, then move verification off the admin overview and continue with the final Harvest Batch schema/APIs.

### Phase FS03.6 — Verify/Unverify Operator (complete)

- **Status:** Complete. Frontend-only phase in `krishi-haat-client`: enabled the existing Verify/Unverify buttons on the Manage Users page and wired them through one reusable HeroUI confirmation modal. Only `src/components/dashboard/admin-users.tsx` was modified in code (plus `AGENTS.md` and `PROJECT_REQUIREMENTS.md`). No new files, packages, API changes, or backend changes. The existing admin overview verification UI (`pending-operators.tsx`) is unchanged.
- **Files modified:**
  - `src/components/dashboard/admin-users.tsx` — imported `useRef`, `Modal`, `toast`, `FiLoader`; added `statusUser` state (`ManagedUser | null`); removed `isDisabled` from the row action button and added `onClick={() => setStatusUser(user)}` plus hover styling (kept dynamic `aria-label="Verify <name>"` / `"Unverify <name>"` and green/amber styling); conditionally renders `<UserVerificationModal key={statusUser._id} user={statusUser} onClose={() => setStatusUser(null)} onUpdated={loadUsers} />`. Added the local `UserVerificationModal` component at the end of the file.
  - `AGENTS.md`, `PROJECT_REQUIREMENTS.md` — verified progress recorded.
- **`UserVerificationModal` behavior (reuses the `CropStatusModal` pattern from `admin-crops.tsx`):**
  - One reusable modal for both actions; the action is derived from `user.isVerified` (`Unverify` when verified, `Verify` when unverified) and the request path is `/admin/users/<id>/unverify` or `/admin/users/<id>/verify`.
  - HeroUI `Modal` → `Modal.Backdrop isOpen` (blur variant, `isDismissable`/`isKeyboardDismissDisabled` tied to the pending state) → `Modal.Container size="md"` → `Modal.Dialog sm:max-w-md` with `Modal.CloseTrigger isDisabled` while pending.
  - Header: `Modal.Icon` (amber `FiUserX` for unverify, green `FiUserCheck` for verify), heading `"Unverify this operator?"` / `"Verify this operator?"`, and explanatory text ("Unverified operators cannot create new harvest batches until an admin verifies them again." / "Verified operators can create harvest batches for buyers to pre-order.").
  - Body: compact operator card with HeroUI `Avatar` (image or initials / `FiUser` fallback), real name (fallback `Unnamed user`) and email (fallback `No email provided`), then a confirmation sentence naming the operator — verify: "They will be able to create harvest batches right away."; unverify: "They will no longer be able to create new harvest batches."
  - Footer: Cancel (`slot="close"`, secondary) and confirm button (`FiUserCheck`/`FiUserX` + `"Verify Operator"` / `"Unverify Operator"`, green for verify, amber for unverify).
  - Pending state: `submittingRef` guard plus `isSubmitting`; confirm shows `FiLoader` + `"Updating..."` with `aria-busy`, Cancel/confirm/X disabled, Escape and backdrop dismissal blocked, repeated clicks ignored. Cancel/X/Escape/backdrop send no request.
  - Success: `toast.success("Operator verified successfully.")` or `"Operator unverified successfully."`, closes the modal (`onClose()`), then awaits `onUpdated()` (`loadUsers`), which refetches the **currently selected role filter** so the table stays on the chosen filter.
  - Failure: `toast.danger(message)` with the server/helper message (fallback "Could not update the operator verification. Please try again."); the modal stays open with buttons re-enabled so the admin can retry or cancel.
- **Testing performed:**
  - Targeted ESLint on `admin-users.tsx`: passed; `npx tsc --noEmit`: passed; `npm run build`: passed with route list unchanged (`ƒ /dashboard/admin/users` present).
  - Temporary headless Edge CDP test against the production build (`next start` on port 3100 with `BETTER_AUTH_URL=http://localhost:3000`; `--disable-web-security` for the port-3100 origin; temporary `b_fs036_*` admin + unverified operator accounts whose roles were set in MongoDB after JWT issuance, so tokens carried stale claims; CDP Fetch interception for the failure case; temporary script and data removed afterward): **16/16 checks passed**.
    - Unverified operator row (Operator filter) shows the `Unverified` chip and an enabled `Verify` button.
    - Verify modal shows the operator name, action-specific heading and confirmation text, Cancel, and `Verify Operator`; opening it sends no PATCH.
    - Cancel closes the modal, sends no request, and the operator stays unverified in MongoDB.
    - Intercepted 500 failure: while pending the button shows `Updating...`, Cancel is disabled, and a rapid duplicate click sends no second request; then the danger toast shows the server message, the modal stays open with buttons re-enabled, the operator stays unverified, and exactly one PATCH went to `/admin/users/<id>/verify`.
    - Retrying in the same modal succeeds: success toast `Operator verified successfully.`, modal closes, table refetches `/admin/users?role=operator`, row shows `Verified` + `Unverify`, MongoDB `isVerified: true`, exactly one PATCH.
    - Unverify modal shows its own heading/message and `Unverify Operator`; confirming shows `Operator unverified successfully.`, closes the modal, refreshes the Operator-filtered table (`Unverified` + `Verify`), persists `isVerified: false`, exactly one PATCH to `/admin/users/<id>/unverify`.
    - 390×844: confirmation modal fits the viewport with visible actions and no horizontal page overflow.
    - No unexpected browser console errors/runtime exceptions; no batches created and other counts unchanged apart from the temporary users.
  - Cleanup verified: temporary users, sessions, and accounts removed (0 leftovers; DB back to 4 pre-existing users, 2 sessions, 6 accounts, 0 batches, 0 crops); temp script/output files removed; test server on port 3100 stopped; existing dev server on port 3000 and backend on port 5000 untouched.
- **Limitations / not implemented:**
  - Verification changes are applied immediately with no audit history; unverifying does not affect batches already created, only future batch creation.
  - The existing admin overview pending-operator verification card and `PATCH /admin/operators/:id/verify` route were intentionally left unchanged; moving verification fully off `/dashboard/admin` is still pending.
  - No `/dashboard/admin/users` pagination or search; the selected role filter is still component state only (reload resets to All Roles).
  - No automated test files committed; verification used a temporary script removed afterward. No visual pixel-diff regression.
- **Suggested commit message:** `feat(dashboard): wire operator verify/unverify confirmation modal`
- **Recommended next phase:** move verification off the admin overview (retire the pending-operators card / old verify route), then final Harvest Batch schema and APIs.

### Phase FS03.7 — Admin User Management Cleanup and Final Review (complete)

- **Status:** Complete. Cleanup + review phase across `krishi-haat-client` and `krishi-haat-server`. Removed the legacy pending-operator verification UI from `/dashboard/admin`, deleted its unused component, and removed the legacy `/admin/operators/pending` and `/admin/operators/:id/verify` endpoints (and their controller/service code) after confirming no consumers remained. New `/dashboard/admin/users` page and `/admin/users` APIs unchanged. No packages, new files, refactors, or new features.
- **Consumers check:** repo-wide search found `PendingOperators` only in `src/app/(dashboard)/dashboard/admin/page.tsx` and `src/components/dashboard/pending-operators.tsx`; the component was the only caller of `GET /admin/operators/pending` and `PATCH /admin/operators/:id/verify`. Server-side grep confirmed `getPendingOperators` / `verifyOperatorById` were only used by those legacy routes (the `verifyOperator` middleware used by batch creation is separate and untouched).
- **Client files changed:**
  - `src/components/dashboard/pending-operators.tsx` — deleted.
  - `src/app/(dashboard)/dashboard/admin/page.tsx` — removed the `PendingOperators` import/card and old "Operators waiting for verification" copy; kept `export const instant = false` and `requireRole("admin", "/dashboard/admin")`; page now shows the "Platform overview" header and a compact "Operator verification" pointer card explaining verification moved to Manage Users, with an "Open Manage Users" link to `/dashboard/admin/users`.
- **Server files changed (`../krishi-haat-server/`):**
  - `src/modules/admin/admin.route.js` — removed `GET /operators/pending` and `PATCH /operators/:id/verify`; kept `GET /admin/users`, `PATCH /admin/users/:id/verify`, `PATCH /admin/users/:id/unverify` (all `verifyToken` + `verifyAdmin`).
  - `src/modules/admin/admin.controller.js` — removed `listPendingOperators` and `verifyOperator`; kept `listUsers`, `verifyUser`, `unverifyUser`.
  - `src/modules/admin/admin.service.js` — removed `getPendingOperators` and `verifyOperatorById` (and their full-document response path); kept `getAllUsers`, the shared `updateOperatorVerification` helper, `setUserVerificationById`, and `toSafeUser`.
- **Final Admin User Management review (against assignment section 14.3):** all required pieces present and verified via reused reports (FS03.2 58/58, FS03.3 55/55, FS03.4 51/51, FS03.5 16/16, FS03.6 16/16) plus the FS03.7 affected-functionality run (15/15 checks): table columns (photo, name, email, role, district, joined date, operator verification status and farm/phone), role filter (All Roles/User/Operator/Admin), Verify/Unverify numeric actions through one HeroUI confirmation modal with loading/duplicate guard/toasts/refresh-on-success/keep-open-on-failure, admin-only APIs with safe response fields, legacy normalization, operator-only verification, and no legacy code left behind. `GET /crops` public listing, crop/admin isolation, and batch middleware untouched.
- **Testing performed (affected functionality only; isolated backend on port 5097 with updated server code + production client on port 3100 with `BETTER_AUTH_URL=http://localhost:3000`; temporary `b_fs037_*` admin/buyer/operator accounts whose roles were set in MongoDB after JWT issuance; CDP Fetch interception not needed; temp script and data removed afterward): 15/15 checks passed.**
  - Legacy `GET /admin/operators/pending` and `PATCH /admin/operators/:id/verify` → `404 {"message":"Route not found."}`.
  - New APIs still work: `GET /admin/users?role=operator` → `200` array; `PATCH /admin/users/:id/verify` → `200` with safe 10-key `operator` and `isVerified: true`; `PATCH /admin/users/:id/unverify` → `200` with safe 10-key `operator` and `isVerified: false`; `GET /admin/users` without token → `401`.
  - Client: logged-out `/dashboard/admin` → `/login?redirect=...`; buyer `/dashboard/admin` → `/dashboard/user`; admin `/dashboard/admin` renders with "Platform overview" heading, pointer card, visible "Open Manage Users" link to `/dashboard/admin/users`, no old pending-operator heading/copy/Verify buttons, sidebar Manage Users link present, no horizontal overflow; clicking the link opens the unchanged Manage Users page with its real table and role filter; no browser runtime exceptions or unexpected console errors.
  - Cleanup verified: temporary users, sessions, and accounts removed (0 leftovers; DB back to 4 pre-existing users, 2 sessions, 6 accounts, 0 batches, 0 crops); temp script/output files removed; isolated backend (5097) and test client (3100) stopped; existing dev server (3000) and backend (5000) untouched.
  - `node --check` passed for all three modified server files; targeted ESLint on the modified page passed; full-project `npx eslint`: 0 errors, 1 pre-existing warning in `src/components/home/hero.tsx`; `npx tsc --noEmit` passed; `npm run build` passed with route list unchanged.
- **Remaining limitations:**
  - `/dashboard/admin` is still a placeholder overview with no analytics stats or chart (section 14.1) — only the pointer card is present.
  - The Express server currently running on port 5000 predates this change and must be restarted to drop the legacy routes in that process; the isolated fresh server verified the new route table. The process on port 5000 was left untouched.
  - Verification changes have no audit history; unverifying only blocks future batch creation, not existing batches.
  - Manage Users has no search/sort/pagination; the role filter is component state only (reload resets to All Roles).
  - No profile-update endpoint or user profile image-upload flow yet (`/dashboard/profile` still pending).
  - No automated test files committed; no pixel-diff regression.
- **Suggested commit message:** `refactor(admin): remove legacy pending-operator UI and endpoints after user management migration`
- **Recommended next phase:** admin overview analytics + chart (section 14.1), or final Harvest Batch schema/APIs.

### Phase FS04.1 — Existing Harvest Batch Audit (complete)

- **Status:** Read-only audit complete in `krishi-haat-server` (no application code, packages, files, or database records changed). Only shared documentation updated (`AGENTS.md`, `PROJECT_REQUIREMENTS.md`).
- **Existing pieces reviewed:**
  - `src/modules/batches/batch.model.js` — transitioning schema (`cropName`, `category`, `quantity`, `unit`, `price`, `harvestDate`, `operatorId` **String**, `operatorName`, `farmName`, `district`, `status` enum `open|dispatched|delivered|cancelled` default `open`, `createdAt`), collection `"batches"`, `versionKey: false`, `autoIndex: false`.
  - `src/modules/batches/batch.route.js` — only `POST /batches` (`verifyToken` + `verifyOperator`); no list/details/edit/delete/status routes.
  - `src/modules/batches/batch.controller.js` — `addBatch` returns `201 { message: "Harvest batch created successfully.", batch }` with string `_id`.
  - `src/modules/batches/batch.service.js` — `createBatch(user, body)`: checks DB connected (503), validates `cropName`/`category`/`unit`/`quantity > 0`/`price > 0`/valid `harvestDate`, builds batch from `req.user` (`operatorId`, `operatorName`, `farmName`, `district`) with `status: "open"` and `createdAt`, maps Mongoose `ValidationError`/`CastError` to `400 "Please provide valid batch information."`, other errors to 500.
  - Authorization: `verifyToken` (EdDSA JWT + fresh MongoDB user → `req.user` with `id`, `name`, `email`, `role`, `isVerified`, `farmName`, `district`), `verifyOperator` (role `operator` + `isVerified: true` with exact pending message), `verifyVerifiedOperatorOrAdmin` (used by `GET /crops/active`), `verifyAdmin`, `verifyUser`, `errorHandler` + `AppError`. Verified operators are correctly gated; no ownership/role check exists yet beyond create.
  - Crop reference integrity already in `crop.service.js`: `DELETE /crops/:id` blocked by `Batch.exists({ $or: [{ cropId: crop._id }, { cropId: crop._id.toString() }, { cropName: crop.name }] })`; crop rename updates legacy batches without `cropId` by `cropName`.
  - Current database state (read-only check): `batches` collection has **0 documents** and only the `_id_` index; `crops` has 0 documents. No data backfill is needed right now, but keep legacy compatibility checks.
  - Client contract reference: `src/types/batch.ts` `HarvestBatch` already defines the final assignment shape (`cropId`, `cropName`, `category`, `title`, `description`, `image`, `district`, `harvestDate`, `totalKg`, `availableKg`, `pricePerKg`, `minOrderKg`, `deliveryCharge`, `status`, `operatorName`, `operatorEmail`, `farmName`, `createdAt`). Current Add Batch form (`add-batch-form.tsx`) still posts the transitional payload (`cropName`, `category`, `quantity`, `unit`, `price`, `harvestDate`) — server and form must change together in the next implementation phase.
- **Missing fields vs final requirement (section 3.3):** `cropId` (ObjectId ref `Crop`); `title`; `description`; `image`; `availableKg`; `minOrderKg`; `deliveryCharge`; `operatorEmail` (`req.user.email` is already available). Rename/decide: `quantity` → `totalKg`, `price` → `pricePerKg`; `unit` is not in the final spec (all quantities are kg). `operatorId` should be an ObjectId ref to the operator user (currently String). `category` should be the six-value crop category enum copied from the crop. `district` should be the batch's growing district from the form (currently copied from operator profile).
- **Missing validation rules:** `minOrderKg > 0` and `<= totalKg`; `deliveryCharge >= 0`; `title`/`description` required non-empty trimmed strings; `image` required absolute `http(s)` URL (same rule as crop image); `totalKg > 0`; `pricePerKg > 0`; valid `harvestDate` (optionally not in the past on create); `availableKg` must be **server-set** to `totalKg` and never accepted from the client; `cropId` valid ObjectId + crop exists + `isActive: true`; `district` validated against the 64-district list (mirror server constant or reuse client list values); `category` enum from stored crop; ignore any client-supplied `operator*`, `status`, `availableKg`.
- **Reusable code:** `verifyToken` + `verifyOperator` guards; model conventions (`collection: "batches"`, `versionKey: false`, `autoIndex: false`, compiled-model reuse); `ensureCropIndexes()` pattern for an optional `ensureBatchIndexes()`; service validation style with `AppError` and 400/404/409/503/500 mapping; crop delete/rename reference code (already compatible with ObjectId `cropId`); client `HarvestBatch` type and mock service as the target response contract.
- **Crop reference / active-crop changes needed on create:** validate `cropId` (`400 "Invalid crop id."`), load with `Crop.findById(cropId).lean()`, `404 "Crop not found."` if missing, reject inactive crops with a clear `400`/`409` message (e.g. "This crop is inactive and cannot be used for new harvest batches."), then copy `cropName` and `category` from the stored crop (never trust client values). Always store `cropId` on new batches.
- **Ownership, stock, status, update, delete rules still to implement (currently none exist beyond create):**
  - **Public reads:** `GET /batches` (open-only listing; 9 per page matching the mock UI; search on title/`cropName`; category/district filters; sorts `latest` (createdAt desc), `price-asc`, `price-desc`, `harvest-asc`) and `GET /batches/:id` (real details; decide whether non-open batches remain viewable for history or return 404).
  - **Ownership:** operator routes must scope by the fresh `req.user.id` (`operatorId`); never trust `operatorId` in body/query. `GET /batches/mine` (or operator listing) returns only the logged-in operator's batches; edit/delete/status check ownership (`404` when owned by someone else, to avoid leaking).
  - **Stock:** `availableKg = totalKg` on create; only decremented after validated payment (later phase) with an atomic conditional update (`{ _id, status: "open", availableKg: { $gte: qty } }` → `$inc: { availableKg: -qty }`) to prevent overselling; at `0` batch is Sold Out and cannot be ordered. `availableKg` is never client-writable.
  - **Update/Edit:** only the owner and only while `status === "open"`; allow editing title/description/image/district/harvestDate/totalKg/pricePerKg/minOrderKg/deliveryCharge (not cropId? decide; simplest: keep cropId/cropName/category immutable after creation or re-validate crop); `totalKg` cannot be set below kg already sold; recalculate `availableKg = newTotalKg - soldKg` (sold kg = `totalKg - availableKg`, or sum of confirmed orders later). Non-open → reject (`400`/`409`). Re-run same field validation as create.
  - **Status transitions:** owner-only `PATCH /batches/:id/status`: `open → dispatched`, `open → cancelled`, `dispatched → delivered`; `delivered` and `cancelled` are final; reject everything else. When the orders module exists, update orders in the same operation (confirmed → dispatched / cancelled + `paymentStatus: "refund_pending"` / dispatched → delivered).
  - **Delete:** owner-only, only when no confirmed orders exist (requires `Order.exists({ batchId, status: "confirmed" })` once the `orders` module exists). Recommendation: implement edit/status now; add delete guard together with the orders module, or return a safe guard until orders exist.
- **Pending FS02 crop reference-integrity items and how the plan resolves them:**
  1. Add `cropId` to `batch.model.js` → done in the final schema step (required ObjectId ref `Crop`).
  2. Load/validate active crop and copy `cropName`/`category` on create → in the create-batch service update.
  3. Always set `cropId` on new batches; backfill legacy docs → current DB has 0 batches, so no backfill needed now; optional one-off script only if deployed data exists.
  4. Rename/category sync decision → recommend batches keep creation-time snapshot values for history, with `cropId` as the live reference; optionally sync `cropName`/`category` on crop update for all batches via `updateMany({ cropId: crop._id }, ...)` for consistent display. Decide in the final batch phase; crop delete protection already works via `cropId`.
  5. Indexes on `batches.cropId`/`cropName` → optional idempotent `ensureBatchIndexes()` (e.g. `{ cropId: 1 }`, `{ operatorId: 1 }`, `{ status: 1, createdAt: -1 }`), wired in `index.js` like crops; no unique index needed.
  6. Crop rename + legacy sync sequential (no transaction) → with 0 legacy docs not urgent; note as accepted limitation or use a try/catch-safe order later.
- **Recommended simplest implementation plan (next phases):**
  1. **Final Batch model + indexes:** rewrite `batch.model.js` with the final fields/enums/defaults/validators listed above; keep collection options; optional `ensureBatchIndexes()`; update `index.js` if indexes are added.
  2. **Create batch API update:** rewrite `createBatch` for the final payload (cropId, title, description, image, district, harvestDate, totalKg, pricePerKg, minOrderKg, deliveryCharge); load active crop; copy cropName/category; copy operator identity/email/farm from `req.user`; server-set `availableKg = totalKg`, `status = "open"`; return final shape (string `_id`, `cropId`, `operatorId`). Update the client Add Batch form (crop dropdown from `GET /crops/active`, new fields) in the same or the immediate next phase so the current form does not break.
  3. **Read APIs:** public `GET /batches` (open only, 9/page, search/filter/sort matching `src/lib/batch-query.ts`) and `GET /batches/:id`; operator `GET /batches/mine`. Replace the client's mock batch service with these endpoints in a later frontend phase.
  4. **Operator actions:** `PATCH /batches/:id` (owner, open only, `totalKg >= soldKg`), `PATCH /batches/:id/status` (owner, allowed transitions), and `DELETE /batches/:id` once the orders module provides the confirmed-order guard.
  5. **Orders/payments alignment:** atomic `availableKg` decrement on validated payment, order-status sync on batch transitions/cancel, and `GET /admin/batches` read-only listing for admins (can reuse `GET /batches` query helpers).
- **Suggested commit message:** `docs: record existing harvest batch audit and final schema plan`
- **Recommended next phase:** implement the final Batch Mongoose model/indexes + updated create batch API with active-crop validation (FS04.2), then public/operator read APIs and the updated Add Batch form.

### Phase FS04.2 — Final Harvest Batch Model (complete)

- **Status:** Complete. Server-only phase in `krishi-haat-server`: replaced the transitional Batch Mongoose schema in `src/modules/batches/batch.model.js` with the final assignment schema. No routes, controllers, services, frontend code, packages, indexes, migrations, or database records were changed.
- **Files modified (server repo):** `src/modules/batches/batch.model.js` only (plus shared docs `AGENTS.md`, `PROJECT_REQUIREMENTS.md`).
- **Final schema (`batchSchema`, collection `"batches"`, `versionKey: false`, `autoIndex: false`, compiled-model reuse preserved):**
  - `cropId`: required ObjectId, `ref: "Crop"` — live reference to the master crop.
  - `cropName`: required trimmed String (snapshot); `category`: required String with `enum: CROP_CATEGORIES` imported from `../crops/crop.model.js` (snapshot, reuses the existing six-category enum).
  - `title`, `description`, `image`, `district`: required trimmed Strings.
  - `harvestDate`: required Date.
  - `totalKg`: required Number, `> 0`.
  - `availableKg`: required Number, `>= 0` and `<= totalKg` (cross-field validator).
  - `pricePerKg`: required Number, `> 0`.
  - `minOrderKg`: required Number, `> 0` and `<= totalKg` (cross-field validator).
  - `deliveryCharge`: required Number, `>= 0`.
  - `status`: enum `["open", "dispatched", "delivered", "cancelled"]`, default `"open"`.
  - `operatorId`: required ObjectId, `ref: "User"`; `operatorName`, `operatorEmail` (trimmed), `farmName`: required Strings.
  - `createdAt`: Date, default `Date.now`.
  - Removed old fields: `quantity`, `unit`, `price`. `cropName` and `category` are stored as snapshots (never derived later in the model).
- **⚠ Temporary incompatibility:** the existing `POST /batches` service (`batch.service.js`) still builds the old transitional payload (`cropName` without `cropId`, `category`, `quantity`, `unit`, `price`), so batch creation will fail validation until FS04.3 updates the service (and the client Add Batch form) to the new schema. Recorded in `PROJECT_REQUIREMENTS.md` section 3.3; do not use batch creation until FS04.3.
- **Testing performed (basic model validation only; temporary `.tmp-fs042-test.mjs` in the server dir, removed afterward; no database connection/writes): 17/17 checks passed.**
  - `node --check src/modules/batches/batch.model.js` passed.
  - Model name `Batch`, collection `batches`, `versionKey: false`, `autoIndex: false`, and no extra indexes declared (`schema.indexes()` returns `[]`).
  - Valid final document passes `doc.validate()`; `status` defaults to `open`; `createdAt` defaults to a `Date`.
  - All six categories accepted; invalid category rejected; all four statuses accepted; invalid status rejected.
  - `cropId` is required ObjectId with ref `Crop`; `operatorId` is required ObjectId with ref `User`; missing each fails validation.
  - Old `unit`, `quantity`, `price` fields are absent from the schema and stripped from new documents.
  - Every required string fails when missing and is trimmed when provided; `harvestDate` required and invalid date rejected.
  - `totalKg` rejects `0`, negative, `NaN`, missing; `pricePerKg` same; `availableKg` accepts `0..totalKg` and rejects negative, `> totalKg`, missing; `minOrderKg` accepts `1..totalKg` and rejects `0`, `> totalKg`, missing; `deliveryCharge` accepts `0+` and rejects negative/missing.
- **Limitations / not implemented:**
  - No service-level rules yet: `availableKg = totalKg`, `status = open`, operator fields from fresh `req.user`, active-crop lookup/rejection, `cropName`/`category` copying from the crop, `http(s)` image URL validation, 64-district validation, and ignoring client-supplied `availableKg`/`status`/`operator*` belong to FS04.3.
  - No indexes added (`autoIndex` stays off; optional `ensureBatchIndexes()` deferred until query endpoints need it).
  - No migration/backfill (current DB has 0 batch documents); legacy cropName safeguards remain in `crop.service.js`.
  - Existing `POST /batches` temporarily incompatible until FS04.3 (update service + client Add Batch form).
- **Suggested commit message:** `feat(server): update Batch model to final assignment schema`
- **Recommended next phase:** FS04.3 — update the create batch service/API for the final schema with active-crop validation and copy crop/operator snapshots, and update the client Add Batch form accordingly.

### Phase FS04.3 — Create Harvest Batch API (complete)

- **Status:** Complete. Server-only phase in `krishi-haat-server`: updated the existing `POST /batches` create flow for the final Batch model. Only `src/modules/batches/batch.service.js` changed in code (plus shared docs `AGENTS.md`, `PROJECT_REQUIREMENTS.md`). The existing route (`verifyToken` + `verifyOperator`), controller (`201 { message: "Harvest batch created successfully.", batch }`), and final model were reused unchanged. No packages, new files, indexes, migrations, frontend changes, or database records changed (temporary test records removed).
- **Request fields accepted:** `cropId`, `title`, `description`, `image`, `district`, `harvestDate`, `totalKg`, `pricePerKg`, `minOrderKg`, `deliveryCharge`. All server-owned/copied fields supplied by the client (`availableKg`, `status`, `operatorId`, `operatorName`, `operatorEmail`, `farmName`, `cropName`, `category`, `createdAt`) are ignored.
- **Validation (`400` with specific messages unless noted):**
  - Body must be a JSON object (arrays treated as empty).
  - `cropId`: valid ObjectId string → otherwise `400 "Invalid crop id."`; valid but missing crop → `404 "Crop not found."`; inactive crop (`isActive` not true) → `400 "This crop is inactive and cannot be used for new harvest batches."`.
  - `title`/`description`: required non-empty trimmed strings (`"Please provide a batch title."` / `"Please provide a batch description."`).
  - `image`: required absolute `http://`/`https://` URL with hostname, no spaces or `<>` (same rule as crop images) → `400 "Please provide a valid batch image URL starting with http:// or https://."`.
  - `district`: trimmed exact match against the 64-district list (server copy kept in sync with client `src/lib/districts.ts`) → `400 "Please select a valid district."`.
  - `harvestDate`: required valid date strictly in the future → `400 "Please provide a valid harvest date."` or `400 "Harvest date must be in the future."`.
  - `totalKg`, `pricePerKg`, `minOrderKg`: must be JSON numbers (strings rejected) greater than zero; `minOrderKg <= totalKg` → specific messages including `"Minimum order kg cannot be greater than total kg."`.
  - `deliveryCharge`: must be a finite number → `"Please provide a valid delivery charge."`; negative → `"Delivery charge cannot be negative."`.
- **Server-controlled creation:**
  - Loads the crop with `Crop.findById(cropId).lean()`; stores `cropId` and copies `cropName` and `category` as snapshots from the stored crop (never from the client).
  - Takes `operatorId`, `operatorName`, `operatorEmail`, and `farmName` from the fresh MongoDB `req.user` set by `verifyToken` (not from the client).
  - Sets `availableKg = totalKg`, `status = "open"`, and `createdAt = new Date()` on the server.
  - Success response unchanged: `201 { message: "Harvest batch created successfully.", batch }`; `batch` has string `_id`, `cropId`, and `operatorId`, dates serialized, and no `__v`.
  - Mongoose `ValidationError`/`CastError` → `400 "Please provide valid batch information."`; disconnected DB → `503 "Database is not connected yet."`; unexpected failure logs only `error.name` and returns `500 "Could not create the harvest batch."`.
- **Testing performed (temporary `.tmp-fs043-test.mjs` in server dir, removed afterward; isolated server on port 5098 with real env; temporary `b_fs043_*` BetterAuth accounts created through dev server on 3000 with roles changed in MongoDB after JWT issuance; temporary crops/batches removed): 52/52 checks passed.**
  - `node --check src/modules/batches/batch.service.js` passed.
  - Authorization: no token → `401 "Please log in to continue."`; malformed token → `401`; buyer and admin → `403 "Only operator accounts can create batches."`; unverified operator → `403` exact pending-verification message; no batches created by failed attempts.
  - Successful creation (verified operator): `201` with exact message and fields; client-spoofed `cropName`/`category`/`availableKg`/`status`/`operator*`/`createdAt` ignored; `cropName`/`category` matched stored crop; operator fields matched fresh DB user; `availableKg === totalKg`; strings trimmed; DB doc had ObjectId `cropId`/`operatorId`, `status: "open"`, fresh `createdAt`, no `__v`.
  - Boundary values accepted: `minOrderKg === totalKg`, `deliveryCharge: 0`, client `availableKg: 999` ignored and stored as `totalKg`.
  - Inactive crop → `400` exact message; unknown valid cropId → `404 "Crop not found."`; invalid cropId variants (`undefined`, empty, non-hex, number, null, array) → `400 "Invalid crop id."`; JSON array body → `400 "Invalid crop id."`.
  - All invalid title/description/image (plain text, ftp, javascript, protocol-relative, data, spaces, angle brackets, number)/district/date/numeric cases returned the expected `400` messages and created no extra batches.
  - Crop delete protection regression: deleting the active crop after batch creation (batch now stores ObjectId `cropId`) → `409 "This crop cannot be deleted because one or more batches are using it."`.
  - Direct service call while DB disconnected → `503 "Database is not connected yet."`.
  - Cleanup verified: temp users/sessions/accounts/crops/batches removed; DB back to 4 users, 2 sessions, 6 accounts, 0 crops, 0 batches; test server on 5098 stopped; existing dev server (3000) and backend (5000) left untouched.
- **Remaining crop reference-integrity limitations / follow-ups:**
  - Snapshot fields (`cropName`, `category`) are copied at creation and are not auto-updated when an admin renames a crop or changes its category; crop rename currently syncs only legacy batches without `cropId`. Decide snapshot-vs-sync in a later phase.
  - Active-crop validation happens only at batch creation; deactivating a crop later does not change or block existing batches (as intended).
  - Crop lookup and batch insert are separate operations without a transaction, so a crop could theoretically be deactivated/deleted between validation and insert (tiny race; no existing docs affected).
  - No indexes on `batches.cropId`/`operatorId`/`status` yet (`autoIndex` off); add later when list/query APIs need them.
  - New batches always store `cropId`; legacy `cropName`-only batches remain protected from crop deletion in `crop.service.js`; current DB has 0 batches so no backfill needed.
  - Server duplicates the 64-district list; keep it in sync with client `src/lib/districts.ts`.
  - **Client Add Batch form is still the old transitional form** (`cropName`, `category`, `quantity`, `unit`, `price`); it was intentionally not changed in this server-only phase and must be updated to the new payload (crop dropdown from `GET /crops/active`, title/description/image/district/harvestDate/totalKg/pricePerKg/minOrderKg/deliveryCharge, ideally image upload) before batch creation works from the UI.
- **Suggested commit message:** `feat(server): update create batch API for final schema and active crop validation`
- **Recommended next phase:** update the client Add Batch form to the final create API payload, then implement public/operator batch read APIs (`GET /batches`, `GET /batches/:id`, `GET /batches/mine`).

### Phase FS04.4 — Operator My Batches API (complete)

- **Status:** Complete. Server-only phase in `krishi-haat-server`: added `GET /batches/my-batches` to the existing batch module. Files modified: `src/modules/batches/batch.route.js`, `batch.controller.js`, `batch.service.js`, and `src/middleware/verifyOperator.js` (plus shared docs `AGENTS.md`, `PROJECT_REQUIREMENTS.md`). No new files, packages, indexes, migrations, frontend changes, or database records changed (temporary test records removed).
- **Endpoint (`GET /batches/my-batches`, no `/api` prefix):**
  - Middleware: `verifyToken` + new `verifyOperatorRole` export in `verifyOperator.js`. `verifyOperatorRole` requires `req.user` (401) and `role === "operator"` (403 `"Operator access is required."`) but intentionally does **not** require `isVerified`, so unverified operators can view batches they already own. `verifyOperator` (verified-only) is unchanged and still guards `POST /batches`.
  - Controller `listMyBatches` calls `getBatchesByOperator(req.user.id)` and returns the raw JSON array with status `200` (no wrapper, so empty is `[]`).
  - Service `getBatchesByOperator(operatorId)`: checks DB connected (`503 "Database is not connected yet."`), validates ObjectId (`400 "Invalid operator id."`, defensive only; `req.user.id` always comes from the fresh DB user), queries `Batch.find({ operatorId }).sort({ createdAt: -1 }).lean()` (all statuses, newest first, no pagination/filter), maps each through existing `toPublicBatch` (string `_id`/`cropId`/`operatorId`, no `__v`), and maps unexpected DB errors to `500 "Could not load your harvest batches."` (logs only `error.name`).
  - Ownership comes only from the fresh authenticated `req.user.id`; no query/body operator id is accepted. All statuses (`open`, `dispatched`, `delivered`, `cancelled`) are returned.
- **Testing performed (temporary `.tmp-fs044-test.mjs` in server dir, removed afterward; isolated server on port 5099 with real env; temporary `b_fs044_*` BetterAuth accounts (buyer, admin, 4 operators) created through dev server on 3000 with roles/verification changed in MongoDB after JWT issuance; 1 temp active crop and 6 temp batches removed): 13/13 checks passed.**
  - `node --check` passed for all four modified server files.
  - Authorization: no token → `401 "Please log in to continue."`; malformed token → `401`; buyer and admin → `403 "Operator access is required."`.
  - Ownership isolation: operator A (3 batches) received only A's batches; operator B (2 batches) received only B's batches; foreign batches never leaked; operator IDs/names/emails/farms matched the authenticated owner.
  - Sorting: deterministic `createdAt` values confirmed newest-first order (`newest`, `middle`, `old`).
  - Statuses included: operator A list returned `open`, `dispatched`, `delivered`; operator B list returned `open`, `cancelled` (cancelled batch included).
  - Empty result: operator C with no batches → `200 []` (exact body `[]`), verified 0 DB batches for C.
  - Unverified operator: admin unverified operator D through existing `PATCH /admin/users/:id/unverify`; D's existing JWT then listed D's existing batch (`200`), while `POST /batches` with the same JWT still returned `403` exact pending-verification message and created no new batch; after re-verifying via `PATCH /admin/users/:id/verify`, listing still returned the same single batch.
  - Listing made no data changes (temp batch count stayed 6); every returned batch had string `_id`/`cropId`/`operatorId`, correct crop snapshots, and no `__v`.
  - Direct service call while DB disconnected → `503 "Database is not connected yet."`.
  - Cleanup verified: temp users/sessions/accounts/crop/batches removed; DB back to 4 users, 2 sessions, 6 accounts, 0 crops, 0 batches; test server on 5099 stopped; existing dev server (3000) and backend (5000) left untouched.
- **Limitations / follow-ups:**
  - Frontend My Batches page (`/dashboard/operator/my-batches`) is still not implemented; only the backend list API exists.
  - No pagination, status filter, search, or sorting options (intentionally out of scope); endpoint always returns all owned batches sorted newest `createdAt` first.
  - No index on `batches.operatorId` / `createdAt` yet (`autoIndex` off); add when list/query endpoints need indexing.
  - Legacy batches with `operatorId` stored as a String (old transitional schema; none exist in current DB) would not match the ObjectId query and would need migration/backfill.
  - No batch edit/delete/status endpoints yet; no `/api` prefix migration yet.
- **Suggested commit message:** `feat(server): add operator my-batches listing API`
- **Recommended next phase:** update the client Add Batch form to the final create API payload, implement the operator My Batches page against `GET /batches/my-batches`, and add the remaining batch edit/status/delete APIs.

### Phase FS04.5.1 — Update Harvest Batch API (complete)

- **Status:** Complete. Server-only phase in `krishi-haat-server`: added `PATCH /batches/:id` to the existing batch module. Files modified: `src/modules/batches/batch.route.js`, `batch.controller.js`, `batch.service.js` (plus shared docs `AGENTS.md`, `PROJECT_REQUIREMENTS.md`). No new files, packages, indexes, migrations, frontend changes, or database records changed (temporary test records removed).
- **Endpoint (`PATCH /batches/:id`, no `/api` prefix):**
  - Middleware: `verifyToken` + `verifyOperatorRole` (operator role, verified or unverified — consistent with `GET /batches/my-batches`; creating batches still uses verified-only `verifyOperator`). Ownership is enforced in the service using the fresh `req.user.id`.
  - Controller `editBatch` calls `updateBatchById(req.user.id, req.params.id, req.body)` and returns `200 { message: "Harvest batch updated successfully.", batch }` with string `_id`/`cropId`/`operatorId`, no `__v`.
  - Error responses: invalid ObjectId → `400 "Invalid batch id."`; missing batch → `404 "Batch not found."`; batch owned by another operator → `403 "You can only edit your own harvest batches."`; batch status not `open` → `409 "Only open harvest batches can be edited."`.
- **Editable fields & body rules:**
  - Allowed: `title`, `description`, `image`, `district`, `harvestDate`, `totalKg`, `pricePerKg`, `minOrderKg`, `deliveryCharge`.
  - Empty/non-object/array body → `400 "Please provide at least one field to update."`.
  - Any non-editable or unknown field (`cropId`, `cropName`, `category`, `availableKg`, `status`, `operatorId`, `operatorName`, `operatorEmail`, `farmName`, `createdAt`, `_id`, `foo`, or a mix with valid fields) → `400 "Only title, description, image, district, harvestDate, totalKg, pricePerKg, minOrderKg, and deliveryCharge can be updated."`; nothing is saved.
  - Field values reuse the existing create parsers/messages: trimmed required title/description, absolute `http(s)` image URL, exact 64-district match, valid future harvest date, positive JSON-number `totalKg`/`pricePerKg`/`minOrderKg`, `minOrderKg <= totalKg`, `deliveryCharge` finite `>= 0` (non-number → `"Please provide a valid delivery charge."`, negative → `"Delivery charge cannot be negative."`).
  - Crop reference/snapshots (`cropId`, `cropName`, `category`), operator identity, `status`, `createdAt`, and `_id` stay unchanged.
- **Stock rules:**
  - `soldKg = batch.totalKg - batch.availableKg` is computed from the stored batch only; client never supplies it.
  - Effective `totalKg` (provided or stored) must be `>= soldKg`, otherwise `400 "Total kg cannot be set below the kg already sold."`.
  - When `totalKg` changes, the server recalculates `availableKg = nextTotalKg - soldKg`; `availableKg` sent by the client is rejected as a non-editable field.
  - `minOrderKg` is checked against the effective `totalKg` whether or not both are in the same request.
  - Persisted through the Mongoose document (`save()`), keeping schema validators; `ValidationError`/`CastError` → `400 "Please provide valid batch information."`; disconnected DB → `503 "Database is not connected yet."`; unexpected failures log only `error.name` → `500 "Could not update the harvest batch."`.
- **Concurrency limitations to address before payment integration:**
  - `updateBatchById` is read-modify-write (`findById` → ownership/status checks → stock calculation → `save()`) without a transaction or conditional atomic update. If a payment confirmation decrements `availableKg` (or another edit/status change runs) between the read and the save, the save can overwrite the newer stock with `nextTotalKg - staleSoldKg` (lost update).
  - The ownership/status check and the write are not atomic; a status transition could interleave after the `open` check.
  - Before implementing Stripe payment stock decrement: wrap multi-document stock/order updates in MongoDB transactions where supported and/or use atomic conditional updates (`status: "open"`, expected `totalKg`/`availableKg` or a version field) with retry on conflict, so orders and edits cannot oversell or overwrite each other. Also consider preventing/reconciling `totalKg` edits while an order payment is in flight.
- **Testing performed (temporary `.tmp-fs0451-test.mjs` in server dir, removed afterward; isolated server on port 5101 with real env; temporary `b_fs0451_*` buyer/admin/2 operators created through the dev server on 3000 with roles/verification changed in MongoDB after JWT issuance so tokens kept stale claims; 1 temp crop and 5 temp batches removed): 24/24 checks passed.**
  - `node --check` passed for all three modified server files.
  - Authorization: no token → `401 "Please log in to continue."`; malformed token → `401`; buyer and admin → `403 "Operator access is required."`.
  - Validation: invalid id → `400 "Invalid batch id."`; missing → `404 "Batch not found."`; empty and array bodies → `400`; all non-editable/unknown fields individually and mixed with a valid field → `400` with no partial save; invalid values for every editable field returned the expected field-specific `400` messages and left the raw batch document unchanged.
  - Ownership/status: operator B editing operator A's open batch → `403` exact message and unchanged document; `dispatched`, `delivered`, and `cancelled` batches → `409` exact message and unchanged documents; operator B editing their own open batch → `200`.
  - Successful edits: partial title edit trimmed and changed only `title` in the raw DB document; multi-field edit trimmed/updated description, image, district, harvestDate, pricePerKg, minOrderKg, and deliveryCharge `0` while preserving crop/operator/status/`createdAt`/`totalKg`/`availableKg` and returning string IDs with no `__v`.
  - Stock: with a simulated 30 kg sold (`totalKg 100`, `availableKg 70`), `totalKg: 80` → `availableKg: 50`; `totalKg: 30` → `availableKg: 0` allowed; `totalKg: 29` → `400` exact stock message and unchanged; `totalKg: 60, minOrderKg: 20` → `availableKg: 30`; `minOrderKg` conflicts against effective `totalKg` rejected in both directions and unchanged; `availableKg` supplied alone or with `totalKg` → `400` non-editable message; `totalKg: 40` → `availableKg: 10`.
  - Unverified operator: after admin unverify, the same operator still received `200` on own batch edit (`deliveryCharge: 55`) and `GET /batches/my-batches`, while `POST /batches` stayed `403` exact pending-verification message; re-verified afterward.
  - Regression: crop delete protection still returned `409` for the crop referenced by batches; non-editable fields still matched original creation values; direct service call while DB disconnected → `503 "Database is not connected yet."`.
  - Cleanup verified: temp users/sessions/accounts/crop/batches removed; DB back to baseline (4 users, 2 sessions, 6 accounts, 0 crops, 0 batches); test server on 5101 stopped; existing dev server (3000) and backend (5000) left untouched.
- **Limitations / follow-ups:**
  - No status-change (`PATCH /batches/:id/status`) or delete APIs yet; no frontend batch edit UI yet.
  - Unverified operators can edit their existing open batches (matches their ability to view them); only new batch creation requires verification. If product rules should block edits while unverified, switch the route to a verified-only guard later.
  - Non-editable fields are rejected rather than ignored, so clients must send only changed editable fields.
  - Snapshots (`cropName`, `category`) still do not sync on crop rename/category changes; no indexes on `batches.operatorId`/`status` yet; district list still duplicated server-side.
  - No automated test files committed; verification used a temporary script removed afterward.
- **Suggested commit message:** `feat(server): add harvest batch update API with ownership and stock rules`
- **Recommended next phase:** batch status transition API (`PATCH /batches/:id/status`) following the Batch Status Rules, then update the client Add Batch form and build the operator My Batches page/edit flow.

### Phase FS04.5.2 — Batch Status Update API (complete)

- **Status:** Complete. Server-only phase in `krishi-haat-server`: added `PATCH /batches/:id/status` to the existing batch module. Files modified: `src/modules/batches/batch.route.js`, `batch.controller.js`, `batch.service.js` (plus shared docs `AGENTS.md`, `PROJECT_REQUIREMENTS.md`). No new files, packages, indexes, migrations, frontend changes, or database records changed (temporary test records removed).
- **Endpoint (`PATCH /batches/:id/status`, no `/api` prefix):**
  - Middleware: `verifyToken` + `verifyOperatorRole` (operator role, verified or unverified — consistent with view/edit; new batch creation still uses verified-only `verifyOperator`). Ownership is enforced in the service using the fresh `req.user.id`.
  - Controller `editBatchStatus` calls `updateBatchStatusById(req.user.id, req.params.id, req.body)` and returns `200 { message: "Harvest batch status updated successfully.", batch }` with string `_id`/`cropId`/`operatorId`, no `__v`.
  - Auth/role errors: no/malformed token → `401 "Please log in to continue."`; buyer/admin → `403 "Operator access is required."`.
  - Id/not-found: invalid ObjectId → `400 "Invalid batch id."`; missing batch → `404 "Batch not found."`.
  - Ownership: only the batch owner can update status; another operator → `403 "You can only update the status of your own harvest batches."` (checked before transition validation).
- **Request body rules:**
  - Only the `status` field is accepted. Any other field (including mixed with a valid `status`, e.g. `title`, `availableKg`, `totalKg`, `operatorId`, `cropId`) → `400 "Only the batch status can be updated."`.
  - Missing `status` or empty/array body → `400 "Please provide a batch status."`.
  - `status` must be an exact string among `open | dispatched | delivered | cancelled` (no trimming/case folding) → otherwise `400 "Batch status must be one of: open, dispatched, delivered, cancelled."`.
  - Note: a raw JSON `null` body is rejected by Express's strict JSON body parser before reaching the route (`500 "Internal server error."` via the existing global error handler); this is pre-existing app behavior and was not changed.
- **Transition rules (server-enforced):**
  - Allowed: `open → dispatched`, `open → cancelled`, `dispatched → delivered`.
  - `delivered` and `cancelled` are final: any requested change → `409 "This batch has a final status and cannot be changed."`.
  - All other transitions (`open → delivered`, `open → open`, `dispatched → cancelled`, `dispatched → open`, etc.) → `409 Cannot change batch status from "<current>" to "<requested>".`.
- **Conditional atomic update:**
  - After reading the current batch for ownership/transition checks, the write is a single `Batch.findOneAndUpdate({ _id: batchId, operatorId: userId, status: batch.status }, { $set: { status: requestedStatus } }, { returnDocument: "after", runValidators: true })` — matching batch id, owner, and current status atomically.
  - Only `$set: { status: requestedStatus }` is written; stock (`availableKg`, `totalKg`), crop snapshots, operator identity, `createdAt`, and all other fields are untouched.
  - If the conditional update matches nothing (concurrent change), the service re-reads the batch: missing → `404`, owner mismatch → `403`, new status final → `409` final message, otherwise `409 "Batch status changed while updating. Please refresh and try again."`.
  - Disconnected DB → `503 "Database is not connected yet."`; Mongoose `ValidationError`/`CastError` → `400 "Please provide valid batch information."`; unexpected error logs only `error.name` → `500 "Could not update the harvest batch status."`.
- **Pending order-status / payment requirements (must be completed when the Orders module is implemented):**
  - `open → dispatched`: all confirmed orders for the batch must move to `dispatched`.
  - `open → cancelled`: all confirmed orders must move to `cancelled` with `paymentStatus: "refund_pending"`; Stripe refund flow/handling still to be implemented.
  - `dispatched → delivered`: dispatched orders must move to `delivered` (per the assignment status table).
  - The batch status change and its order updates must happen atomically (MongoDB transaction where supported) or through a coordinated retry/idempotent process; current endpoint updates only the batch document because `orders`/`payments` modules do not exist yet.
  - Must handle in-flight/unpaid `pending` orders, `failed`/`cancelled` orders, and payment records; prevent races between status changes and order creation/payment stock decrement; once a batch is no longer `open`, new orders must be rejected (already covered by the future order rule).
  - Consider whether operators should be allowed to cancel a batch with confirmed paid orders before Stripe refund support is live; the cancellation policy/refund handling must be finalized in the payment phase.
- **Testing performed (temporary `.tmp-fs0452-test.mjs` in server dir, removed afterward; isolated server on port 5102 with real env; temporary `b_fs0452_*` buyer/admin/2 operators created through the dev server on 3000 with roles/verification changed in MongoDB after JWT issuance so tokens kept stale claims; 1 temp crop and 10 temp batches removed): 20/20 checks passed.**
  - `node --check` passed for all three modified server files.
  - Authorization: no token → `401 "Please log in to continue."`; malformed token → `401`; buyer and admin → `403 "Operator access is required."`.
  - Id/validation: invalid id → `400 "Invalid batch id."`; missing → `404 "Batch not found."`; empty/array bodies, non-status fields, valid status mixed with non-status fields, non-string/null/empty/unknown/whitespace-padded status values → expected `400` messages and raw batch unchanged.
  - Ownership: operator B trying to set operator A's batch status (including an invalid transition target) → `403` ownership message and unchanged document; another operator updating their own batch → `200`.
  - Invalid transitions: `open → delivered`, `open → open`, `dispatched → cancelled`, `dispatched → open` → `409` exact transition message and unchanged documents; every attempt (`open`, `dispatched`, `delivered`, `cancelled`) on `delivered` and `cancelled` batches → `409` final-status message and unchanged documents.
  - Valid transitions: `open → dispatched → delivered` chain, `open → cancelled`, and `dispatched → delivered` each returned `200` with the exact message/shape (string IDs, no `__v`); raw DB comparison showed only `status` changed (stock, crop snapshots, operator fields, `createdAt` untouched); finalized batches rejected further changes; with simulated partial sale (`availableKg: 40`), `open → dispatched` kept `availableKg: 40` and `totalKg: 100`.
  - Regression/edge: `GET /batches/my-batches` reflected new statuses; unverified operator could update own batch status while `POST /batches` stayed `403` exact pending message; two simultaneous identical `open → dispatched` requests produced exactly one `200` and one `409`, leaving status `dispatched` with all other fields unchanged (proves atomic conditional update); `PATCH /batches/:id` edit regression on an open batch passed; direct service call with DB disconnected → `503 "Database is not connected yet."`.
  - Cleanup verified: temp users/sessions/accounts/crop/batches removed; DB back to baseline (4 users, 2 sessions, 6 accounts, 0 crops, 0 batches); test server on 5102 stopped; existing dev server (3000) and backend (5000) left untouched.
- **Limitations / follow-ups:**
  - Order-status synchronization, cancellation order updates, and refund handling are pending with the Orders/payments (Stripe) module.
  - No delete API yet; no frontend status-action UI yet.
  - Unverified operators can update the status of their existing batches (consistent with viewing/editing); only new batch creation requires verification.
  - No status-change audit history; no indexes on `batches.status`/`operatorId` yet.
  - No automated test files committed; verification used a temporary script removed afterward.
- **Suggested commit message:** `feat(server): add harvest batch status update API with atomic transitions`
- **Recommended next phase:** update the client Add Batch form, build the operator My Batches page with edit/status/delete actions, then implement the Orders module with batch-order synchronization and Stripe payments.

### Phase FS04.5.3 — Delete Harvest Batch API (complete)

- **Status:** Complete. Server-only phase in `krishi-haat-server`: added `DELETE /batches/:id` to the existing batch module. Files modified: `src/modules/batches/batch.route.js`, `batch.controller.js`, `batch.service.js` (plus shared docs `AGENTS.md`, `PROJECT_REQUIREMENTS.md`). No new files, packages, indexes, migrations, frontend changes, Order model, or database records changed (temporary test records removed).
- **Endpoint (`DELETE /batches/:id`, no `/api` prefix):**
  - Middleware: `verifyToken` + `verifyOperatorRole` (operator role, verified or unverified — consistent with view/edit/status). Ownership is enforced in the service using the fresh `req.user.id`.
  - Controller `removeBatch` calls `deleteBatchById(req.user.id, req.params.id)` and returns `200 { message: "Harvest batch deleted successfully." }`.
  - Auth/role errors: no/malformed token → `401 "Please log in to continue."`; buyer/admin → `403 "Operator access is required."`.
  - Id/not-found: invalid ObjectId → `400 "Invalid batch id."`; missing batch → `404 "Batch not found."`.
  - Ownership: only the batch owner can delete; another operator → `403 "You can only delete your own harvest batches."` (checked before sold-stock protection).
- **Temporary sold-stock protection:**
  - If `availableKg < totalKg` → `409 "This batch cannot be deleted because some stock has already been sold."` and the batch is unchanged. Applies to partially sold (`0 < availableKg < totalKg`) and fully sold (`availableKg === 0`) batches.
  - Status alone does not block deletion: an unsold batch with `status: "dispatched"` was successfully deleted in testing.
  - This is explicitly temporary protection. **Mandatory Orders-module guard (recorded):** once the Orders module exists, `DELETE /batches/:id` must also be blocked whenever any confirmed order exists for the batch, even if stock values would otherwise pass.
- **Conditional atomic delete:**
  - After reading the batch for ownership and sold-stock checks, the write is a single `Batch.findOneAndDelete({ _id: batchId, operatorId: userId, totalKg: batch.totalKg, availableKg: batch.availableKg }).lean()`, matching batch id, owner, and the unchanged stock values atomically.
  - If the conditional delete matches nothing (concurrent change/removal), the service re-reads the batch and returns `404 "Batch not found."`, `403` ownership message, the sold-stock `409`, or `409 "Batch changed while deleting. Please try again."`.
  - Disconnected DB → `503 "Database is not connected yet."`; Mongoose `ValidationError`/`CastError` → `400 "Please provide valid batch information."`; unexpected error logs only `error.name` → `500 "Could not delete the harvest batch."`.
- **Pending Orders-phase requirements (recorded in `PROJECT_REQUIREMENTS.md`):**
  - Mandatory confirmed-order deletion guard on `DELETE /batches/:id` (temporary sold-stock check is not sufficient once orders exist).
  - From FS04.5.2: order-status synchronization on `open → dispatched`, `open → cancelled` (`refund_pending` + Stripe refund handling), and `dispatched → delivered`, coordinated atomically with batch status changes.
  - From FS04.5.1–FS04.5.3: concurrency-safe stock decrement coordinated with batch edit/status/delete and in-flight orders before Stripe payment integration.
- **Testing performed (temporary `.tmp-fs0453-test.mjs` in server dir, removed afterward; isolated server on port 5103 with real env; temporary `b_fs0453_*` buyer/admin/2 operators created through the dev server on 3000 with roles/verification changed in MongoDB after JWT issuance so tokens kept stale `user` claims; 1 temp crop and 8 temp batches removed): 18/18 checks passed.**
  - `node --check` passed for all three modified server files.
  - Authorization: no token → `401 "Please log in to continue."`; malformed token → `401`; buyer and admin → `403 "Operator access is required."`; rejected attempts left the batch unchanged.
  - Id/not-found: invalid id → `400 "Invalid batch id."`; missing batch → `404 "Batch not found."`.
  - Ownership: operator B deleting operator A's unsold batch → `403` exact ownership message and unchanged document; ownership checked before sold-stock protection (foreign partially sold batch → `403`, not `409`) and unchanged.
  - Sold-stock protection: partially sold (`availableKg 70` / `totalKg 100`) and fully sold (`availableKg 0` / `totalKg 100`) batches → `409` exact message and unchanged raw documents.
  - Successful deletion: owner deleting an unsold batch → `200 { message: "Harvest batch deleted successfully." }`, raw document removed, second delete → `404`; unsold `dispatched` batch also deletable; another operator's own unsold batch deleted successfully; `GET /batches/my-batches` no longer lists deleted batches while rejected/kept batches remain.
  - Unverified operator: after admin unverify, the same operator deleted their own unsold batch (`200`), while `POST /batches` stayed `403` exact pending-verification message; re-verified afterward.
  - Concurrency: two simultaneous identical deletes produced exactly one `200` and one `404`, leaving the batch removed (proves conditional atomic delete).
  - Regressions: rejected batches kept stock values; `PATCH /batches/:id/status` on a kept open batch still worked; deleting the crop referenced by remaining batches still returned `409` exact in-use message; direct service call with DB disconnected → `503 "Database is not connected yet."`.
  - Cleanup verified: temp users/sessions/accounts/crop/batches removed; DB back to baseline (4 users, 2 sessions, 6 accounts, 0 crops, 0 batches); test server on 5103 stopped; existing dev server (3000) and backend (5000) left untouched.
- **Limitations / follow-ups:**
  - Mandatory confirmed-order deletion guard is pending the Orders module; current `availableKg < totalKg` check is temporary protection only (e.g. it does not inspect orders, and an order could exist in an unusual state where stock was not yet decremented — not possible today because no Orders module exists).
  - No frontend delete UI yet; no delete confirmation modal wired.
  - Unverified operators can delete their own unsold existing batches (consistent with viewing/editing/status); only new batch creation requires verification.
  - Status alone does not prevent deletion of unsold batches; confirm product intent when Orders module and UI are added.
  - No delete audit history; no indexes on `batches.status`/`operatorId` yet.
  - No automated test files committed; verification used a temporary script removed afterward.
- **Suggested commit message:** `feat(server): add harvest batch delete API with ownership and sold-stock protection`
- **Recommended next phase:** update the client Add Batch form to the final payload, build the operator My Batches page with edit/status/delete actions, then implement the Orders module with confirmed-order delete guard, batch-order synchronization, atomic stock decrement, and Stripe payments.

### Phase FS04.6.1 — Add Harvest Batch Form (complete)

- Moved the verified-operator Add Batch page to `/dashboard/operator/add-batch` and updated the operator dashboard and sidebar links. The page passes the authenticated operator name, email, and farm name to the form as read-only fields.
- The form uses HeroUI, React Icons, Tailwind, the shared district list, and the existing image validator. It loads active crops with loading, empty, and retry states.
- Check form displays inline validation without a create request. Total kg, price per kg, and minimum order kg must be positive, minimum order kg cannot exceed total kg, and delivery charge can be zero. Image handling is local file selection and validation. Create Batch stays disabled until FS04.6.3.
- Verification included targeted ESLint, TypeScript after refreshing Next.js route types, and headless Edge at 360 px and 1200 px using fixture operator details and a mocked active-crops response. Checked read-only fields, responsive columns, crop options, inline errors, and disabled creation. The running client redirected a signed-out request to login. The authenticated role and verification branches were reviewed in code.
- Suggested commit message is `feat(operator): complete harvest batch form UI`. Image upload and create API integration are follow-up work.

### Phase FS04.6.2 — Harvest Batch Image Upload (complete)

- The shared `POST /api/uploads/image` route uses `getCurrentUser()` to allow admins and verified operators. It retains the existing multipart request, file rules, and `201 { url }` response used by Add/Edit Crop. The ImgBB key is read in the Next.js server route.
- The Add Batch form reuses `validateImageFile` and keeps an object URL preview for the selected image. Replacing or removing the file releases the previous URL. The selection holds a deferred `uploadImage` call for FS04.6.3. Check form and image selection make no upload or batch-create requests.
- Targeted ESLint, TypeScript, and `git diff --check` passed. The running route returned 401 for a signed-out request. An in-memory handler test with mocked users and ImgBB covered 401, 403, invalid files, missing server configuration, and successful admin/verified-operator uploads through the existing helper. Headless Edge verified preview, replacement, removal, object URL cleanup, invalid-file feedback, and disabled creation. No live ImgBB call was made.
- Suggested commit message is `feat(operator): prepare harvest batch image uploads`. FS04.6.3 will call the deferred upload on valid submission and pass the resulting URL to `POST /batches`.

### Phase FS04.6.3 — Add Batch API Integration (complete)

- Create Batch validates all fields, uploads the selected image using the shared helper, and sends the ten accepted fields to `POST /batches` through `apiFetch`. A submission guard and disabled controls prevent repeat requests while saving. Success shows a HeroUI toast and resets the form. Errors show the API or upload message and preserve the input and image preview.
- Headless Edge against the running client, Express API, MongoDB, and ImgBB verified live active-crop loading, upload and creation responses, zero delivery charge, success toast and reset, and a single create request for two immediate submit events. It also verified blank-field validation, a simulated upload failure, a real inactive-crop rejection with form values preserved, and denial after the operator lost verification.
- Verified the database row had `status: "open"`, `availableKg = totalKg`, the authenticated operator and crop snapshots, and a server-generated creation timestamp. The requests contained only the accepted fields. Temporary MongoDB test records were removed.
- Targeted ESLint, TypeScript, `npm run build`, and `git diff --check` passed.
- Remaining limitation. If image upload succeeds and batch creation fails, retrying uploads the image again. ImgBB test images and images from failed creates are not deleted automatically.
- Suggested commit message is `feat(operator): submit harvest batches`. The operator My Batches UI remains pending.

### Phases FS04.7 and FS04.8 — My Batches and Edit Batch (complete)

- Added `/dashboard/operator/my-batches` and enabled the operator sidebar link for verified and unverified operators. The responsive HeroUI table reads owned batches from `GET /batches/my-batches` and includes status chips, loading, error/retry, and empty states.
- The prefilled HeroUI edit modal allows open batches only. It sends changed editable fields through `PATCH /batches/:id`, validates total stock against sold stock and minimum order against total stock, and permits an existing harvest date to remain when other fields change. Crop and operator data are excluded from updates.
- Verified operators can preview and upload an optional replacement image through the shared ImgBB helper. Saving prevents duplicate submissions, preserves form values on failure, shows a toast, and refreshes the table on success.
- Targeted ESLint, TypeScript, and a live smoke test passed. The smoke test covered owned listing, disabled editing for a delivered batch, prefill, sold-stock validation, API rejection after a status change, values preserved after rejection, image replacement, persisted stock and identity fields, table refresh, and unverified listing and text edits. Temporary MongoDB fixtures were removed.
- Delete, Update Status, and View Orders remain disabled. The existing list API returns all owned batches without pagination. A failed edit after successful upload can leave an unused image on ImgBB. The server-side stock concurrency limitation recorded in FS04.5.1 still applies.
- Suggested commit message is `feat(operator): list and edit harvest batches`.

### Phases FS04.9 and FS04.10 — Batch Actions and Final Review (complete)

- My Batches uses HeroUI confirmation dialogs for Delete and Update Status. Delete calls `DELETE /batches/:id` and is disabled when any stock has sold. Update Status sends only `status` to `PATCH /batches/:id/status` and offers `open → dispatched`, `open → cancelled`, or `dispatched → delivered` according to the current batch status. Delivered and cancelled batches have Update Status disabled.
- Both dialogs block duplicate confirmation and dismissal during a request, keep the dialog open and show the server message on failure, and show a success toast and refresh the table on success.
- Targeted ESLint and TypeScript passed. A live smoke test of the new actions covered the three transitions, final-status and sold-stock restrictions, disabled View Orders, dismissal without a request, loading and the duplicate-submit guard, successful deletion, and a stale-stock 409 with the dialog retained. Temporary MongoDB records were removed.
- The final review reused the verified creation, upload, listing, and editing results from FS04.6.3–FS04.8. View Orders remains disabled. Batch order pages, confirmed-order deletion protection, order-status synchronization, Stripe refunds, and concurrency-safe stock editing remain pending. Operator overview aggregation and list pagination also remain pending.
- Suggested commit message is `feat(operator): confirm harvest batch status and deletion`.

### FS05 and FS06 — Public Harvest Batch APIs (backend complete)

- The existing batch router exposes `GET /batches`, `GET /batches/:id`, and `GET /batches/latest` without authentication or an `/api` prefix. The static routes are registered ahead of the ID route. Protected operator route handlers and authorization are unchanged.
- Listing returns open batches including sold-out batches. MongoDB handles case-insensitive literal search in title or crop name, category and district filters, and the frontend's four sort keys. The API validates parameters, uses nine records per page, clamps pages beyond the last match, and returns `{ batches, total, page, totalPages, perPage }`.
- Details return an open batch or 400 for a malformed ID and 404 for a missing or non-open batch. The Home endpoint returns up to six newest open batches with positive stock. Public projections omit the internal operator ID and email.
- `node --check` passed on the three changed server files. An isolated Express instance against MongoDB verified result filtering and sorting, literal search, pagination, invalid parameters and IDs, sold-out visibility, Home preview, public field projection, and signed-out rejection on existing protected operator routes. Temporary batch fixtures were removed.
- Frontend integration, the coordinated `/api` prefix migration, and public query indexes remain pending. Literal substring search and offset pagination may be expensive as the collection grows.
- Suggested commit message is `feat(batches): add public harvest batch APIs`.

### FS05 and FS06 — Public Harvest Batch Frontend Integration (complete)

- The listing requests `GET /batches` without auth, uses server counts and pages, and preserves the existing animated grid and URL controls. Search, filters, and sort reset pagination. Superseded requests are cancelled and the grid has loading, retry, and empty states.
- Details fetch `GET /batches/:id` on the server and display the full batch information, stock progress, and farm/operator summary. Invalid or unavailable batches use `notFound()`. The pre-order CTA uses the current user, status, stock, and harvest date. Eligible signed-out visitors retain the detail URL through login. Eligible signed-in buyers see a disabled CTA pending the Orders form.
- Home renders live `GET /batches/latest` results through the shared animated card. The replaced public batch mock files were removed. Backend code was untouched.
- Targeted ESLint, TypeScript, `npm run build`, and a live browser smoke test passed. The smoke test covered listing pagination, URL search, sort and filter resets, sold-out visibility, empty/error/retry, six Home cards, details, not-found, login return URLs, and buyer/operator/sold-out/expired eligibility. Temporary fixtures were removed. The production build required network access for the existing Google Fonts.
- The pre-order form, Orders, payments, the coordinated `/api` prefix migration, and public query indexes remain pending.

### FS07 — Order Model and Pre-order APIs (backend complete)

- The `orders` module defines the order schema and serves authenticated buyers through `POST /orders`, `GET /orders/my-orders`, and `GET /orders/:id`. The server uses the authenticated buyer ID for ownership and stores buyer and batch snapshots. It validates the batch and delivery fields, computes the total from stored pricing, and creates a `pending`/`unpaid` order with a unique transaction ID. Order creation leaves stock unchanged.
- Batch deletion preserves the sold-stock guard and also blocks any linked order. MongoDB transactions couple order insertion with the internal batch revision increment. Deletion matches the revision read before checking orders. Production MongoDB must support transactions through a replica set or sharded cluster. Startup initializes the order transaction ID, batch, and buyer history indexes.
- Syntax checks and live MongoDB API checks passed for buyer-only access, ownership, invalid input, pricing and identity spoofing resistance, unchanged stock, pending/confirmed order deletion protection, and the order-create/delete race. Temporary fixtures were removed.
- Pending orders do not reserve stock and may compete for the same stock. FS08 still needs Stripe verification, payment records, atomic stock deduction, concurrency-safe batch editing, order-status synchronization, and refunds. Client order forms and views remain pending.

### FS07 — Pre-order Form and Order Integration (frontend complete)

- Batch Details opens a responsive HeroUI form for eligible authenticated buyers and preserves the guest login return URL and eligibility restrictions. The form prefills contact and delivery fields, displays buyer identity read-only, validates whole kilograms against stock and minimum order, and shows an estimated BDT total.
- The form sends only batch ID, quantity, buyer phone, delivery district, and delivery address to `POST /orders`. It guards duplicate submissions, shows success and error toasts, and preserves inputs after failure. Confirmation uses the saved order's quantity, pricing, total, and statuses. Pay Now remains disabled for FS08.
- Targeted ESLint, TypeScript, and a live browser smoke test passed. The smoke test verified prefill, invalid quantity, the price estimate, recovery after a simulated failure, duplicate prevention, a real saved order, and unchanged stock. Temporary records were removed. Buyer order history and Stripe payments remain pending.


### FS08 ? Stripe Payment and Atomic Stock Management (backend complete)

- Configure server-only `STRIPE_SECRET_KEY=sk_test_...`, `STRIPE_WEBHOOK_SECRET=whsec_...`, and `STRIPE_RETURN_BASE_URL` (the Express HTTPS base URL, or `http://localhost:5000` locally). Use a Stripe sandbox account that can present BDT on cards. Stripe represents BDT with two decimal places. Local testing can use Stripe CLI to forward to `http://localhost:5000/payments/webhook` with the CLI signing secret. Register the deployed HTTPS endpoint with its own signing secret. Subscribe to `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `checkout.session.expired`, `refund.created`, `refund.updated`, and `refund.failed`.
- Buyer-only `POST /payments/checkout/:orderId` returns `{ url }`. `POST /payments/checkout/:orderId/cancel` expires an open session. GET `/payments/return` and `/payments/cancelled` are informational. One payable session per order is enforced with a unique payment record and stable Stripe idempotency key. A terminal attempt requires a new pre-order.
- Raw-body signature verification and retrieved Stripe Checkout and PaymentIntent data determine fulfillment. A MongoDB transaction records the payment, conditionally deducts stock, and confirms the order or queues its refund. Batch edits and batch/order status synchronization use transactions. Cancelling an open batch queues refunds for its confirmed paid orders. Existing ownership and deletion protections remain in force.
- The refund worker retries durably with Stripe idempotency. It records confirmed success as `refunded`. Failed refunds and ambiguous attempts past the safe retry window require operator review. MongoDB must support transactions and the server must run for refund polling.
- Syntax checks and smoke tests passed using live MongoDB and mocked Stripe SDK requests with SDK-signed webhook payloads. Tested authorization, stored pricing, amount mismatch rejection, repeated and concurrent fulfillment, concurrent editing, status synchronization, cancellation, expiry, failure, and refund outcomes. Temporary fixtures were removed. No live Stripe sandbox credentials or webhook secret were configured, so live Checkout and refunds were unverified.
- Client Pay Now, payment result/history screens, and live sandbox verification remain pending. A previously issued Checkout URL can still receive payment after batch eligibility changes. These charges are refunded after verification.


### FS08 ? Hosted Checkout and Payment Results (assignment integration complete)

- Pay Now opens the Stripe-hosted URL from the existing buyer-only Checkout API. Stripe returns via the configured Express base and redirects to the client payment pages. The pages read buyer-owned, server-verified attempt and order status and show the batch, quantity, BDT amount, and transaction ID. My Orders provides a destination and a way back to payment status.
- Multiple attempts retain separate payment records. A partial unique index restricts each order to one pending or valid attempt. Startup replaces the old one-attempt index after it installs the stricter active-payment index. Successful fulfillment still uses the existing transaction, stock deduction, order synchronization, and refund flow.
- Sandbox events must match a KrishiHaat payment's stored Session ID. Foreign metadata is ignored. Refund events are scoped to KrishiHaat and checked against the recorded PaymentIntent. No Stripe CLI or new packages were installed. Express no longer depends on Next or Stripe.js.
- The essential mocked-Stripe test exercised cancellation, concurrent retry, preserved attempt history, unknown Checkout events, buyer-owned result lookup, server reconciliation, replay protection, atomic stock, and return redirects with live MongoDB.
- Deployment must configure `STRIPE_SECRET_KEY`, the KrishiHaat endpoint's `STRIPE_WEBHOOK_SECRET`, `STRIPE_RETURN_BASE_URL` (Express) and `CLIENT_URL` (Next.js). Webhook setup and real Stripe sandbox testing are deferred to deployment.

### FS09 — User Dashboard (complete)

- `GET /orders/stats` and `GET /payments/my` are buyer-only MongoDB aggregations. The former reports real order counts, paid kilograms, and valid payment totals. The latter returns terminal payment attempts through buyer-owned orders. My Orders and Order Details reuse the existing protected API.
- The dashboard includes four statistics, order cards on mobile, responsive tables, status filters and badges, eligible Pay Now or Retry, and a Payment History sidebar link.
- Local development can use a Stripe test key without a webhook secret. The authenticated return status endpoint retrieves only the stored Session for the buyer's order and reuses the existing verified fulfillment transaction. Webhook signature verification still requires the signing secret, and production Checkout still requires both secrets.
- Targeted ESLint, TypeScript, and MongoDB smoke tests with mocked Stripe passed for ownership, aggregation totals, eligibility, missing-secret webhook rejection, amount mismatch rejection, and concurrent return fulfillment. Live Stripe testing remains deferred to deployment.

### FS10 — Operator Dashboard (complete)

- Operator-only `GET /operator/stats` aggregates owned batches, open batches, orders, sold kilograms, and gross revenue from VALID payments. Sold stock is calculated as total minus available stock.
- `GET /batches/:id/orders` checks ownership and returns the batch summary and required order and delivery fields. Verified and unverified operators can read owned data. The verification warning, verified-only creation, and status synchronization remain in place.
- The operator overview uses real metrics. My Batches links to the responsive Batch Orders table with stock and revenue summary, status badges, and loading, error, and empty states.
- A live MongoDB smoke test verified operator-only access, ownership isolation, unverified access and creation restrictions, VALID-only revenue, empty batches, and status synchronization. Temporary fixtures were removed.

### FS11 — Admin Dashboard (complete)

- `GET /admin/stats` uses MongoDB aggregation for total accounts, operator and pending verification counts, total batches, VALID-only gross revenue, and six UTC monthly order counts. The admin overview shows those metrics and a CSS bar chart with labeled values.
- `GET /admin/batches` returns a read-only batch list, and `GET /admin/payments` returns terminal transactions and gross VALID revenue. Both support the assignment's server-side status filter and use the existing admin middleware. Revenue does not change when the transactions filter changes.
- All Batches and Transactions have enabled sidebar links, responsive HeroUI tables, loading, error, and empty states. Manage Crops, Manage Users, and payment processing were preserved. No chart package was needed.
- A live MongoDB smoke test verified admin-only access, monthly order counts, VALID-only revenue, stock calculations, filters, and the existing Manage Users endpoint. Temporary fixtures were removed.

### FS12 — Profile Management and Registration Enhancement (complete)

- Buyer and operator signup support an optional photo preview and removal. The shared ImgBB helper uploads the photo only after signup creates an authenticated session. The profile upload purpose allows signed-in accounts without changing the default crop and batch permissions. If upload fails, the account is retained and the user can retry from My Profile.
- My Profile reuses BetterAuth self-updates for all roles. Email, role, and verification cannot be changed through the profile form. Server checks validate profile inputs and operator-only farm names. Existing Google authentication and photo handling remain in place.
- Navbar, Dashboard top bar, and My Profile share a HeroUI avatar with photo, initials, and icon fallback. Profile save refreshes the JWT and server-rendered dashboard data.
- Targeted ESLint, TypeScript, and a live smoke test passed for signup with and without an image, authenticated ImgBB upload, protected fields, profile save, and immediate name and initials in the Dashboard and Navbar. Temporary MongoDB accounts were removed. The ImgBB test image and the existing Google OAuth end-to-end verification remain outside this phase's cleanup and checks.

### FS13 — Gemini AI Assistant Integration (complete)

- Buyer-only `POST /ai/chat` uses the installed `@google/genai` SDK with `gemini-3.1-flash-lite` by default. `GEMINI_API_KEY` is required on Express and `GEMINI_MODEL` is optional. The configured key's model catalogue listed the default Flash model.
- Gemini uses recent conversation turns and real crop and batch context to interpret preferences and answer general platform questions. For discovery, MongoDB applies the inferred filters and supplies all displayed batch names, prices, and stock. Results are limited to five eligible batches. No chat data is persisted.
- The navbar's existing AI Assistant page now connects to Express, with buyer sign-in guidance, duplicate-submit protection, loading, and retryable errors. The README and Express environment template document setup.
- One live Gemini API check through Express passed with MongoDB fixtures, verifying matching district, budget, quantity, and exclusion of the over-budget batch. The same smoke test verified unauthenticated, wrong-role, and invalid-history rejection. Temporary fixtures were removed.
- Targeted ESLint, TypeScript, server syntax checks, and `git diff --check` passed.

### FS14 — Final Assignment Review

- The original Assignment-10_CAT_0008 brief is authoritative. The final audit table in PROJECT_REQUIREMENTS.md supersedes historical phase notes. Optional features were excluded.
- Closed mandatory gaps in authenticated page redirects, verified batch writes, public closed-batch details, payment initiation and outcome handling, checkout cancellation, batch sold totals, custom 404, loading UI, environment setup and README.
- Next.js production build, TypeScript, targeted ESLint and Express syntax checks passed. A focused HTTP/MongoDB smoke test using mocked Stripe verified the four challenges, trusted pricing, duplicate/concurrent fulfillment, payment retries, status synchronization and refunds.
- Git history clears the minimums with 35 client and 21 server non-merge commits. No commits or deployments were made in FS14.
- Remaining submission work is deployment, required seed data, working examiner accounts and live URLs, Google OAuth and live Stripe sandbox verification. Configure Express Stripe webhooks and production return URLs, BetterAuth trusted origins and server CORS on deployment.

### FS14 follow-up — Homepage prerender

- `src/components/home/open-batches.tsx` calls Next.js `io()` inside the existing Suspense boundary before loading the latest batches.
- The local development homepage returned 200 with live batch cards and no prerender error in the response. Targeted ESLint, TypeScript and the production build passed.

### Final UI polish

- Improved contrast, text size and spacing in the public pages and dashboard components while preserving existing layouts and actions.
- My Profile uses the shared photo picker with a centered 128–144px HeroUI avatar and photo controls underneath. Photo selection, validation, removal and saving use the existing behavior.
- The production build and TypeScript passed. Targeted ESLint had no errors and reported one existing unused suppression in the homepage hero. Full device verification remains manual.

### Logout and button cursors

- The dashboard and public profile menus use a single HeroUI trigger each. Logout loading starts only in the logout action and resets on every outcome. Registration loading remains local to the registration form.
- Shared cursor rules cover interactive and disabled controls.
- Browser smoke verified buyer registration, the first dashboard and public menu labels, and dashboard logout with a delayed sign-out response. Operator and admin use the same topbar. Targeted ESLint and the production build with TypeScript passed.

### Global UI contrast

- Separated HeroUI's muted text from the app's muted surfaces. Set readable shared field, accent, default action, status and focus colors, and reused the field border and focus tokens on native controls.
- Verified the rendered Add Crop modal on desktop and at 390px, including contrast, focus and the category dropdown. Targeted ESLint, the production build with TypeScript and the whitespace check passed.

### Operator verification UI

- Reused the same amber warning on the operator overview and Add Batch page. Sidebar and overview links remain available while approval is pending.
- A temporary operator confirmed the warning-only state and then the verified form entry. Targeted ESLint and TypeScript passed.

### Login and registration form reset

- The auth forms use native inputs without persisted credentials. They reset native values and local UI controls once BetterAuth accepts the credentials. Registration also clears the optional photo picker and preserves the pending upload in the submit handler.
- The successful email flows replace the form route while preserving their destination. A clean-browser smoke test verified signup, login, logout and empty reopened forms. Browser-managed autofill remains enabled.

### Manage Crops UI polish

- Added a responsive crop summary derived from the existing list and styled the Add Crop button white with a green hover state. The existing mutation callbacks refresh the counts. Targeted ESLint and the whitespace check passed.

### My Batches action styles

- Added consistent sizing and wrapping for the outlined Edit, amber Update Status, green View Orders, and red Delete actions. Existing handlers, modals and availability rules are unchanged. Targeted ESLint and the whitespace check passed.

### Stripe Checkout compatibility

- Stripe rejected the legacy Checkout payment method parameter. Checkout now sends `allowed_payment_method_types`. If an old idempotency key conflicts, the service first tries to recover the legacy result and uses a versioned key only when Stripe rejects the old parameter.
- The real sandbox API created and retrieved the reported order's card-only Checkout Session for 130000 BDT minor units, with correct local return URLs and no webhook secret. Repeating the checkout reused the session. Server syntax and whitespace checks passed. No test card was charged.

### OPT01 — Paid order PDF invoices

- My Orders shows Download Invoice for paid orders and checks the current payment status from the existing owned order details endpoint before generating the file.
- The approved client PDF renderer uses stored order amounts and embeds an open-license Bengali font for mixed-language order details.
- A browser smoke test downloaded and rendered a one-page invoice for a paid fixture and confirmed the action was absent for an unpaid fixture.

### AI Assistant navbar badge

- Added the same decorative AI pill to the desktop and mobile navbar links while retaining their existing labels and active states.

### OPT02 — Public language toggle

- Added one shared context and Bangla dictionary for the main public UI. English is the server and hydration default. The browser preference is read per consumer so streamed content hydrates correctly.
- Browser checks covered language switching, refresh persistence, mobile layout, live search, sort and pagination, unchanged batch text, and the AI and preorder login return links.
- An authenticated buyer smoke test checked the translated preorder form, existing profile values, Bengali AI suggestions and the English dashboard. Targeted ESLint, the production build with TypeScript and the whitespace check passed.

### Vercel MongoDB readiness

- The deployed Express app bypassed local initialization in `index.js`. Database-dependent routes now await a shared connection and the existing index initialization, including authenticated reads, public listings, health and verified Stripe callbacks.
- The existing deployment reported `database: false` and public listing HTTP 503 before the fix. The exported app was tested locally against MongoDB for cold and warm requests. The deployment still needs to be updated and rechecked.

- Follow-up confirmed that GitHub `main` still pointed to `15afa3a` while the database readiness fix was local at `9e15be0`. The exported app succeeded under production settings without executing `index.js`. Connection and index initialization failures now log only the stage, error type, and safe driver code.
