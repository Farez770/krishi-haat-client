# KrishiHaat — Project Requirements Checklist

**Assignment:** 10 · **Category:** 0008 · **Project:** KrishiHaat — Farm-to-Home Harvest Pre-Order Platform
**Marks:** 60 total (Main 50 + Challenge 10)
**Reference live demo in the assignment document:** https://krishihaat.vercel.app

This file is the single source of truth for **every** requirement in the assignment document. It is a
working checklist, not a marketing document.

---

## ⚠ Permanent project deviations (approved)

1. **Stripe replaces SSLCommerz.** The assignment team replaced SSLCommerz because it is unavailable.
   Every payment requirement below must be implemented with **Stripe (sandbox/test mode)**.
   Do **not** add SSLCommerz code, environment variables, URLs, or documentation.
   Where the original text says `SSLCommerz`, read `Stripe`.
2. **Gemini API key stays on the Express server only.** It must never be exposed to the client bundle
   or to a `NEXT_PUBLIC_` variable.

---

## Status legend

| Marker | Meaning |
|---|---|
| `[x]` | Completed **and verified** (code reviewed / tested / build passed) |
| `[~]` | Partially completed — some required behaviour is missing or only mocked |
| `[ ]` | Not started |
| `[!]` | Deviation or decision needed (current implementation does not match the requirement) |

**Last status review:** 2026-12-21 (updated after Phase FS03.7 final review — Admin User Management complete: old pending-operator verification UI removed from `/dashboard/admin` and replaced by a short pointer card linking to `/dashboard/admin/users`; legacy `GET /admin/operators/pending` and `PATCH /admin/operators/:id/verify` endpoints removed because no consumers remained; new Manage Users page and `/admin/users` APIs unchanged; verified 15/15 checks).
Statuses must be re-verified before being changed.

---

# 1. Submission & Marking Gates

These are hard requirements. Missing any of them can cost all marks.

- `[ ]` Project name, purpose, live URL, admin credentials, key features, and npm packages documented in `README.md`
  — **currently `README.md` is still the default `create-next-app` file**
- `[ ]` At least **20 meaningful client commits** with descriptive messages (current: **17**)
- `[ ]` At least **12 meaningful server commits** with descriptive messages (current: **7**)
- `[~]` Frontend configuration keys in **`.env.local`** (current: `.env` only)
- `[~]` MongoDB / BetterAuth / JWT / Stripe / Gemini credentials in server `.env` (exists; Stripe + Gemini not added yet)
- `[x]` Server environment validation (FS01.2.1, verified): `MONGODB_URL`, `PORT`, `CLIENT_URL`, `BETTER_AUTH_URL` are validated at startup; valid explicit URLs are required in production; safe localhost defaults remain in development; the server exits non-zero without listening if config is invalid or the initial MongoDB connection fails
- `[!]` `GEMINI_API_KEY` currently exists in the **client** `.env` and is unused by client code → remove from client, keep on server only
- `[~]` `.env.example` was ignored by Git in both repos. Server fixed in FS01.2.1 (`.env.example` is now trackable with safe placeholders; `.env` and `.env.*` stay ignored). Client `.env.example` is still ignored
- `[~]` Modular server pattern (route + controller + service + model per feature) — done for `admin`, `batches`, `crops`; `orders`, `payments`, `ai` modules still needed
- `[~]` Design must be original and not resemble module/conceptual/assignment projects (own design exists; similarity cannot be verified here)
- `[ ]` Deployment must be fully working (client + server) with no CORS / 404 / 504 errors

---

# 2. Tech Stack

| Area | Required | Status |
|---|---|---|
| Frontend | Next.js App Router | `[x]` Next.js 16.5.3 |
| UI | HeroUI / DaisyUI / shadcn/ui | `[x]` HeroUI v3 + shadcn/ui (Base UI) |
| Language | TypeScript / JavaScript | `[x]` TypeScript |
| Animation | Motion (framer-motion) | `[x]` installed and used on hero + cards |
| Auth | BetterAuth + MongoDB adapter | `[x]` |
| AuthZ | JWT + role-based auth | `[x]` `jose` + BetterAuth JWT plugin |
| Backend | Node.js, Express (modular), MongoDB + Mongoose | `[x]` Express 5 + Mongoose 9 |
| Payment | ~~SSLCommerz~~ → **Stripe** | `[ ]` not installed / not implemented |
| AI | Google Gemini API | `[ ]` not installed / not implemented |

---

# 3. Database Architecture — exactly 5 collections

> BetterAuth's `user` collection **is** our `users` collection. BetterAuth's auto-created
> `session`, `account`, `verification` (and `jwks`) collections are **not** counted in the 5.
> Each of the 5 must have a Mongoose model inside its own feature module.

## 3.1 `users` — `[~]` (model + admin list/verify/unverify APIs + Manage Users table UI + role filter + verification modal done; profile update still pending)

| Field | Type | Requirement | Status |
|---|---|---|---|
| `_id` | ObjectId | auto | `[x]` |
| `name`, `email`, `image` | String | basic profile (image via ImgBB or any host) | `[~]` image field exists, no upload flow |
| `role` | String | `user` \| `operator` \| `admin`, default `user` | `[x]` |
| `phone` | String | contact number | `[x]` |
| `district` | String | one of the 64 districts | `[x]` |
| `address` | String | delivery address / farm address | `[x]` |
| `farmName` | String | operators only | `[x]` |
| `isVerified` | Boolean | operators only, default `false`, admin sets `true` | `[x]` |
| `createdAt` | Date | creation time | `[x]` |

- `[x]` Model file: `krishi-haat-server/src/modules/users/user.model.js` (collection `user`, `versionKey: false`, `autoIndex: false`)
- `[x]` Backend user-management APIs: `GET /admin/users` (FS03.2, 58/58 checks) — admin-only; all users sorted newest `createdAt`; optional `?role=user|operator|admin` (`400` for invalid filters); safe fields only; legacy missing role → `user` and missing `isVerified` → `false` including role filtering; returns `[]` when none match. `PATCH /admin/users/:id/verify` and `PATCH /admin/users/:id/unverify` (FS03.3, 55/55 checks) — admin-only via one shared helper; operator accounts only (`400` invalid id, `404` missing/non-operator); updates only `isVerified`; repeated calls idempotent; safe 10-field response (`{ message, operator }`). Legacy `GET /admin/operators/pending` and `PATCH /admin/operators/:id/verify` endpoints (and their controller/service code) removed in FS03.7 after the old admin-overview UI was deleted and no consumers remained. Manage Users page UI table/states done in FS03.4 (51/51 checks), role filter UI added in FS03.5 (16/16 checks), and Verify/Unverify actions wired through one reusable HeroUI confirmation modal in FS03.6 (16/16 checks: loading, duplicate-submit guard, toasts, table refresh preserving the selected role filter, modal stays open on failure); FS03.7 final review completed. BetterAuth hooks block client-side role/isVerified changes; `user` documents hold no password hashes
- `[!]` No profile-update endpoint yet (needed by `/dashboard/profile`)
- `[!]` No user profile image-upload flow yet (a server-side crop image upload route via ImgBB was added in FS02.6.2: `POST /api/uploads/image`, admin-only)

## 3.2 `crops` — `[x]` model + CRUD APIs complete (FS02.3)

| Field | Type | Requirement | Status |
|---|---|---|---|
| `_id` | ObjectId | auto (Mongoose ObjectId) | `[x]` |
| `name` | String | unique, required, trimmed, e.g. "Himsagar Mango" | `[x]` |
| `category` | String | required, enum: `Fruit` \| `Vegetable` \| `Rice & Grain` \| `Fish` \| `Honey & Dairy` \| `Spice` | `[x]` |
| `image` | String | required crop image URL | `[x]` |
| `season` | String | required, trimmed, e.g. "May to July" | `[x]` |
| `description` | String | required, trimmed short description | `[x]` |
| `isActive` | Boolean | default `true`; inactive crops cannot be used for new batches | `[x]` |
| `createdAt` | Date | default `Date.now` | `[x]` |

- `[x]` Model `modules/crops/crop.model.js` (collection `crops`, `versionKey: false`, `autoIndex: false`; verified FS02.1)
- `[x]` Unique index on `name` — declared in schema (`unique: true`) and created safely with the exported `ensureCropIndexes()` helper (idempotent `createIndex({ name: 1 }, { unique: true })`; requires DB connection; never drops indexes). Verified in MongoDB: `crops` collection has `name_1` unique index; collection has 0 documents after test cleanup (no seed data yet)
- `[x]` CRUD APIs `modules/crops/crop.route.js`, `crop.controller.js`, `crop.service.js` (create/read verified FS02.2; update/delete/public list verified FS02.3):
  - `POST /crops` — `verifyToken` + `verifyAdmin`, `201 { message: "Crop created successfully.", crop }`; new crops active by default; required fields trimmed and validated; image must be absolute `http(s)` URL; duplicate name → `409 "A crop with this name already exists."` (pre-check + unique-index error `11000` catch)
  - `GET /crops` — **Public** (no token), returns only active crops sorted by name
  - `GET /crops/all` — `verifyToken` + `verifyAdmin`, returns all crops (including inactive) sorted by name
  - `GET /crops/active` — preserved endpoint: `verifyToken` + `verifyVerifiedOperatorOrAdmin` middleware (`src/middleware/verifyVerifiedOperatorOrAdmin.js`), returns only `isActive: true` crops sorted by name; buyers/unverified operators → `403`
  - `PATCH /crops/:id` — `verifyToken` + `verifyAdmin`, `200 { message: "Crop updated successfully.", crop }`; validates ObjectId (`400 "Invalid crop id."`), crop exists (`404 "Crop not found."`), only allowed fields `name`, `category`, `image`, `season`, `description`, `isActive` (unknown fields → `400`), at least one field required, same field validation as create, duplicate name → `409`; `isActive` activates/deactivates the crop; renaming updates legacy batches' `cropName`
  - `DELETE /crops/:id` — `verifyToken` + `verifyAdmin`, `200 { message: "Crop deleted successfully." }`; validates ObjectId (`400`) and existence (`404`); blocked with `409 "This crop cannot be deleted because one or more batches are using it."` when any batch references the crop by `cropId` (ObjectId or string) or by legacy `cropName`
- `[x]` Startup wiring: `ensureCropIndexes()` runs after the initial MongoDB connection and before `app.listen(...)` in `krishi-haat-server/index.js`; if it fails, the server logs the error type, disconnects, exits non-zero, and does not listen
- `[x]` Admin crop management UI (`/dashboard/admin/crops`) — FS02.5 implemented the read-only list UI (real `GET /crops/all` data, HeroUI Table + Active/Inactive Chips, loading/error/empty states); FS02.6.1/FS02.6.2 wired Add Crop fully (image validation, server-side ImgBB upload, `POST /crops`, toasts, reset+close+refresh); FS02.7.1 enabled Edit Crop (HeroUI Modal prefilled from crop, current image display, optional replacement upload, `PATCH /crops/:id` via `apiFetch`, validation, loading/duplicate-submit guard, toasts, close+refresh on success, preserve values on failure); FS02.7.2 enabled Activate/Deactivate through one reusable HeroUI confirmation modal (`PATCH /crops/:id` with `{ isActive: !crop.isActive }`, loading/duplicate guard, success/error toasts, close+refresh on success, cancel sends no request); FS02.7.3 enabled Delete through a HeroUI confirmation modal with permanent-deletion warning (`DELETE /crops/:id`, loading/duplicate guard, success toast + close + refresh, server error toast including 409 when a batch uses the crop, cancel sends no request)
- `[x]` Crop image upload endpoint — `POST /api/uploads/image` (Next.js server route in `src/app/api/uploads/image/route.ts`, admin-only via `getCurrentUser()`, server-only `IMGBB_API_KEY`, JPG/PNG/WebP max 5 MB, returns `201 { url }`), wired into Add/Edit Crop modals via `src/lib/upload-image.ts` (verified FS02.6.2/FS02.7.1). Note: remote ImgBB images are not deleted when a crop is deleted or replaced

## 3.3 `batches` — `[~]` transitional schema only

**Current model:** `krishi-haat-server/src/modules/batches/batch.model.js`
(cropName, category, quantity, unit, price, harvestDate, operatorId **String**, operatorName, farmName, district, status, createdAt)

Required final fields:

| Field | Type | Requirement | Status |
|---|---|---|---|
| `_id` | ObjectId | auto | `[x]` |
| `cropId` | ObjectId | reference to `crops` | `[ ]` |
| `cropName`, `category` | String | copied from crop | `[~]` present but not copied from a crop |
| `title` | String | e.g. "Rajshahi Himsagar Mango, early harvest" | `[ ]` |
| `description` | String | farm, quality, packing details | `[ ]` |
| `image` | String | batch image URL | `[ ]` |
| `district` | String | growing district | `[x]` |
| `harvestDate` | Date | orders close on this date | `[x]` |
| `totalKg` | Number | total kg offered | `[!]` currently `quantity` |
| `availableKg` | Number | starts = `totalKg`, decreases after validated payment | `[ ]` |
| `pricePerKg` | Number | BDT per kg | `[!]` currently `price` |
| `minOrderKg` | Number | smallest allowed order | `[ ]` |
| `deliveryCharge` | Number | flat BDT per order | `[ ]` |
| `status` | String | `open` \| `dispatched` \| `delivered` \| `cancelled`, default `open` | `[x]` |
| `operatorName`, `operatorEmail`, `farmName` | String | copied from logged-in operator | `[~]` `operatorEmail` missing |
| `operatorId` | ObjectId | should reference the operator user | `[!]` stored as String |
| `createdAt` | Date | creation time | `[x]` |

- `[!]` Final schema must be introduced without breaking existing documents/IDs
- `[ ]` Migration/back-compat plan for existing `batches` documents

**Reference-integrity checks remaining for the final Batch implementation (recorded during FS02.3, re-confirmed in FS02.9 final crop review):**

- `[ ]` Add `cropId` (ObjectId ref `crops`) to the final Batch Mongoose schema — crop delete/rename currently queries the raw `cropId` field (works in MongoDB, but it is not yet declared in `batch.model.js`)
- `[ ]` On batch creation, load the selected crop by `cropId` from MongoDB; reject missing or inactive crops; copy `cropName` and `category` from the stored crop (never trust client input) — this enforces the "inactive crops cannot be used for new batches" rule
- `[ ]` Always set `cropId` on new batches; backfill or migrate legacy batches that only have `cropName` (crop delete protection already checks both `cropId` and legacy `cropName`)
- `[ ]` Decide whether renaming a crop should also refresh copied `cropName` on `cropId`-linked batches (currently only legacy batches without `cropId` are updated on rename), and whether changing a crop `category` should refresh copied batch categories
- `[ ]` Consider indexes on `batches.cropId` and `batches.cropName` when finalizing the Batch schema (`autoIndex` is off globally)
- `[ ]` Crop update then legacy-batch rename sync are sequential (no transaction); if the second step fails, the crop is renamed while legacy batch names stay old — review when final Batch work adds transactions or migration

## 3.4 `orders` — `[ ]` not started

| Field | Type | Requirement |
|---|---|---|
| `_id` | ObjectId | auto |
| `batchId` | ObjectId | reference to `batches` |
| `batchTitle`, `cropName`, `image`, `harvestDate` | Mixed | copied from batch |
| `operatorEmail`, `farmName` | String | copied from batch |
| `buyerName`, `buyerEmail` | String | from logged-in user |
| `buyerPhone`, `deliveryAddress`, `deliveryDistrict` | String | from order form |
| `quantityKg` | Number | kg ordered (whole number) |
| `pricePerKg`, `deliveryCharge` | Number | copied at order time |
| `totalAmount` | Number | `quantityKg × pricePerKg + deliveryCharge`, **server-calculated** |
| `status` | String | `pending` \| `confirmed` \| `dispatched` \| `delivered` \| `failed` \| `cancelled`, default `pending` |
| `paymentStatus` | String | `unpaid` \| `paid` \| `refund_pending`, default `unpaid` |
| `tranId` | String | unique transaction ID sent to Stripe |
| `createdAt` | Date | order time |

## 3.5 `payments` — `[ ]` not started

| Field | Type | Requirement |
|---|---|---|
| `_id` | ObjectId | auto |
| `orderId`, `batchId` | ObjectId | paid order + its batch |
| `tranId` | String | same as order `tranId` |
| `valId` | String | gateway validation ID (valid payments only; Stripe equivalent = payment intent / session ID) |
| `amount` | Number | BDT |
| `currency` | String | `BDT` |
| `status` | String | `VALID` \| `FAILED` \| `CANCELLED` |
| `cardType` | String | method returned by gateway (bKash, VISA, …) |
| `buyerEmail`, `operatorEmail`, `cropName` | String | copied for history + analytics |
| `createdAt` | Date | transaction time |

> **Stripe note:** amount/currency must be stored in the same shape so analytics and the
> required transaction tables keep working. Keep `tranId` as our own unique order transaction ID.

## 3.6 Collection relationships (all required)

- `[ ]` `crops` → `batches` (one crop has many batches via `batches.cropId`)
- `[ ]` `users` (operator) → `batches` (via `batches.operatorEmail`)
- `[ ]` `batches` → `orders` (via `orders.batchId`)
- `[ ]` `users` (buyer) → `orders` (via `orders.buyerEmail`)
- `[ ]` `orders` → `payments` (one order can have several attempts; linked by `orderId` + `tranId`)

---

# 4. Logical Workflow (end-to-end)

- `[x]` 1. Register as `user` or `operator`; operator saved with `isVerified: false`
- `[x]` 2. Admin creates crops (master data) — crop CRUD API complete (FS02.3) and admin Manage Crops UI complete (Add/Edit/Activate/Deactivate/Delete + ImgBB upload, FS02.5–FS02.7.3; final review FS02.9)
- `[x]` 3. Admin verifies operator (`isVerified: true`); only verified operators can create batches
- `[~]` 4. Operator creates a batch from an **active** crop with `status: 'open'` and `availableKg = totalKg`
- `[ ]` 5. Buyer pre-orders N kg from an open batch; server validates, calculates total, saves `pending`/`unpaid` with unique `tranId`, starts Stripe payment
- `[ ]` 6. Payment success → validate with Stripe → order `confirmed`/`paid` + VALID payment record + `availableKg` decremented; failure/cancel → `failed` + FAILED/CANCELLED record
- `[ ]` 7. Operator moves batch `open → dispatched → delivered`; all confirmed orders follow
- `[ ]` 8. Operator cancels an open batch → all confirmed orders `cancelled` + `paymentStatus: refund_pending`

---

# 5. Batch Status Rules

| From | To | Who | Orders effect | Status |
|---|---|---|---|---|
| `open` | `dispatched` | Operator (owner) | confirmed → dispatched | `[ ]` |
| `open` | `cancelled` | Operator (owner) | confirmed → cancelled, `refund_pending` | `[ ]` |
| `dispatched` | `delivered` | Operator (owner) | dispatched → delivered | `[ ]` |
| `delivered`, `cancelled` | — | — | final, no further change allowed | `[ ]` |
| any other transition | — | — | must be rejected | `[ ]` |

---

# 6. Business Rules (must be enforced on the server)

- `[~]` Only a **verified** operator can create a batch (done for the current batch model)
- `[ ]` A batch can only be created from a crop with `isActive: true`
- `[ ]` A buyer can order only from a batch with `status: 'open'` **and** `harvestDate` not passed
- `[ ]` `quantityKg` must be a whole number, `>= minOrderKg`, and `<= availableKg`
- `[ ]` `totalAmount` always calculated on the server, never trusted from the client
- `[ ]` `availableKg` decreases **only** after a validated payment; at `0` the batch is Sold Out and cannot be ordered
- `[ ]` Operator may edit a batch only while `open`; `totalKg` cannot be set below kg already sold
- `[ ]` A batch can be deleted only if it has no confirmed orders
- `[x]` A crop used by any batch cannot be deleted; Admin can only deactivate it — server returns `409 "This crop cannot be deleted because one or more batches are using it."` (checked by `cropId` and legacy `cropName`); UI shows the message in a danger toast and keeps the modal open; admin can deactivate via the separate Activate/Deactivate modal (FS02.3/FS02.7.2/FS02.7.3, reviewed FS02.9)
- `[ ]` A buyer sees only their own orders
- `[ ]` An operator sees only their own batches and those batches' orders

---

# 7. Layout & Page Structure

## 7.1 Navbar

- `[x]` Logo + brand name (leaf icon), consistent style/size on every page
- `[x]` Public items: Home `/`, Harvest Batches `/batches`, AI Assistant, About `/about`
- `[x]` Logged-out: Login + Register buttons
- `[x]` Logged-in: profile image → dropdown with name, role badge (User/Operator/Admin), Dashboard link (correct role dashboard), Logout
- `[x]` Sticky navbar
- `[x]` Active route highlight
- `[x]` Collapses to hamburger menu on mobile

## 7.2 Footer

- `[x]` Logo + short tagline
- `[x]` Quick links
- `[x]` Crop categories
- `[x]` Contact info (email, phone, address)
- `[x]` Copyright year
- `[x]` Social links using the **new X logo** (`FaXTwitter`)

## 7.3 Required pages and routes

| Page | Required route | Access | Current status |
|---|---|---|---|
| Home | `/` | Public | `[x]` (mock data) |
| Harvest Batches | `/batches` | Public | `[~]` UI complete, data is mock, filtering is client-side |
| Batch Details | `/batches/[id]` | Public (ordering needs user login) | `[~]` temporary scaffold only |
| About / How it works | `/about` | Public | `[x]` |
| Login | `/login` | Public (logged-in → dashboard) | `[x]` |
| Register | `/register` | Public (logged-in → dashboard) | `[x]` |
| Payment Success | `/payment/success` | User | `[ ]` |
| Payment Fail | `/payment/fail` | User | `[ ]` |
| Payment Cancel | `/payment/cancel` | User | `[ ]` |
| User Dashboard | `/dashboard/user` | User | `[~]` static overview cards |
| My Orders | `/dashboard/user/orders` | User | `[ ]` |
| Payment History | `/dashboard/user/payments` | User | `[ ]` |
| Operator Dashboard | `/dashboard/operator` | Operator | `[~]` static overview + verification banner |
| Add Batch | `/dashboard/operator/add-batch` | Operator | `[!]` exists at `/dashboard/operator/batches/new` |
| My Batches | `/dashboard/operator/my-batches` | Operator | `[ ]` |
| Batch Orders | `/dashboard/operator/my-batches/[id]` | Operator | `[ ]` |
| Admin Dashboard | `/dashboard/admin` | Admin | `[~]` placeholder overview only: FS03.7 removed the old pending-operator verification UI and added a pointer card linking to Manage Users; analytics stats and chart still pending |
| Manage Crops | `/dashboard/admin/crops` | Admin | `[x]` list UI with real data + states (FS02.5); Add Crop modal wired to ImgBB upload + `POST /crops` with refresh (FS02.6.2); Edit Crop modal wired to `PATCH /crops/:id` with optional image replacement + refresh (FS02.7.1); Activate/Deactivate wired through a reusable HeroUI confirmation modal with toasts + refresh (FS02.7.2); Delete wired through a HeroUI confirmation modal with permanent-deletion warning, 409/error toast, and refresh (FS02.7.3) |
| Manage Users | `/dashboard/admin/users` | Admin | `[x]` page + real `GET /admin/users` table with loading/error/empty states (FS03.4, 51/51 checks): photo/initials avatar, name, email, role chip, district, joined date, operator farm/phone and verification chip; role filter HeroUI Select (FS03.5, 16/16 checks): All Roles/User/Operator/Admin, default All Roles, fetches `/admin/users` or `/admin/users?role=...`; Verify/Unverify actions through one reusable HeroUI confirmation modal (FS03.6, 16/16 checks): `PATCH /admin/users/:id/verify` / `/unverify`, loading + duplicate-submit guard, success/danger toasts, table refresh preserving the selected filter, modal stays open on failure; FS03.7 final review complete (old overview UI + legacy endpoints removed, this page/API unchanged) |
| All Batches | `/dashboard/admin/batches` | Admin | `[ ]` |
| Transactions | `/dashboard/admin/transactions` | Admin | `[ ]` |
| Profile | `/dashboard/profile` | All logged-in | `[ ]` |
| Not Found | any unknown route | Public | `[!]` no `not-found.tsx` yet |

- `[x]` Public pages use the main layout (Navbar + page + Footer)
- `[x]` Dashboard pages use a separate dashboard layout (sidebar + top bar)
- `[x]` Every dashboard route is protected; logged-out → `/login`
- `[x]` Wrong-role access redirects to the user's own dashboard (assignment also allows a "Forbidden" page)

---

# 8. Authentication System

## 8.1 BetterAuth setup

- `[x]` BetterAuth + MongoDB adapter
- `[x]` Additional fields: `role`, `phone`, `district`, `address`, `farmName`, `isVerified`
- `[x]` `role` defaults to `user`; `isVerified` defaults to `false`
- `[!]` Additional fields live under `user.additionalFields` (required by BetterAuth — already correct)

## 8.2 Register page (`/register`)

- `[x]` Fields: Full Name, Email, Password, Phone, District (64-district dropdown), Account Type (User / Operator)
- `[x]` Operator also requires Farm / Group Name
- `[x]` Admin cannot be chosen; server forces `user` for any other value
- `[x]` Password validation shown under the field: ≥6 chars, ≥1 uppercase, ≥1 lowercase
- `[x]` Success toast + redirect to dashboard; error toast on failure (e.g. email exists)

## 8.3 Login page (`/login`)

- `[x]` Email + password login, validation, error toast for wrong credentials
- `[~]` Google login configured in `src/lib/auth.ts` (`GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`) and the button calls BetterAuth; end-to-end Google sign-in has **not** been verified in this audit
- `[x]` Google user defaults to `user` role
- `[x]` After login → intended page (`redirect` param), otherwise own dashboard

## 8.4 Operator verification

- `[x]` Unverified operator can log in and see the dashboard
- `[x]` Exact banner: "Your account is waiting for admin verification. You can create batches after you are verified."
- `[x]` Add Batch is blocked until `isVerified` is true (server-side check too)

---

# 9. Home Page

- `[x]` Hero headline about buying the harvest straight from the farm
- `[x]` Hero subtitle
- `[x]` Buttons: Browse Harvests `/batches` and Sell Your Harvest `/register`
- `[x]` Motion animation on the banner and batch cards (entrance / hover / scroll reveal)
- `[~]` "Open Harvest Batches" shows 6 latest `open` batches with `availableKg > 0` — currently **mock preview data**, not the real 6 latest from MongoDB
- `[x]` Cards equal height/width, with image, title, crop name, district, harvest date, price/kg, available kg, farm name, View Details
- `[x]` "How KrishiHaat Works" — 4 steps: Choose a Harvest → Pre-order in kg → Pay Securely → Get It Delivered After Harvest
- `[x]` Extra section: "Crops in Season" (+ trust points), theme-consistent and professional
- `[!]` "How It Works" step still mentions "SSLCommerz sandbox" wording → update to Stripe when payments are implemented

---

# 10. Harvest Batches, Batch Details & Pre-Order

## 10.1 `/batches`

- `[~]` Responsive grid 3 / 2 / 1 columns — UI done, data is mock
- `[x]` Same card component as Home
- `[x]` `availableKg: 0` shows Sold Out badge and disables ordering
- `[x]` Friendly empty state
- `[~]` Search / filter / sort / pagination UI exists but runs on **client-side mock data** (see Challenge 1 & 3)

## 10.2 `/batches/[id]`

- `[ ]` Large image, title, crop name + category
- `[ ]` Description, district, harvest date, price/kg, minimum order, delivery charge
- `[ ]` `availableKg` out of `totalKg` (progress bar preferred)
- `[ ]` Operator summary (farm name, operator name, district)
- `[~]` Non-existent batch → `notFound()` works, but page is a temporary scaffold
- `[!]` Requires real batch data source

## 10.3 Pre-order flow (users only)

- `[ ]` "Pre-order Now" button
- `[ ]` Logged-out user → `/login`, then back to the batch page
- `[ ]` Operator/Admin → button hidden or disabled with note "Only buyers can place orders."
- `[ ]` Sold out / not open / harvest date passed → disabled with reason
- `[ ]` Order form: Name + Email read-only, Phone, Delivery District, Delivery Address, Quantity (kg)
- `[ ]` Live price summary: `kg × pricePerKg + deliveryCharge = total`
- `[ ]` Client-side quantity validation (whole number, ≥ minOrderKg, ≤ availableKg)
- `[ ]` Server-side quantity validation (same rules)
- `[ ]` Server recalculates total, creates `pending`/`unpaid` order with unique `tranId`, starts Stripe payment

---

# 11. Dashboard Layout

- `[x]` One responsive dashboard layout
- `[x]` Collapsible sidebar (desktop icon rail + mobile Sheet drawer)
- `[x]` Top bar with user photo, name, role
- `[x]` Link back to Home
- `[x]` Sidebar menu changes by role
- `[x]` Full-width dashboard, consistent theme
- `[ ]` Overview numbers for Operator and Admin must come from MongoDB **aggregation pipelines** (`$match`, `$group`, `$sum`)
- `[~]` Sidebar items for unimplemented pages are currently disabled placeholders — Manage Crops (FS02.5) and Manage Users (FS03.4) links are enabled in the admin sidebar; remaining unimplemented items stay disabled until their pages are built

---

# 12. User Dashboard (`user`)

## 12.1 `/dashboard/user` (Overview)

- `[ ]` Stats: Total Orders
- `[ ]` Stats: Active Orders (confirmed + dispatched)
- `[ ]` Stats: Total Kg Purchased
- `[ ]` Stats: Total Spent (BDT)
- `[!]` Current page shows static placeholder cards only

## 12.2 `/dashboard/user/orders` (My Orders)

- `[ ]` Table (cards on mobile): image, batch title, farm name, kg, total amount, harvest date, order status badge, payment badge
- `[ ]` Distinct color per status
- `[ ]` Status filter: All / Confirmed / Dispatched / Delivered / Cancelled / Failed

## 12.3 `/dashboard/user/payments` (Payment History)

- `[ ]` Table: batch/crop, amount, transaction ID, method, status (VALID / FAILED / CANCELLED), date

---

# 13. Operator Dashboard (`operator`)

## 13.1 `/dashboard/operator` (Overview)

- `[x]` Verification banner when not verified
- `[ ]` Stats via aggregation: Total Batches, Open Batches, Total Kg Sold, Total Revenue (sum of valid payments for this operator's batches)

## 13.2 `/dashboard/operator/add-batch`

- `[x]` Only for verified operators (server + UI)
- `[!]` Route currently `/dashboard/operator/batches/new` — rename/alias to `/dashboard/operator/add-batch`
- `[~]` Form has crop name, category, quantity, unit, price, harvest date (current transitional model)
- `[ ]` Required final form: Crop dropdown (active crops), Title, Description, Image, District, Harvest Date (future), Total Kg, Price per Kg, Minimum Order (kg), Delivery Charge — all numbers positive
- `[ ]` Operator name, email, farm name read-only from session
- `[ ]` Save with `status: 'open'` and `availableKg = totalKg`, then success toast

## 13.3 `/dashboard/operator/my-batches`

- `[ ]` Table: image, title, crop, harvest date, sold/total kg, price/kg, status badge
- `[ ]` Edit only while `open`; `totalKg` cannot go below kg already sold
- `[ ]` Delete only when no confirmed orders, with confirmation modal
- `[ ]` Status buttons per Batch Status Rules (Mark Dispatched / Mark Delivered / Cancel Batch with warning modal)
- `[ ]` "View Orders" opens that batch's order list

## 13.4 `/dashboard/operator/my-batches/[id]` (Batch Orders)

- `[ ]` Buyer list: name, phone, delivery district, address, kg, amount, order status, payment status
- `[ ]` Summary: total orders, total kg sold, kg left, revenue for this batch

---

# 14. Admin Dashboard (`admin`)

## 14.1 `/dashboard/admin` (Overview analytics)

- `[ ]` Stats via aggregation: Total Users, Total Operators (+ how many pending verification), Total Batches, Total Revenue (BDT)
- `[ ]` One chart from an aggregation (revenue by crop category or orders per month; Recharts or similar)
- `[x]` Verification UI moved off `/dashboard/admin` — FS03.7 removed the old pending-operator verification card and `pending-operators.tsx` component; the overview now renders a short pointer card with an "Open Manage Users" link to `/dashboard/admin/users`, and the legacy `GET /admin/operators/pending` / `PATCH /admin/operators/:id/verify` endpoints were removed after having no consumers (FS03.7, 15/15 checks)

## 14.2 `/dashboard/admin/crops` (full CRUD)

- `[x]` Table: image, name, category, season, status (Active / Inactive), Actions — FS02.5 implemented the HeroUI Table with Active/Inactive Chips from real `GET /crops/all` data (sorted by name, includes inactive crops); page protected by `requireRole("admin", "/dashboard/admin/crops")`; heading, description, functional Add Crop button, and all row actions (Edit, Activate/Deactivate, Delete) wired and refreshing the table after mutations (FS02.6.1–FS02.7.3); final review FS02.9
- `[x]` Add crop in a modal — FS02.6.1 built the HeroUI Modal UI (crop name, six-category HeroUI Select, season, description, image file) and FS02.6.2 completed it: client validates JPG/PNG/WebP and ≤5 MB, `src/lib/upload-image.ts` uploads to the admin-authenticated server route `POST /api/uploads/image` (keeps `IMGBB_API_KEY` server-only), then submits `POST /crops` via `apiFetch`; loading/duplicate-submit guard, HeroUI success/error toasts, close/reset/table refresh on success, modal stays open with values preserved on failure (verified 44/44 checks)
- `[x]` Edit crop in a modal or page — FS02.7.1 implemented and verified the Edit Crop HeroUI Modal: prefilled name/category/season/description, displays current crop image, optional replacement image validation/upload (existing URL preserved when no new file selected), inline required validation, loading (`Saving...`) + duplicate-submit guard, HeroUI success/error toasts, `PATCH /crops/:id` via `apiFetch`, modal closes and table refreshes on success, form values/image preview preserved on failure (verified 46/46 checks)
- `[x]` Activate / Deactivate — FS02.7.2 implemented and verified one reusable HeroUI confirmation modal (`CropStatusModal` in `admin-crops.tsx`) for both actions: shows crop name/summary and action-specific confirmation text, sends `PATCH /crops/:id` with `{ isActive: !crop.isActive }` via `apiFetch`, loading (`Updating...`) + duplicate-submit guard with dismissal blocked while saving, HeroUI success/error toasts, closes and refreshes the table on success, keeps modal open on failure, and Cancel/X/Escape send no request (verified 37/37 checks)
- `[x]` Delete only when no batch uses it, otherwise error toast — FS02.7.3 implemented and verified the Delete Crop HeroUI confirmation modal: shows crop name, permanent-deletion warning, and batch-reference note; sends `DELETE /crops/:id` via `apiFetch`; loading (`Deleting...`) + duplicate-submit guard with dismissal blocked while saving; HeroUI success toast + close + table refresh on success; server error toast with the exact message including HTTP 409 `"This crop cannot be deleted because one or more batches are using it."`; modal stays open on failure and cancel sends no request (verified 33/33 checks)
- `[x]` Loading, error (friendly message + Try Again), and empty states on `/dashboard/admin/crops` (verified in FS02.5)
- `[x]` Final Admin Crop Management review (FS02.9): model/CRUD APIs, admin authorization, public active-crop listing, HeroUI Add/Edit/Activate-Deactivate/Delete modals, ImgBB upload integration, used-crop deletion protection, states, and responsive design verified from existing test reports; no blocking bugs. Pending Batch reference-integrity checks remain listed in section 3.3 and must be handled in the final Batch phase

## 14.3 `/dashboard/admin/users`

- `[x]` Table: photo, name, email, role, district, joined date, verification status for operators — FS03.4 implemented and verified the read-only `/dashboard/admin/users` HeroUI Table from real `GET /admin/users` data (51/51 checks): User column with image or initials/icon Avatar fallback, name, email; role Chip (`Admin`/`Operator`/`User`, legacy normalized to User); district and joined date; operator Farm & Phone column; operator `Verified`/`Unverified` Chip and non-operator `Not applicable`; missing-value fallbacks; loading spinner, error Alert + Try Again, empty state + Refresh list; page protected by `requireRole("admin", "/dashboard/admin/users")`; responsive with internal table scroll below 1280px and no page horizontal overflow (1280/1024/768/390/320)
- `[x]` Filter by role — FS03.5 implemented and verified (16/16 checks) a HeroUI Select role filter on `/dashboard/admin/users` in `admin-users.tsx`: options `All Roles`, `User`, `Operator`, `Admin` in order; default `All Roles`; fetch uses `GET /admin/users` with no query for All Roles and `GET /admin/users?role=user|operator|admin` for the others; reuses the existing loading, error + Try Again, and empty + Refresh list states; the selected filter stays visible and selected while loading/errored/empty, and Try Again / Refresh list refetch the currently selected role; filter card responsive at 390px with no horizontal page overflow; stale responses ignored via effect cleanup; no backend changes
- `[x]` Verify / Unverify an operator — FS03.4 shows one contextual button per operator row (`Verify` if unverified, `Unverify` if verified) with icons/labels and `aria-label`; FS03.6 enabled it and wired it through one reusable HeroUI confirmation modal (`UserVerificationModal` in `admin-users.tsx`, same pattern as Manage Crops): shows operator name/email, action-specific heading and confirmation text, Cancel + `Verify Operator` / `Unverify Operator`; calls `PATCH /admin/users/:id/verify` or `/unverify` via `apiFetch`; while pending shows `Updating...` with `aria-busy`, disables Cancel/confirm, blocks Escape/backdrop dismissal, and ignores duplicate clicks via a ref guard; success shows `Operator verified successfully.` / `Operator unverified successfully.`, closes the modal and refreshes the table with the selected role filter preserved; failure shows the server message as a danger toast and keeps the modal open with buttons re-enabled; Cancel/X/Escape send no request; verified 16/16 checks including a real 500 failure and 390px modal fit
- `[x]` Backend APIs done (FS03.1 audit → FS03.2/FS03.3): `GET /admin/users` admin listing with safe fields + optional role filter and legacy normalization (FS03.2, 58/58 checks); `PATCH /admin/users/:id/verify` and `PATCH /admin/users/:id/unverify` via one shared helper, operator-only, `400` invalid id / `404` missing or non-operator, updates only `isVerified`, idempotent, safe 10-field response (FS03.3, 55/55 checks). UI table done in FS03.4, role filter UI in FS03.5, verify/unverify modal actions in FS03.6; FS03.7 removed the legacy `/admin/operators/pending` and `/admin/operators/:id/verify` endpoints and the old admin-overview verification UI
- `[x]` Backend listing `GET /admin/users` (FS03.2, verified 58/58 checks; re-verified still working in FS03.7): admin-only via `verifyToken` + `verifyAdmin`; returns all users newest `createdAt` first with optional `?role=user|operator|admin` filter (`400` for invalid filters); explicit safe fields `_id`, `name`, `email`, `image`, `role`, `district`, `phone`, `farmName`, `isVerified`, `createdAt`; legacy missing role counted as `user` and missing `isVerified` as `false` in both response and role filtering; empty array when none match
- `[x]` Backend verify/unverify (FS03.3, verified 55/55 checks; re-verified safe response in FS03.7): `PATCH /admin/users/:id/verify` → `200 { message: "Operator verified successfully.", operator }`; `PATCH /admin/users/:id/unverify` → `200 { message: "Operator unverified successfully.", operator }`; both admin-only, operator accounts only, only `isVerified` updated, repeated calls safe/idempotent, safe fields only; immediate access effect confirmed with an existing operator JWT (blocked 403 pending before verify/unverify, 201 batch after verify)
- `[x]` **Final Admin User Management review (FS03.7):** reviewed model (`users/user.model.js`, BetterAuth-managed `user` collection), admin APIs (`GET /admin/users`, `PATCH /admin/users/:id/verify` + `/unverify`), the `/dashboard/admin/users` page (table, states, role filter, verification confirmation modal), and the cleaned admin overview. Legacy pending-operator UI and legacy endpoints fully removed (no consumers remained; verified 404 on an isolated server); overview route, role redirects, sidebar, and the Manage Users page/APIs verified unchanged (15/15 checks). **Remaining limitations:** `/dashboard/admin` still has no analytics stats/chart (section 14.1); verification changes have no audit history; unverifying only blocks future batch creation; Manage Users has no search/pagination; role filter is component state only (reload resets to All Roles); no profile-update endpoint or user profile image upload yet (pending `/dashboard/profile`)

## 14.4 `/dashboard/admin/batches`

- `[ ]` Read-only table of every batch: operator, crop, harvest date, sold/total kg, status
- `[ ]` Status filter

## 14.5 `/dashboard/admin/transactions`

- `[ ]` Table: transaction ID, buyer, operator, crop, amount, method, status, date
- `[ ]` Status filter
- `[ ]` Total valid revenue above the table

---

# 15. Shared Profile (`/dashboard/profile`)

- `[ ]` Route for all logged-in roles
- `[ ]` Update Name, Photo, Phone, District, Address (+ Farm Name for operators)
- `[ ]` Email and role read-only
- `[ ]` New name and photo appear in the navbar and dashboard top bar without logging out

---

# 16. Stripe Payment Integration (replaces SSLCommerz)

- `[ ]` Stripe SDK installed **on the server only**; secret key in server `.env`
- `[ ]` Publishable key (if used) via client environment variable, never the secret key
- `[ ]` Buyer pays the full order amount in BDT at pre-order time
- `[ ]` Flow step 1: client calls protected `POST /api/orders` (or `/api/payment/init`)
- `[ ]` Flow step 2: server validates rules, calculates `totalAmount`, saves order `pending`/`unpaid` with unique `tranId`
- `[ ]` Flow step 3: server creates a Stripe Checkout Session (amount, currency `BDT`, metadata: `tranId`/`orderId`, buyer details, success/cancel URLs pointing to the **deployed server**)
- `[ ]` Flow step 4: server returns the Stripe checkout URL; client redirects the buyer
- `[ ]` Success: server verifies the payment (webhook and/or retrieval) and checks **amount + `tranId`** match the order
- `[ ]` Only if valid: order → `confirmed`/`paid`, VALID payment record saved, `availableKg` decremented, redirect to `/payment/success`
- `[ ]` Fail/Cancel: order → `failed`, FAILED/CANCELLED payment record saved, redirect to `/payment/fail` or `/payment/cancel`
- `[ ]` `/payment/success` page: batch, kg, amount, transaction ID + button to My Orders
- `[ ]` `/payment/fail` and `/payment/cancel`: clear "nothing was charged" message + button back to the batch
- `[ ]` Test with Stripe test cards; **never trust the amount sent by the client**
- `[!]` Stripe success/cancel URLs must point to the deployed server, not localhost

---

# 17. AI Integration (Google Gemini — must)

- `[x]` UI: `/ai-assistant` page reachable from the navbar
- `[x]` Clean interface with welcome message and suggested questions
- `[x]` Chat input, conversation state, loading state UI, error state UI
- `[ ]` Server-side `modules/ai` (route + controller + service) calling Gemini
- `[ ]` Gemini API key used **only** on the Express server (`.env`)
- `[ ]` Client calls our own API (e.g. `POST /api/ai/chat`), never Gemini directly
- `[ ]` Clear system instruction so the model behaves as a friendly KrishiHaat farm-produce assistant and stays on topic
- `[ ]` Send real database context (open batches / crop list) with the prompt
- `[ ]` Loading state shown while the AI is thinking
- `[ ]` Friendly error message if the request fails or the free-tier limit is reached
- `[ ]` README explains what the AI feature does
- `[!]` Remove `GEMINI_API_KEY` from the client environment

---

# 18. Additional Requirements

- `[~]` Loading state / skeleton on public pages and dashboard routes (`/batches` has `loading.tsx`; Manage Crops and Manage Users show a HeroUI Spinner loading state; other dashboard routes still need skeletons)
- `[ ]` Custom 404 `not-found.tsx` with a farm-themed illustration and Back to Home button
- `[x]` Toasts for auth, create/update/delete, status changes, payments, errors (HeroUI `toast`; assignment suggests sonner/react-hot-toast — HeroUI toast is used instead, acceptable but note it)
- `[x]` No browser `alert()` usage
- `[~]` Friendly empty states exist for batches, the Manage Crops table (FS02.5), and the Manage Users table (FS03.4); other dashboard tables still need them
- `[ ]` Confirmation modal before deleting or cancelling anything (HeroUI Modal preferred)
- `[ ]` Seed data: at least 8 crops, 2 verified operators, 10+ batches (some sold out, some dispatched/delivered), and a few paid orders

---

# 19. UI Design Requirements

- `[x]` Original design, not copied from modules/conceptual sessions
- `[x]` Consistent main heading style (font, size, color) across sections
- `[x]` Balanced paragraph spacing and readable text
- `[x]` Uniform image sizes and spacing
- `[x]` Same button style as the Home page
- `[x]` Good spacing and alignment
- `[x]` Navbar logo/heading style matches the Home page
- `[x]` Grid layout with equal image sizes
- `[x]` Equal card height and width (especially batches)
- `[x]` New X logo instead of the old Twitter bird
- `[x]` Responsive on mobile, tablet, desktop

---

# 20. Dashboard UI Requirements

- `[x]` Responsive on mobile and tablet
- `[x]` Consistent color theme
- `[x]` Full-width dashboard
- `[ ]` Stats cards + one chart for quick data visualization (Admin overview)
- `[ ]` User profile section
- `[x]` Status badges with consistent colors across dashboards (pattern established; applied to Manage Crops Active/Inactive chips in FS02.5 and Manage Users role/verification chips in FS03.4, to be applied to new tables)

---

# 21. Challenge 1 — Server-Side Search, Filter & Sort

- `[~]` Search bar (batch title or crop name) — UI exists, filtering is client-side
- `[~]` Filters: crop category + district — UI exists, filtering is client-side
- `[~]` Sort dropdown: Price: Low to High, Price: High to Low, Harvest Date: Soonest — UI exists, sorting is client-side
- `[ ]` All of it must run **on the server with MongoDB** (no client `.filter()`)
- `[x]` Filters stored in the URL so a reload keeps the same results (`useSearchParams` + `router.push`)
- `[ ]` API: `GET /api/batches?search=mango&category=Fruit&district=Rajshahi&sort=price-asc`
- `[ ]` Query built in the batch service

---

# 22. Challenge 2 — Token Verification & Role Middlewares

- `[x]` Client obtains the JWT after login and sends `Authorization: Bearer <token>` on protected requests
- `[x]` `verifyToken` exists (`krishi-haat-server/src/middleware/verifyToken.js`)
- `[x]` `verifyUser` exists (buyer-only; currently unused)
- `[x]` `verifyOperator` exists (role + `isVerified`)
- `[x]` `verifyAdmin` exists
- `[x]` Missing/invalid token → `401`; wrong role → `403`
- `[x]` `verifyToken` hardening (FS01.2.2, verified): explicit algorithm allowlist `["EdDSA"]` (confirmed BetterAuth JWT plugin default = EdDSA/Ed25519 and live JWKS keys = `kty: OKP`, `crv: Ed25519`, `alg: EdDSA`), `requiredClaims: ["sub", "exp"]`, case-insensitive `Bearer` scheme; signature, issuer, audience, expiration, fresh MongoDB user lookup, and generic 401/503 responses preserved
- `[x]` Batch creation requires a verified operator
- `[x]` User is loaded from MongoDB after token verification; role/verification always come from the database
- `[x]` Data is filtered by the authenticated identity, never by an email sent in the URL or body
- `[!]` The assignment says "find the user by `req.user.email`"; the current code loads by JWT `sub` (ObjectId) — equivalent and safer, keep as-is and document
- `[!]` JWT logout revocation is still missing (token valid up to 7 days after logout)

### Required middleware map

| API | Middlewares | Status |
|---|---|---|
| `POST /api/orders`, `GET /api/orders/my`, `GET /api/payments/my`, `POST /api/ai/...` | `verifyToken`, `verifyUser` | `[ ]` |
| `POST /api/batches`, `PATCH /api/batches/:id`, `DELETE /api/batches/:id`, `PATCH /api/batches/:id/status`, `GET /api/batches/:id/orders`, `GET /api/operator/stats` | `verifyToken`, `verifyOperator` | `[~]` only `POST /batches` exists |
| `POST/PATCH/DELETE /api/crops`, `GET /api/admin/users`, `PATCH /api/admin/users/:id/verify`, `GET /api/admin/batches`, `GET /api/admin/payments`, `GET /api/admin/stats` | `verifyToken`, `verifyAdmin` | `[~]` `POST /crops`, `GET /crops/all`, `PATCH /crops/:id`, `DELETE /crops/:id` exist (no `/api` prefix); `GET /admin/users`, `PATCH /admin/users/:id/verify`, `PATCH /admin/users/:id/unverify` exist (no `/api` prefix, FS03.2/FS03.3); operator pending/verify exist; admin batches, payments, stats missing |
| `GET /api/batches`, `GET /api/batches/:id`, `GET /api/crops` | Public | `[~]` `GET /crops` public active list exists (no `/api` prefix, FS02.3); public batch endpoints missing |

- Preserved route: `GET /crops/active` → `verifyToken`, `verifyVerifiedOperatorOrAdmin` (verified operator or admin) returns active crops (added FS02.2, preserved FS02.3).

---

# 23. Challenge 3 — Server-Side Pagination

- `[x]` Previous / Next buttons and page numbers in the UI
- `[~]` 9 batches per page (mock client-side pagination)
- `[ ]` Backend reads `page` and `limit` from the query
- `[ ]` Backend returns the page plus the total count (`batches`, `total`, `page`, `totalPages`)
- `[ ]` Pagination resets to page 1 when search/filter/sort changes (UI already resets; must work with the API)
- `[ ]` Use `Promise.all([find().sort().skip().limit(), countDocuments()])`

---

# 24. Challenge 4 — No Overselling

- `[ ]` Atomic conditional update after payment validation:
  `findOneAndUpdate({ _id: batchId, status: 'open', availableKg: { $gte: quantityKg } }, { $inc: { availableKg: -quantityKg } }, { new: true })`
- `[ ]` If the update returns `null`: order → `cancelled` + `paymentStatus: refund_pending`, keep the VALID payment record, redirect with a "sold out, refund pending" message
- `[ ]` Never read `availableKg`, subtract in JavaScript, and save it back
- `[ ]` Must be tested with two concurrent payments for the last kg

---

# 25. Optional Requirements (2–5 for differentiation, no marks)

- `[ ]` Rating & review after delivery (1–5 stars + short review; average rating on batch cards)
- `[ ]` Second Gemini feature (e.g. AI batch description writer, storage tips, price suggestion)
- `[ ]` Invoice PDF for a paid order
- `[ ]` Bangla / English toggle on public pages
- `[ ]` Dark / light mode for public site and dashboard

---

# 26. Deployment Guidelines

- `[ ]` Server works in production with no CORS / 404 / 504 errors
- `[ ]` Live site loads without errors on the landing page
- `[ ]` No error when reloading any route
- `[ ]` A logged-in user is **not** redirected to Login on reloading a private route
- `[ ]` Production domain added to BetterAuth trusted origins
- `[ ]` Production domain added to the server's CORS allowed origins
- `[ ]` Stripe success/cancel URLs point to the deployed server (not localhost)
- `[ ]` Stripe webhook endpoint reachable in production (if webhooks are used)
- `[ ]` `BETTER_AUTH_URL` on the server matches the client's deployed URL (issuer/audience)
- `[ ]` Test accounts (admin, verified operator, user) work on the live site
- `[ ]` Seed data covers every flow on the live site (open, sold out, dispatched, delivered, paid orders)

---

# 27. Known Deviations / Decisions Needed

1. **API prefix:** the assignment documents `/api/...`, but current Express routes have **no** prefix
   (`/batches`, `/admin/users`, `/crops`) and the frontend matches them.
   → Decision: migrate both sides together (mount an `/api` router, update every `apiFetch` path,
   Stripe callback URLs, CORS, and docs). Do not change one side alone.
2. **Add Batch route:** current `/dashboard/operator/batches/new` vs required `/dashboard/operator/add-batch`.
   → Decision: rename and update the sidebar link, or add a redirect.
3. **Admin overview:** current `/dashboard/admin` is operator verification; required overview analytics
   belongs there and verification belongs to `/dashboard/admin/users`.
   → Decision: move verification UI to the users page when it is built.
4. **Batch schema:** transitional (`quantity`, `price`, string `operatorId`) vs final
   (`totalKg`, `availableKg`, `pricePerKg`, `minOrderKg`, `deliveryCharge`, `cropId`, ObjectId refs).
   → Decision: introduce the final schema with a migration/back-compat plan.
5. **Env files:** client uses `.env` instead of `.env.local`; `GEMINI_API_KEY` sits in the client env;
   client `.env.example` is still gitignored. Server side is fixed: `.env.example` is trackable and
   server env validation + fail-fast DB startup are implemented (FS01.2.1). FS02.6.2 uses the
   server-only `IMGBB_API_KEY` in the client `.env` from the Next.js route handler
   `src/app/api/uploads/image/route.ts` (not exposed via `NEXT_PUBLIC_`); it must be set on the
   deployment host for crop image uploads.
6. **Commit counts:** 17 client / 7 server vs required 20 / 12.
7. **README:** still the default Next.js README.
8. **Crop listing access (resolved in FS02.3):** public `GET /crops` now returns active crops only; `GET /crops/all` is Admin only and returns all crops; `GET /crops/active` is preserved for verified operators/admins. Routes still have no `/api` prefix (see deviation 1).

---

# 28. Suggested Build Order (remaining work)

1. **Server foundation:** `/api` prefix migration (with frontend), final `batches` schema + public list/details API with server-side search/filter/sort/pagination (Challenges 1 & 3) — crop CRUD APIs complete (FS02.3).
2. **Operator features:** my-batches list, edit/delete/status rules, batch orders list, operator stats aggregation.
3. **Orders + Stripe:** order creation, Stripe checkout, webhooks/verification, payment pages, atomic no-overselling (Challenge 4), payment records.
4. **Admin features:** crops CRUD (list UI done in FS02.5; Add Crop fully wired to ImgBB upload + `POST /crops` in FS02.6.2; Edit Crop modal wired to `PATCH /crops/:id` with optional image replacement in FS02.7.1; Activate/Deactivate wired through one reusable HeroUI confirmation modal in FS02.7.2; Delete wired through a HeroUI confirmation modal with 409/error handling in FS02.7.3), users management complete and reviewed (APIs in FS03.2/FS03.3; `/dashboard/admin/users` table UI in FS03.4, role filter in FS03.5, Verify/Unverify modal in FS03.6; FS03.7 removed the legacy overview verification UI and legacy `/admin/operators/...` endpoints), all batches, transactions, overview analytics + chart.
5. **Shared profile:** `/dashboard/profile` with image upload.
6. **Batch details + pre-order UI:** real data, order form, live price summary, role/sold-out guards.
7. **AI:** `modules/ai` Gemini chat with real batch/crop context; wire the existing chat UI.
8. **Polish:** 404 page, loading skeletons, empty states, confirmation modals, seed data, README, env cleanup, deployment, commit count top-up.
