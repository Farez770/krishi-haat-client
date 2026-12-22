# KrishiHaat — Project Requirements Checklist

**Assignment:** 10 · **Category:** 0008 · **Project:** KrishiHaat — Farm-to-Home Harvest Pre-Order Platform
**Marks:** 60 total (Main 50 + Challenge 10)
**Reference live demo in the assignment document:** https://krishihaat.vercel.app

The original Assignment-10_CAT_0008 document is the source of truth. This file is a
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

**Last status review** — 2026-12-23, OPT02 public language toggle.
Statuses must be re-verified before being changed.

---

# 1. Submission & Marking Gates

These are hard requirements. Missing any of them can cost all marks.

- `[ ]` Project name, purpose, live URL, admin credentials, key features, and npm packages documented in `README.md`
  — **currently `README.md` is still the default `create-next-app` file**
- `[ ]` At least **20 meaningful client commits** with descriptive messages (current: **17**)
- `[ ]` At least **12 meaningful server commits** with descriptive messages (current: **7**)
- `[~]` Frontend configuration keys in **`.env.local`** (current: `.env` only)
- `[~]` Server-side environment configuration is documented. Gemini was verified locally, and deployed Stripe verification remains pending.
- `[x]` Server environment validation (FS01.2.1, verified): `MONGODB_URL`, `PORT`, `CLIENT_URL`, `BETTER_AUTH_URL` are validated at startup; valid explicit URLs are required in production; safe localhost defaults remain in development; the server exits non-zero without listening if config is invalid or the initial MongoDB connection fails
- `[x]` `GEMINI_API_KEY` is configured only on the Express server.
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
| AI | Google Gemini API | `[x]` official SDK and buyer chat integrated |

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
- `[x]` Signed-in accounts can upload their own profile images through the shared ImgBB route with `purpose=profile`. Crop and batch uploads keep their existing permissions.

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
- `[x]` Shared image upload endpoint — `POST /api/uploads/image` (Next.js server route in `src/app/api/uploads/image/route.ts`, admins and verified operators via `getCurrentUser()` as of FS04.6.2, server-only `IMGBB_API_KEY`, JPG/PNG/WebP max 5 MB, returns `201 { url }`). Add/Edit Crop use `src/lib/upload-image.ts`. Remote ImgBB images are not deleted when a crop is deleted or replaced.

## 3.3 `batches` — `[~]` final model, operator management, and public reads complete; Orders and Payments integration pending

**Public reads (FS05 and FS06).** The Express routes use no `/api` prefix and require no token. `GET /batches` returns open batches including sold-out batches in `{ batches, total, page, totalPages, perPage }`. Query parameters are `search` (literal case-insensitive title or crop name, up to 100 characters), `category`, `district`, `sort` (`latest`, `price-asc`, `price-desc`, `harvest-asc`), `page` (positive integer, default 1), and optional `limit=9`. Repeated, unknown, and invalid parameters return 400. Valid out-of-range pages clamp to the last page. Empty results have page 1 and zero total pages. `GET /batches/:id` returns an open batch, including sold-out batches, with 400 for malformed IDs and 404 for missing or non-open batches. `GET /batches/latest` returns an array of up to six latest open batches with positive stock. Public responses include farm and operator names and omit the operator email and ID.

**Current model (FS04.2):** `krishi-haat-server/src/modules/batches/batch.model.js`
(cropId ObjectId ref Crop, cropName + category snapshots with crop category enum, title, description, image, district, harvestDate, totalKg, availableKg 0..totalKg, pricePerKg, minOrderKg 1..totalKg, deliveryCharge >= 0, status, operatorId ObjectId ref User, operatorName, operatorEmail, farmName, createdAt)

**Create API (FS04.3, verified 52/52 checks):** `POST /batches` (`verifyToken` + `verifyOperator`) now accepts the final payload (`cropId`, `title`, `description`, `image`, `district`, `harvestDate`, `totalKg`, `pricePerKg`, `minOrderKg`, `deliveryCharge`), validates all fields, requires a valid **active** crop, copies `cropName`/`category` from the stored crop, takes operator fields from fresh `req.user`, and sets `availableKg = totalKg` + `status = "open"` on the server. Returns the existing `201 { message: "Harvest batch created successfully.", batch }` shape. Client-spoofed crop/operator/stock/status fields are ignored.

**Operator my-batches API (FS04.4, verified 13/13 checks):** `GET /batches/my-batches` (`verifyToken` + new `verifyOperatorRole`, no `/api` prefix) requires an operator account but allows **unverified** operators to read existing batches. Uses only fresh `req.user.id`, returns all statuses sorted newest `createdAt` first as a raw JSON array (`[]` when none), no pagination/filter, string `_id`/`cropId`/`operatorId`, no `__v`. `POST /batches` still uses verified-only `verifyOperator`. Service guard: DB disconnected → `503`, invalid operator id → `400`, unexpected error → `500 "Could not load your harvest batches."`.

**Update API (FS04.5.1, verified 24/24 checks):** `PATCH /batches/:id` (`verifyToken` + `verifyOperatorRole`, no `/api` prefix) allows an operator to edit only their own batch while `status === "open"`. Errors: invalid id → `400 "Invalid batch id."`; missing → `404 "Batch not found."`; other owner's batch → `403 "You can only edit your own harvest batches."`; non-open status → `409 "Only open harvest batches can be edited."`. Only `title`, `description`, `image`, `district`, `harvestDate`, `totalKg`, `pricePerKg`, `minOrderKg`, `deliveryCharge` are accepted (empty body → `400 "Please provide at least one field to update."`; any other/unknown field including `availableKg`, `cropId`, `status`, operator fields, `createdAt`, `_id` → `400` listing allowed fields; nothing saved). Values reuse create validation; crop/operator snapshots, status, and `createdAt` stay unchanged. `soldKg = stored totalKg - stored availableKg`; new `totalKg` below `soldKg` → `400 "Total kg cannot be set below the kg already sold."`; changing `totalKg` recalculates `availableKg = nextTotalKg - soldKg` on the server; `minOrderKg` is checked against the effective `totalKg`. Response: `200 { message: "Harvest batch updated successfully.", batch }` with string IDs and no `__v`. Note: PATCH read-modify-write is not atomic/transactional — concurrency safeguards are required before payment stock decrements (see section 3.3 follow-ups).

**Status update API (FS04.5.2, verified 20/20 checks):** `PATCH /batches/:id/status` (`verifyToken` + `verifyOperatorRole`, no `/api` prefix) accepts only `{ status }` (`400 "Only the batch status can be updated."` for any other field; `400 "Please provide a batch status."` when missing; `400 "Batch status must be one of: open, dispatched, delivered, cancelled."` for invalid/exact-string mismatch). Owner-only (`403 "You can only update the status of your own harvest batches."`); missing `404 "Batch not found."`; invalid id `400 "Invalid batch id."`. Allowed transitions: `open → dispatched`, `open → cancelled`, `dispatched → delivered`; changes to `delivered`/`cancelled` → `409 "This batch has a final status and cannot be changed."`; any other transition → `409 Cannot change batch status from "<current>" to "<requested>".`. Write is one conditional atomic `findOneAndUpdate` matching `_id` + `operatorId` + current `status`, setting only `status` (stock, crop/operator snapshots, `createdAt` untouched); lost races → `409 "Batch status changed while updating. Please refresh and try again."` (or `404`/`403`/final-status `409` after re-read). Success: `200 { message: "Harvest batch status updated successfully.", batch }` with string IDs and no `__v`. **Pending Orders-module work:** `open → dispatched` must move confirmed orders to `dispatched`; `open → cancelled` must move confirmed orders to `cancelled` with `paymentStatus: "refund_pending"` (Stripe refund flow); `dispatched → delivered` must move dispatched orders to `delivered`; batch + order updates must be atomic/coordinated and handle in-flight/pending/failed orders and payment records.

**Delete API (FS04.5.3 and FS07):** `DELETE /batches/:id` is owner-only. Returns 400 for an invalid ID, 404 for a missing batch, and 409 for sold stock or existing orders. Deletion conditionally matches the owner, unchanged stock, and order revision. On success returns `200 { message: "Harvest batch deleted successfully." }`.

> FS04.6.3 connects the verified-operator form to the shared ImgBB upload and `POST /batches`. A live test verified the saved batch's server-controlled fields.

Required final fields:

| Field | Type | Requirement | Status |
|---|---|---|---|
| `_id` | ObjectId | auto | `[x]` |
| `cropId` | ObjectId | reference to `crops` | `[x]` model field with `ref: "Crop"`, required (FS04.2); service loads active crop from DB and rejects missing/inactive crops (FS04.3 verified) |
| `cropName`, `category` | String | copied from crop | `[x]` model fields required; `category` uses `CROP_CATEGORIES` enum; stored as snapshots (FS04.2); copied from stored crop on create, client values ignored (FS04.3 verified) |
| `title` | String | e.g. "Rajshahi Himsagar Mango, early harvest" | `[x]` required trimmed (FS04.2); validated on create (FS04.3 verified) |
| `description` | String | farm, quality, packing details | `[x]` required trimmed (FS04.2); validated on create (FS04.3 verified) |
| `image` | String | batch image URL | `[x]` required trimmed (FS04.2); absolute `http(s)` URL validated on create (FS04.3 verified) |
| `district` | String | growing district | `[x]` required trimmed (FS04.2); validated against the 64-district list on create (FS04.3 verified) |
| `harvestDate` | Date | orders close on this date | `[x]` required (FS04.2); valid future date enforced on create (FS04.3 verified) |
| `totalKg` | Number | total kg offered | `[x]` required > 0 (FS04.2); numeric validation on create (FS04.3 verified); PATCH rejects values below stored `soldKg` (FS04.5.1 verified) |
| `availableKg` | Number | starts = `totalKg`, decreases after validated payment | `[x]` required, 0 <= value <= totalKg validation (FS04.2); server sets = totalKg on create, client value ignored (FS04.3 verified); PATCH rejects client-supplied `availableKg` and recalculates `nextTotalKg - soldKg` when `totalKg` changes (FS04.5.1 verified) |
| `pricePerKg` | Number | BDT per kg | `[x]` required > 0 (FS04.2); numeric validation on create (FS04.3 verified) |
| `minOrderKg` | Number | smallest allowed order | `[x]` required > 0 and <= totalKg (FS04.2); validated on create (FS04.3 verified) |
| `deliveryCharge` | Number | flat BDT per order | `[x]` required >= 0 (FS04.2); validated on create (FS04.3 verified) |
| `status` | String | `open` \| `dispatched` \| `delivered` \| `cancelled`, default `open` | `[x]` (FS04.2); server sets `"open"` on create, client value ignored (FS04.3 verified); `PATCH /batches/:id/status` enforces owner-only transitions `open → dispatched`, `open → cancelled`, `dispatched → delivered`, rejects final/invalid transitions atomically without touching other fields (FS04.5.2 verified) |
| `operatorName`, `operatorEmail`, `farmName` | String | copied from logged-in operator | `[x]` required fields (FS04.2); copied from fresh `req.user` on create, client values ignored (FS04.3 verified) |
| `operatorId` | ObjectId | should reference the operator user | `[x]` required ObjectId with `ref: "User"` (FS04.2); copied from fresh `req.user` on create (FS04.3 verified) |
| `createdAt` | Date | creation time | `[x]` default `Date.now` (FS04.2); set on server on create (FS04.3 verified) |

- `[x]` Final schema introduced in FS04.2 (old `unit` removed; `quantity`/`price` replaced by `totalKg`/`pricePerKg`; collection remains `batches`; no new indexes; model validation tested 17/17 checks)
- `[x]` `POST /batches` create API updated for the final schema in FS04.3 (validation, active-crop requirement, crop snapshots, operator from fresh `req.user`, server-set stock/status, existing success shape; tested 52/52 checks)
- `[x]` `GET /batches/my-batches` operator listing API added in FS04.4 (`verifyToken` + `verifyOperatorRole`; own batches only from fresh `req.user.id`; all statuses; newest `createdAt` first; raw array; empty `[]`; unverified operators allowed to view, creation still blocked; tested 13/13 checks)
- `[x]` `PATCH /batches/:id` update API added in FS04.5.1 (`verifyToken` + `verifyOperatorRole`; owner-only from fresh `req.user.id`; `open` status only; editable fields reuse create validation; non-editable/unknown fields including `availableKg`/crop/operator/status rejected; `soldKg = totalKg - availableKg`; `totalKg >= soldKg`; `availableKg` recalculated server-side; tested 24/24 checks)
- `[x]` `PATCH /batches/:id/status` status API added in FS04.5.2 (`verifyToken` + `verifyOperatorRole`; owner-only; accepts only `status`; `open → dispatched`, `open → cancelled`, `dispatched → delivered`; final statuses and other transitions rejected; single conditional atomic `findOneAndUpdate` matching id + owner + current status; only `status` changed; tested 20/20 checks including concurrent identical transitions yielding one 200 and one 409)
- `[x]` `DELETE /batches/:id` delete API added in FS04.5.3 and extended in FS07 to block any batch with a linked order while preserving the sold-stock guard.
- `[ ]` Migration/back-compat plan for existing `batches` documents (none exist in the current database; legacy `cropName`-only safeguards remain in `crop.service.js`)

- **FS04.1 audit (read-only) — existing code:** only `POST /batches` exists (`verifyToken` + `verifyOperator`; controller/service/model reviewed); `createBatch` validates transitional fields and builds a batch from fresh `req.user` with `status: "open"`. Reusable: `verifyToken`/`verifyOperator`, model options (`collection: "batches"`, `versionKey: false`, `autoIndex: false`), `AppError`/`errorHandler` conventions, `ensureCropIndexes()` pattern, and `crop.service.js` delete/rename reference checks (already query `cropId` ObjectId/string + `cropName`). DB currently has 0 batches and only `_id_` index (no backfill needed now). Client `HarvestBatch` type already matches the final shape; current Add Batch form still posts the transitional payload and must change with the server. Missing: `cropId`, `title`, `description`, `image`, `availableKg`, `minOrderKg`, `deliveryCharge`, `operatorEmail`; rename `quantity`→`totalKg`, `price`→`pricePerKg`, drop `unit`; `operatorId` should be ObjectId ref; `category` should be the crop category enum copied from the crop; `district` should come from the batch form (validated 64-district list). Missing validations: positive numeric rules, `minOrderKg <= totalKg`, `deliveryCharge >= 0`, required title/description, `http(s)` image URL, active-crop check, and server-only `availableKg = totalKg`/`status = open`/operator fields. Still to build: public `GET /batches` (open only, 9/page, search/filter/sort) + `GET /batches/:id`, operator owned list/edit (open only, `totalKg >= soldKg`)/status transitions (`open→dispatched`, `open→cancelled`, `dispatched→delivered`; delivered/cancelled final), delete only when no confirmed orders (needs orders module), atomic `availableKg` decrement on validated payment, and order-status sync. Recommended plan: (1) final Batch model + optional indexes, (2) updated create API with active-crop validation + updated Add Batch form together, (3) read APIs + operator listing, (4) edit/status (delete with orders), (5) payments/order sync + admin read-only listing

- `[!]` Final schema must be introduced without breaking existing documents/IDs
- `[ ]` Migration/back-compat plan for existing `batches` documents

**Reference-integrity checks remaining for the final Batch implementation (recorded during FS02.3, re-confirmed in FS02.9 final crop review):**

- `[x]` Add `cropId` (ObjectId ref `crops`) to the final Batch Mongoose schema — done in FS04.2 as required ObjectId with `ref: "Crop"`; `crop.service.js` delete/rename checks already query `cropId` (ObjectId/string) and legacy `cropName`
- `[x]` On batch creation, load the selected crop by `cropId` from MongoDB; reject missing (404) or inactive (400) crops; copy `cropName` and `category` from the stored crop (never trust client input) — done in FS04.3 (verified 52/52 checks); enforces the "inactive crops cannot be used for new batches" rule
- `[x]` Always set `cropId` on new batches — done in FS04.3 (validated ObjectId stored on every new batch; client value cannot override snapshot fields)
- `[ ]` Backfill or migrate legacy `cropName`-only batches (current database has 0 batches, so nothing to backfill; crop delete protection still checks both `cropId` and legacy `cropName`)
- `[ ]` Snapshots decision made in FS04.2: `cropName` and `category` are stored as snapshots at creation time and are not auto-updated on crop rename/category change; decide later whether crop edits should sync `cropId`-linked batches (currently only legacy batches without `cropId` are updated on rename)
- `[ ]` Consider indexes on `batches.cropId`/`operatorId`/`status` and `batches.cropName` when query APIs grow (`autoIndex` is off globally; FS04.4 added the first operator list query filtering `operatorId` and sorting `createdAt`, still no indexes added)
- `[ ]` Legacy batches with `operatorId` stored as a String (transitional schema; none exist in current DB) would not match the ObjectId query in `GET /batches/my-batches` and would need migration
- `[ ]` Crop active check + batch insert are separate operations without a transaction (tiny race if a crop is deactivated/deleted between validation and insert); crop update then legacy-batch rename sync is also sequential (no transaction)
- `[x]` FS04.6.3 uploads the selected image and creates the batch from the final client form.
- `[x]` FS08 wraps batch edits and status transitions in MongoDB transactions. The payment stock decrement is a conditional atomic update. Batch cancellation queues refunds for confirmed paid orders.

## 3.4 `orders` — `[~]` model and buyer APIs complete; checkout and order lifecycle pending

**FS07 API.** All routes use `verifyToken` and `verifyUser`. `POST /orders` accepts `batchId`, `quantityKg` (positive whole JSON number), `buyerPhone` (Bangladeshi mobile), `deliveryDistrict`, and `deliveryAddress`. It validates batch availability and saves a `pending`/`unpaid` order without reserving stock. The response is `201 { message, order }`. `GET /orders/my-orders` returns the buyer's orders newest first as an array. `GET /orders/:id` returns an owned order, with 400 for a malformed ID and 404 for a missing or foreign order. Ownership uses the authenticated buyer ID.

| Field | Type | Requirement |
|---|---|---|
| `_id` | ObjectId | auto |
| `batchId` | ObjectId | reference to `batches` |
| `batchTitle`, `cropName`, `image`, `harvestDate` | Mixed | copied from batch |
| `operatorEmail`, `farmName` | String | copied from batch |
| `buyerId` | ObjectId | authenticated user reference for ownership |
| `buyerName`, `buyerEmail` | String | from logged-in user |
| `buyerPhone`, `deliveryAddress`, `deliveryDistrict` | String | from order form |
| `quantityKg` | Number | kg ordered (whole number) |
| `pricePerKg`, `deliveryCharge` | Number | copied at order time |
| `totalAmount` | Number | `quantityKg × pricePerKg + deliveryCharge`, **server-calculated** |
| `status` | String | `pending` \| `confirmed` \| `dispatched` \| `delivered` \| `failed` \| `cancelled`, default `pending` |
| `paymentStatus` | String | `unpaid` \| `paid` \| `refund_pending`, default `unpaid` |
| `tranId` | String | unique transaction ID sent to Stripe |
| `createdAt` | Date | order time |

> **Batch and order coordination:**
> - **Delete guard (FS07, verified):** `DELETE /batches/:id` preserves the sold-stock check and rejects a batch with any linked order, including pending and confirmed orders. Order creation increments an internal batch revision in the same transaction as the order insert. Deletion matches the revision it read before checking orders to prevent a concurrent create from leaving an orphaned order.
> - **Status synchronization (FS08):** batch dispatch, delivery, and cancellation update affected orders in the same transaction. Paid cancellations queue full refunds.
> - **Concurrency (FS04.5.1–FS04.5.3):** stock decrement on validated payment must be atomic and coordinated with batch edit/status/delete and in-flight orders so stock/orders cannot oversell or overwrite each other.

## 3.5 `payments` ? `[~]` Checkout integration complete; live Stripe sandbox verification deferred to deployment

| Field | Type | Requirement |
|---|---|---|
| `_id` | ObjectId | auto |
| `orderId`, `batchId` | ObjectId | paid order + its batch |
| `tranId` | String | same as order `tranId` |
| `valId` | String | gateway validation ID (valid payments only; Stripe equivalent = payment intent / session ID) |
| `amount` | Number | BDT |
| `currency` | String | `BDT` |
| `status` | String | `PENDING` \| `VALID` \| `FAILED` \| `CANCELLED` |
| `cardType` | String | method returned by gateway (bKash, VISA, …) |
| `buyerEmail`, `operatorEmail`, `cropName` | String | copied for history + analytics |
| `createdAt` | Date | transaction time |

> **Stripe note:** amount/currency must be stored in the same shape so analytics and the
> required transaction tables keep working. Keep `tranId` as our own unique order transaction ID.

## 3.6 Collection relationships (all required)

- `[ ]` `crops` → `batches` (one crop has many batches via `batches.cropId`)
- `[ ]` `users` (operator) → `batches` (via `batches.operatorEmail`)
- `[x]` `batches` → `orders` (via `orders.batchId`)
- `[x]` `users` (buyer) → `orders` (via `orders.buyerId`; email is stored as a snapshot)
- `[x]` Orders link to payments via `orderId` and `tranId`. Each eligible unpaid order can retry after an attempt fails or expires. Attempt records are preserved. One pending or valid attempt per order is enforced.

---

# 4. Logical Workflow (end-to-end)

- `[x]` 1. Register as `user` or `operator`; operator saved with `isVerified: false`
- `[x]` 2. Admin creates crops (master data) — crop CRUD API complete (FS02.3) and admin Manage Crops UI complete (Add/Edit/Activate/Deactivate/Delete + ImgBB upload, FS02.5–FS02.7.3; final review FS02.9)
- `[x]` 3. Admin verifies operator (`isVerified: true`); only verified operators can create batches
- `[x]` 4. A verified operator creates a batch from an **active** crop with `status: 'open'` and `availableKg = totalKg`. FS04.6.3 verified the client upload and creation flow and checked the persisted fields.
- `[~]` 5. The buyer API validates the batch and quantity and saves a `pending`/`unpaid` order with a server-calculated total and unique `tranId`. The client form and Stripe checkout remain pending.
- `[ ]` 6. Payment success → validate with Stripe → order `confirmed`/`paid` + VALID payment record + `availableKg` decremented; failure/cancel → `failed` + FAILED/CANCELLED record
- `[x]` 7. Operator dispatch updates confirmed orders to dispatched. Delivery updates dispatched orders to delivered in the same batch transaction.
- `[x]` 8. Cancelling an open batch cancels confirmed orders and queues paid orders for Stripe refunds. A successful refund changes payment status to `refunded`.

---

# 5. Batch Status Rules

| From | To | Who | Orders effect | Status |
|---|---|---|---|---|
| `open` | `dispatched` | Operator (owner) | confirmed → dispatched | `[~]` batch transition enforced atomically by `PATCH /batches/:id/status` (FS04.5.2, verified 20/20 checks); order update pending Orders module |
| `open` | `cancelled` | Operator (owner) | confirmed → cancelled, `refund_pending` | `[~]` batch transition enforced atomically (FS04.5.2); order cancellation + `refund_pending`/Stripe refund pending Orders module |
| `dispatched` | `delivered` | Operator (owner) | dispatched → delivered | `[~]` batch transition enforced atomically (FS04.5.2); order update pending Orders module |
| `delivered`, `cancelled` | — | — | final, no further change allowed | `[x]` enforced — any change attempt returns `409 "This batch has a final status and cannot be changed."` (FS04.5.2, verified) |
| any other transition | — | — | must be rejected | `[x]` enforced — `409 Cannot change batch status from "<current>" to "<requested>".` (FS04.5.2, verified) |

---

# 6. Business Rules (must be enforced on the server)

- `[x]` Only a **verified** operator can create a batch (FS04.3 API, FS04.6.3 operator form and live verification).
- `[x]` A batch can only be created from a crop with `isActive: true` (FS04.3 API validation and FS04.6.3 live inactive-crop rejection).
- `[ ]` A buyer can order only from a batch with `status: 'open'` **and** `harvestDate` not passed
- `[ ]` `quantityKg` must be a whole number, `>= minOrderKg`, and `<= availableKg`
- `[ ]` `totalAmount` always calculated on the server, never trusted from the client
- `[ ]` `availableKg` decreases **only** after a validated payment; at `0` the batch is Sold Out and cannot be ordered
- `[x]` Operator may edit a batch only while `open`; `totalKg` cannot be set below kg already sold — enforced by `PATCH /batches/:id` (FS04.5.1, verified 24/24 checks: owner-only, open-only `409`, stored `soldKg` rule, server-side `availableKg` recalculation, client `availableKg` rejected)
- `[x]` `DELETE /batches/:id` rejects deletion if stock has sold or any order refers to the batch. FS07 verified pending and confirmed order protection and the concurrent create/delete guard.
- `[x]` A crop used by any batch cannot be deleted; Admin can only deactivate it — server returns `409 "This crop cannot be deleted because one or more batches are using it."` (checked by `cropId` and legacy `cropName`); UI shows the message in a danger toast and keeps the modal open; admin can deactivate via the separate Activate/Deactivate modal (FS02.3/FS02.7.2/FS02.7.3, reviewed FS02.9)
- `[x]` Buyer order APIs return only the authenticated buyer's orders. The buyer dashboard UI is pending.
- `[x]` Operators can view only their own batches and those batches' orders. The API checks ownership before returning buyer information.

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
| Home | `/` | Public | `[x]` live batch preview |
| Harvest Batches | `/batches` | Public | `[x]` live data and server-side search, filters, sorting, and pagination |
| Batch Details | `/batches/[id]` | Public (ordering needs user login) | `[x]` live details and pre-order eligibility UI; order creation pending |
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
| Add Batch | `/dashboard/operator/add-batch` | Operator | `[x]` FS04.6.1 |
| My Batches | `/dashboard/operator/my-batches` | Operator | `[x]` FS04.7 |
| Batch Orders | `/dashboard/operator/my-batches/[id]` | Operator | `[x]` owned batch orders and summary |
| Admin Dashboard | `/dashboard/admin` | Admin | `[~]` placeholder overview only: FS03.7 removed the old pending-operator verification UI and added a pointer card linking to Manage Users; analytics stats and chart still pending |
| Manage Crops | `/dashboard/admin/crops` | Admin | `[x]` list UI with real data + states (FS02.5); Add Crop modal wired to ImgBB upload + `POST /crops` with refresh (FS02.6.2); Edit Crop modal wired to `PATCH /crops/:id` with optional image replacement + refresh (FS02.7.1); Activate/Deactivate wired through a reusable HeroUI confirmation modal with toasts + refresh (FS02.7.2); Delete wired through a HeroUI confirmation modal with permanent-deletion warning, 409/error toast, and refresh (FS02.7.3) |
| Manage Users | `/dashboard/admin/users` | Admin | `[x]` page + real `GET /admin/users` table with loading/error/empty states (FS03.4, 51/51 checks): photo/initials avatar, name, email, role chip, district, joined date, operator farm/phone and verification chip; role filter HeroUI Select (FS03.5, 16/16 checks): All Roles/User/Operator/Admin, default All Roles, fetches `/admin/users` or `/admin/users?role=...`; Verify/Unverify actions through one reusable HeroUI confirmation modal (FS03.6, 16/16 checks): `PATCH /admin/users/:id/verify` / `/unverify`, loading + duplicate-submit guard, success/danger toasts, table refresh preserving the selected filter, modal stays open on failure; FS03.7 final review complete (old overview UI + legacy endpoints removed, this page/API unchanged) |
| All Batches | `/dashboard/admin/batches` | Admin | `[ ]` |
| Transactions | `/dashboard/admin/transactions` | Admin | `[ ]` |
| Profile | `/dashboard/profile` | All logged-in | `[x]` |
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

- `[x]` User and Operator registration accepts an optional profile photo with preview and removal. Upload runs after authenticated signup. If upload fails, the account remains usable and My Profile is available to retry.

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
- `[x]` "Open Harvest Batches" displays up to six newest open batches with stock using `GET /batches/latest` and the shared animated card.
- `[x]` Cards equal height/width, with image, title, crop name, district, harvest date, price/kg, available kg, farm name, View Details
- `[x]` "How KrishiHaat Works" — 4 steps: Choose a Harvest → Pre-order in kg → Pay Securely → Get It Delivered After Harvest
- `[x]` Extra section: "Crops in Season" (+ trust points), theme-consistent and professional
- `[!]` "How It Works" step still mentions "SSLCommerz sandbox" wording → update to Stripe when payments are implemented

---

# 10. Harvest Batches, Batch Details & Pre-Order

## 10.1 `/batches`

- `[x]` Responsive grid 3 / 2 / 1 columns uses the live public API.
- `[x]` Same card component as Home
- `[x]` `availableKg: 0` shows Sold Out badge and disables ordering
- `[x]` Friendly empty state
- `[x]` Search, filters, sorts, and nine-item pagination use the public API. Loading, error/retry, and empty states are displayed.

## 10.2 `/batches/[id]`

- `[x]` Large image, title, crop name and category from `GET /batches/:id`.
- `[x]` Description, district, harvest date, price/kg, minimum order, and delivery charge.
- `[x]` `availableKg` out of `totalKg` with a stock progress bar.
- `[x]` Operator summary with farm name, operator name, and district.
- `[x]` Invalid, missing, and non-open batches use the existing `notFound()` UI.

## 10.3 Pre-order flow (users only)

- `[x]` Pre-order Now opens the form for eligible authenticated buyers.
- `[x]` Signed-out visitors on eligible batches are sent to `/login` with the batch detail return URL.
- `[x]` Operators and admins are ineligible with a buyer-only explanation on otherwise eligible batches.
- `[x]` Sold-out and expired-harvest batches show disabled pre-order with a reason. Non-open batches use the public not-found UI.
- `[x]` HeroUI order form displays read-only buyer name and email, prefills available phone, district and address, and accepts quantity in kilograms.
- `[x]` Live BDT preview shows subtotal, delivery charge, and total. The confirmation uses the saved order and its server-calculated total.
- `[x]` Client validates whole-number quantity against the batch minimum and available stock.
- `[x]` Server-side quantity validation checks whole kilograms, the minimum order, and available stock.
- `[~]` The server recalculates the total and creates a `pending`/`unpaid` order with a unique `tranId`. Stripe payment initialization is pending.
- `[x]` The form submits only the five accepted fields, prevents duplicate in-flight submissions, and preserves values after errors. The saved summary shows pending order and unpaid payment status. Pay Now opens Stripe Checkout.

---

# 11. Dashboard Layout

- `[x]` One responsive dashboard layout
- `[x]` Collapsible sidebar (desktop icon rail + mobile Sheet drawer)
- `[x]` Top bar with user photo, name, role
- `[x]` Link back to Home
- `[x]` Sidebar menu changes by role
- `[x]` Full-width dashboard, consistent theme
- `[x]` Operator and Admin overview numbers come from MongoDB aggregation pipelines.
- `[~]` Sidebar items for unimplemented pages are currently disabled placeholders — Manage Crops (FS02.5) and Manage Users (FS03.4) links are enabled in the admin sidebar; remaining unimplemented items stay disabled until their pages are built

---

# 12. User Dashboard (`user`)

## 12.1 `/dashboard/user` (Overview)

- `[x]` `GET /orders/stats` aggregates total orders, active orders (confirmed + dispatched), paid kilograms, and valid payment totals for the authenticated buyer. Orders awaiting refunds or already refunded are excluded from purchased kilograms and spend.

## 12.2 `/dashboard/user/orders` (My Orders)

- `[x]` My Orders shows batch image, title, farm, quantity, amount, harvest date, and order/payment badges in mobile cards and a desktop table.
- `[x]` Status styles and All, Pending, Confirmed, Dispatched, Delivered, Cancelled, and Failed filtering.
- `[x]` Eligible unpaid orders have Pay Now or Retry. Checkout rechecks eligibility.

## 12.3 `/dashboard/user/payments` (Payment History)

- `[x]` `GET /payments/my` returns the buyer's terminal attempts. Payment History displays batch/crop, amount, transaction ID, method, status, refund state when available, and date in a responsive table.
- `[x]` Sidebar links and loading, error, and empty states.

---

# 13. Operator Dashboard (`operator`)

## 13.1 `/dashboard/operator` (Overview)

- `[x]` Verification banner when not verified
- `[x]` `GET /operator/stats` aggregates Total Batches, Open Batches, Total Orders, Total Kg Sold, and Total Revenue. Revenue is the sum of VALID payments for owned batches and is shown as gross revenue.

## 13.2 `/dashboard/operator/add-batch`

- `[x]` Only for verified operators (server + UI)
- `[x]` FS04.6.1 uses `/dashboard/operator/add-batch` for the page and both navigation links.
- `[x]` Final form includes the active crop dropdown, title, description, local image selection, district, future harvest date, total kg, price per kg, minimum order kg, and delivery charge. Total kg, price per kg, and minimum order kg must be positive. Minimum order kg cannot exceed total kg. Delivery charge can be zero.
- `[x]` Operator name, email, and farm name are read-only and come from the authenticated session. Create Batch runs local validation before uploading.
- `[x]` FS04.6.2 previews, replaces, removes, and validates the selected image locally. The shared ImgBB endpoint accepts admins and verified operators. Verified with a browser fixture and mocked ImgBB.
- `[x]` FS04.6.3 validates on submit, uploads the image, and sends the ten accepted fields to `POST /batches`. The form prevents duplicate submission, shows a success toast and resets after creation, and preserves inputs when a request fails. The API sets `status: 'open'` and `availableKg = totalKg`.
- Retrying after a failed create request uploads the image again. The shared upload flow does not delete images left on ImgBB after a failed create.

## 13.3 `/dashboard/operator/my-batches`

- `[x]` Backend list API ready: `GET /batches/my-batches` (FS04.4, verified 13/13 checks) — operator-only (verified or unverified can view), own batches only from fresh `req.user`, all statuses, newest `createdAt` first, raw array / `[]` when empty; no pagination or filters
- `[x]` Backend update API ready: `PATCH /batches/:id` (FS04.5.1, verified 24/24 checks) — owner-only from fresh `req.user`, `open` batches only, editable fields validated, `totalKg >= soldKg`, server recalculates `availableKg`, client `availableKg` rejected
- `[x]` FS04.7 displays owned batches in a responsive HeroUI table with image, title, crop, district, harvest date, price/kg, available/total stock, status chips, and actions. The operator sidebar link is enabled for verified and unverified operators. The page has loading, error/retry, and empty states.
- `[x]` FS04.8 edits open batches through `PATCH /batches/:id`, validates total stock against sold stock, and refreshes the table after saving. Crop and operator data remain unchanged. Verified operators can optionally replace the image through the shared ImgBB upload route. Unverified operators can edit other fields.
- `[x]` Backend delete API rejects sold batches and batches with any order. The conditional delete matches the owner, stock values, and order revision.
- `[x]` FS04.9 Delete opens a HeroUI confirmation and calls `DELETE /batches/:id`. Sold batches have Delete disabled. API rejections, including linked orders, keep the confirmation open.
- `[x]` Backend status API ready: `PATCH /batches/:id/status` (FS04.5.2, verified 20/20 checks) — owner-only from fresh `req.user`, accepts only `status`, enforces `open → dispatched`, `open → cancelled`, `dispatched → delivered`, rejects final/invalid transitions atomically, updates only `status`
- `[x]` FS04.9 Update Status confirms the allowed transitions through a HeroUI modal and calls `PATCH /batches/:id/status`. Delivered and cancelled batches have Update Status disabled. Both action modals guard duplicate submits, show toasts, and refresh the table after success.
- `[x]` View Orders opens the owned batch's order page.
- `[x]` FS04.10 reviewed verified-operator creation, owned listing, open-only edits, and the new delete and status actions against this checklist. Prior verification covers creation, listing, and editing. New live checks cover the three transitions, sold-stock and final-status restrictions, duplicate-submit prevention, delete success, and stale-stock rejection. Later FS07 and FS08 added confirmed-order protection, order-status synchronization, Stripe refund handling, and concurrency-safe stock editing.

## 13.4 `/dashboard/operator/my-batches/[id]` (Batch Orders)

- `[x]` `GET /batches/:id/orders` returns only the owning operator's batch orders, with buyer name and phone, delivery district and address, kg, amount, order status, and payment status.
- `[x]` The responsive page shows total orders, kg sold, kg left, and gross revenue from VALID payments. Loading, errors, and empty results are handled.

---

# 14. Admin Dashboard (`admin`)

## 14.1 `/dashboard/admin` (Overview analytics)

- `[x]` Admin-only `GET /admin/stats` aggregates total accounts, operators, operators pending verification, batches, and gross BDT revenue from VALID payments.
- `[x]` Orders by Month displays the latest six UTC calendar months from MongoDB, including zero-order months. The responsive bar chart uses CSS and readable month labels and counts.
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

- `[x]` The read-only table shows each batch's operator, crop, harvest date, sold/total kilograms, and status.
- `[x]` Admin-only `GET /admin/batches?status=...` filters by open, dispatched, delivered, or cancelled.

## 14.5 `/dashboard/admin/transactions`

- `[x]` Transactions displays transaction ID, buyer and operator emails, crop, amount, method, status, and date.
- `[x]` Admin-only `GET /admin/payments?status=...` filters terminal attempts by VALID, FAILED, or CANCELLED.
- `[x]` The gross platform VALID revenue is independent of the selected status and appears above the table.
- `[x]` Both lists have sidebar links, horizontally scrollable tables, and loading, error, and empty states.

---

# 15. Shared Profile (`/dashboard/profile`)

- `[x]` My Profile is available to users, operators, and admins.
- `[x]` BetterAuth saves name, photo, phone, district, address, and operator farm name for the authenticated account.
- `[x]` Email, role, and verification status are read-only and protected by BetterAuth.
- `[x]` JWT and server data refresh after saving so Navbar and Dashboard update without another login. The shared HeroUI avatar falls back from photo to initials to an icon. Existing Google photos are preserved unless replaced.

---

# 16. Stripe Payment Integration (replaces SSLCommerz)

**FS08 backend contract.** `POST /payments/checkout/:orderId` returns `{ url }` to the owning buyer. `POST /payments/checkout/:orderId/cancel` expires an open Checkout Session. `POST /payments/webhook` verifies Stripe's signature on the raw body and retrieves Checkout and PaymentIntent data before fulfillment. The Express return URLs forward to the client, which requests authenticated, server-verified payment status. Verified paid orders atomically deduct stock and become confirmed, or keep a VALID payment and enter the refund workflow if ineligible. Batch edits and status synchronization use MongoDB transactions. An eligible unpaid order can have multiple attempts, with only one pending or valid attempt at a time. Each paid attempt can record one confirmed full refund. A successful full refund changes the order's payment status to `refunded`.

Set `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and `STRIPE_RETURN_BASE_URL` on the server. See the FS08 entry in AGENTS.md for sandbox webhook setup and verified checks. Payment result pages are implemented. Webhook deployment configuration and live sandbox verification are deferred.


- `[x]` Official Stripe SDK installed on the server. Sandbox secrets are server-only.
- `[ ]` Publishable key (if used) via client environment variable, never the secret key
- `[x]` Checkout uses the full stored order amount in BDT minor units. A real sandbox session was created and retrieved for the reported BDT 1,300 order without a webhook secret. A repeated Checkout request reused the session. Test-card payment remains pending.
- `[ ]` Flow step 1: client calls protected `POST /api/orders` (or `/api/payment/init`)
- `[x]` Flow step 2: server validates rules, calculates `totalAmount`, and saves order `pending`/`unpaid` with unique `tranId`.
- `[x]` Server creates or reuses Checkout with trusted pricing, order metadata, and configured server URLs.
- `[x]` Pay Now opens the backend-provided Stripe Checkout URL.
- `[x]` The webhook verifies the Stripe signature and retrieves Stripe payment data before fulfillment.
- `[x]` Verified eligible payments confirm the order, record a VALID payment, and deduct stock atomically.
- `[x]` Terminal failure and expiration update payment and order state. The protected cancel endpoint expires an open Checkout Session.
- `[x]` `/payment/success` shows server-verified payment state, batch, kilograms, amount, transaction ID, and a My Orders link.
- `[x]` `/payment/fail` and `/payment/cancel` show the verified attempt outcome, a link back to the batch, and retry for eligible unpaid orders. They only state that no charge was made after a verified terminal unpaid attempt.
- `[ ]` Test with Stripe test cards; **never trust the amount sent by the client**
- `[~]` Set `STRIPE_RETURN_BASE_URL` to the deployed Express HTTPS URL and `CLIENT_URL` to the Next.js site. Live verification is deferred to deployment.

---

# 17. AI Integration (Google Gemini — must)

- `[x]` UI: `/ai-assistant` page reachable from the navbar, with a small AI badge in desktop and mobile navigation.
- `[x]` Clean interface with welcome message and suggested questions
- `[x]` Chat input, conversation state, loading state UI, error state UI
- `[x]` Buyer-only `POST /ai/chat` uses the official Gemini SDK through the Express AI module.
- `[x]` The Gemini key is server-only and the client calls the Express API.
- `[x]` The instruction keeps Gemini focused on harvest discovery and KrishiHaat help. The request includes a bounded sample of active crops and open batches plus recent conversation turns.
- `[x]` Gemini interprets preferences. MongoDB applies crop, category, district, quantity, and budget filters. Batch names, prices, and stock in discovery replies come from server queries.
- `[x]` Loading, retry, signed-out access, and friendly validation, provider, and quota errors.
- `[x]` README documents the feature and server-only configuration.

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

- `[x]` The public controls use the API for title/crop search, category/district filters, and latest, price, and harvest-date sorting.
- `[x]` The API runs search, filters, and sorting in MongoDB.
- `[x]` Filters stored in the URL so a reload keeps the same results (`useSearchParams` + `router.push`)
- `[x]` API: `GET /batches?search=mango&category=Fruit&district=Rajshahi&sort=price-asc` (current Express routes omit `/api`).
- `[x]` Query built in the batch service.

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
| Buyer orders, buyer payments, and buyer AI | `verifyToken`, `verifyUser` | `[x]` Buyer order, Checkout, payment history, and `POST /ai/chat` endpoints use both middleware. |
| `POST /api/batches`, `PATCH /api/batches/:id`, `DELETE /api/batches/:id`, `PATCH /api/batches/:id/status`, `GET /api/batches/:id/orders`, `GET /api/operator/stats` | `verifyToken`, `verifyOperator` | `[~]` `POST /batches` final create API (active-crop validation, FS04.3), `PATCH /batches/:id` update API (owner-only, open-only, stock recalculation, FS04.5.1, verified 24/24 checks), `PATCH /batches/:id/status` status API (owner-only, allowed transitions only, conditional atomic update, FS04.5.2, verified 20/20 checks), and `DELETE /batches/:id` delete API (owner-only, temporary sold-stock protection, conditional atomic delete, FS04.5.3, verified 18/18 checks) exist with no `/api` prefix and use `verifyOperatorRole` so unverified owners can manage existing batches; batch orders/stats missing |
| `GET /api/batches/my-batches` | `verifyToken`, `verifyOperatorRole` (operator role; verification not required for viewing) | `[x]` `GET /batches/my-batches` exists (no `/api` prefix, FS04.4, verified 13/13 checks); own batches only, all statuses, newest first, raw array / `[]`; unverified operators allowed to view while `POST /batches` stays blocked |
| `POST/PATCH/DELETE /api/crops`, `GET /api/admin/users`, `PATCH /api/admin/users/:id/verify`, `GET /api/admin/batches`, `GET /api/admin/payments`, `GET /api/admin/stats` | `verifyToken`, `verifyAdmin` | `[~]` `POST /crops`, `GET /crops/all`, `PATCH /crops/:id`, `DELETE /crops/:id` exist (no `/api` prefix); `GET /admin/users`, `PATCH /admin/users/:id/verify`, `PATCH /admin/users/:id/unverify` exist (no `/api` prefix, FS03.2/FS03.3); operator pending/verify exist; admin batches, payments, stats missing |
| `GET /api/batches`, `GET /api/batches/:id`, `GET /api/crops` | Public | `[x]` `GET /batches`, `GET /batches/:id`, `GET /batches/latest`, and `GET /crops` require no token and use no `/api` prefix |

- Preserved route: `GET /crops/active` → `verifyToken`, `verifyVerifiedOperatorOrAdmin` (verified operator or admin) returns active crops (added FS02.2, preserved FS02.3).

---

# 23. Challenge 3 — Server-Side Pagination

- `[x]` Previous / Next buttons and page numbers in the UI
- `[x]` The listing uses the backend's nine-item page and pagination metadata.
- `[x]` Backend reads `page` and accepts optional `limit=9`.
- `[x]` Backend returns `batches`, `total`, `page`, `totalPages`, and `perPage`.
- `[x]` The URL and API page reset to 1 when search, filters, or sort changes.
- `[x]` API reads the page and matching document count in parallel, with a second page query if a request is clamped to the last page.

---

# 24. Challenge 4 — No Overselling

- `[x]` Atomic conditional update after payment validation:
  `findOneAndUpdate({ _id: batchId, status: 'open', availableKg: { $gte: quantityKg } }, { $inc: { availableKg: -quantityKg } }, { new: true })`
- `[~]` Verified ineligible payments are recorded and queued for refund. The client displays the verified refund state.
- `[x]` Payment stock deduction uses conditional `$inc`, with transaction-safe batch editing.
- `[x]` Concurrent payments for the last stock were exercised with mocked Stripe and real MongoDB.

---

# 25. Optional Requirements (2–5 for differentiation, no marks)

- `[ ]` Rating & review after delivery (1–5 stars + short review; average rating on batch cards)
- `[ ]` Second Gemini feature (e.g. AI batch description writer, storage tips, price suggestion)
- `[x]` OPT01 — Buyers can download a PDF invoice for a paid order from My Orders. It uses the existing ownership-protected order details API and the stored BDT amounts. The browser download and unpaid-button visibility were checked.
- `[x]` OPT02 — The desktop and mobile navbar switch the public interface between English and Bangla. The choice persists in localStorage and updates the document language. The existing routes and API values are preserved. A browser check covered refresh, mobile layout, filtering, search, sorting, pagination and the buyer login return links.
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
2. **Add Batch route** resolved in FS04.6.1. The page and navigation use `/dashboard/operator/add-batch`.
   → Decision: rename and update the sidebar link, or add a redirect.
3. **Admin overview:** current `/dashboard/admin` is operator verification; required overview analytics
   belongs there and verification belongs to `/dashboard/admin/users`.
   → Decision: move verification UI to the users page when it is built.
4. **Batch schema:** transitional (`quantity`, `price`, string `operatorId`) vs final
   (`totalKg`, `availableKg`, `pricePerKg`, `minOrderKg`, `deliveryCharge`, `cropId`, ObjectId refs).
   → Decision: introduce the final schema with a migration/back-compat plan.
5. **Env files:** client uses `.env` instead of `.env.local`; `GEMINI_API_KEY` is server-only;
   client `.env.example` is still gitignored. Server side is fixed: `.env.example` is trackable and
   server env validation + fail-fast DB startup are implemented (FS01.2.1). FS02.6.2 uses the
   server-only `IMGBB_API_KEY` in the client `.env` from the Next.js route handler
   `src/app/api/uploads/image/route.ts` (not exposed via `NEXT_PUBLIC_`); it must be set on the
   deployment host for crop image uploads.
6. **Commit counts:** 17 client / 7 server vs required 20 / 12.
7. **README:** still the default Next.js README.
8. **Crop listing access (resolved in FS02.3):** public `GET /crops` now returns active crops only; `GET /crops/all` is Admin only and returns all crops; `GET /crops/active` is preserved for verified operators/admins. Routes still have no `/api` prefix (see deviation 1).

---

# 28. Historical Build Order

1. **Public batches:** Home, the harvest listing, and batch details use the public APIs. The pre-order form, payments, and coordinated `/api` prefix migration remain pending.
2. **Operator features:** Batch management, deletion protection, order-status synchronization, and refund queuing are implemented. View Orders remains disabled. Batch orders and operator stats aggregation are pending.
3. **Orders + Stripe:** The server implements Checkout, verified fulfillment, and refund reconciliation. Configure the deployed webhook and verify with a live Stripe sandbox.
4. **Admin features:** crops CRUD (list UI done in FS02.5; Add Crop fully wired to ImgBB upload + `POST /crops` in FS02.6.2; Edit Crop modal wired to `PATCH /crops/:id` with optional image replacement in FS02.7.1; Activate/Deactivate wired through one reusable HeroUI confirmation modal in FS02.7.2; Delete wired through a HeroUI confirmation modal with 409/error handling in FS02.7.3), users management complete and reviewed (APIs in FS03.2/FS03.3; `/dashboard/admin/users` table UI in FS03.4, role filter in FS03.5, Verify/Unverify modal in FS03.6; FS03.7 removed the legacy overview verification UI and legacy `/admin/operators/...` endpoints), all batches, transactions, overview analytics + chart.
5. **Shared profile:** `/dashboard/profile` with image upload.
6. **Batch details + pre-order UI:** real data, order form, live price summary, role/sold-out guards.
7. **AI:** Gemini chat and live crop and batch discovery are implemented (FS13).
8. **Polish:** 404 page, loading skeletons, empty states, confirmation modals, seed data, README, env cleanup, deployment, commit count top-up.

---

# 29. FS14 — Final Original Assignment Review

This table records the current result of comparing the full Assignment-10_CAT_0008 brief supplied by the developer with both repositories. It supersedes older implementation notes and unchecked boxes above. Stripe sandbox Checkout is the approved gateway. Optional differentiation features are excluded.

| Original requirement | Status | Evidence or outstanding work |
|---|---|---|
| Project theme, three roles and intended workflow | Completed | Verified operators publish harvests from the crop catalogue. Buyers reserve by kg and pay online. Admin manages platform data and analytics. |
| Meaningful Git history, client 20 and server 12 minimum | Completed | 35 client and 21 server non-merge commits inspected. Even excluding initial scaffolding, counts are 34 and 20. |
| README with name, purpose, features, npm packages, source links, live URL and admin credentials | Partially Completed | Added setup, features, packages and repository links. Deployed URL and disposable examiner credentials remain outstanding. |
| Client and server environment configuration and credential security | Completed | Ignored client .env.local and server .env. Templates are trackable. BetterAuth production requires a secret. Stripe and Gemini keys stay on Express, and ImgBB stays on the Next.js server. |
| Feature-based backend and prescribed stack | Completed | Express feature modules use routes, controllers and services. Mongoose stores domain data, BetterAuth manages users and auth, and the frontend uses Next.js, HeroUI and Motion. AI uses existing crop and batch models. |
| Five application collections and relationships | Completed | Configured MongoDB contains BetterAuth `user` and domain `crops`, `batches`, `orders`, `payments`, plus BetterAuth-managed auth collections. Models cover profiles, snapshots, references, status and timestamps. Stripe fields replace SSLCommerz-specific fields. |
| Registration and session identity | Completed | Full name, email, password rules, phone, district and role selection, with operator farm name required. Signup role and verification defaults are server-controlled. Optional photo upload retains the authenticated account on image failure. |
| Email/password, return-to-login and signed-in auth page redirects | Completed | Login validation, toasts and return URL handling. Signed-in access to login or registration resolves through the role dashboard. |
| Google login and default buyer role | Partially Completed | OAuth provider and role default are wired. Interactive Google login needs a manual check using deployed origins. |
| Verification banner and verified batch mutations | Completed | Unverified operators can read their own dashboard and batch data. Add, edit, delete and status changes require a verified operator on Express. |
| Sticky Navbar and mobile menu | Completed | Brand, public navigation, active route, login/register and authenticated avatar menu with role, dashboard and logout. |
| Footer | Completed | Brand, tagline, links, categories, contact, copyright and social icons including X. |
| Public layout, About and required route access | Completed | Source routes for Home, batches, details, About, auth, payment outcomes, dashboards and shared profile. Dashboard routes enforce role access. |
| Home hero, Motion, latest six and extra sections | Completed | Browse and sell calls to action, animated hero/cards, latest open in-stock feed, four-step workflow and themed extra content. |
| Harvest grid, cards and sold-out states | Completed | Shared responsive cards with the required fields. Open sold-out batches appear with a badge. Empty, error and loading UI are present. |
| Batch details and pre-order eligibility | Completed | Details and operator summary include required fields. Unknown IDs show custom 404. Existing closed, sold-out and past-harvest batches explain ordering restrictions. Buyers retain the login return URL. |
| Pre-order form, quantity and trusted prices | Completed | Buyer identity is read-only. Phone, address, district, whole kg, minimum and stock are validated. UI calculates a live estimate and the server calculates and stores the authoritative amount. Order creation leaves stock unchanged and starts Checkout. |
| Dashboard shell | Completed | Role-specific navigation, collapsible sidebar, full-width responsive shell, top-bar profile and Home link. |
| Buyer overview | Completed | Total orders, confirmed/dispatched active orders, purchased kg and total BDT spent from owned data. |
| Buyer My Orders | Completed | Required batch and order fields, status filter, colored status and payment indicators, and eligible payment retries. |
| Buyer Payment History | Completed | Owned terminal payment attempts with batch or crop, amount, transaction ID, method, status and date. |
| Operator overview | Completed | MongoDB aggregates owned total/open batches, sold kg and gross VALID revenue. Verification banner retained. |
| Operator Add Batch | Completed | Active crop selection, image, future harvest and validated quantities/prices. Operator fields come from the session. New batches are open with full available stock. Zero delivery charge remains supported for the agreed free-delivery case. |
| Operator My Batches and status rules | Completed | Required fields including sold/total, open-only edit, sold-stock floor, guarded deletion, valid transitions and owned View Orders. Cancellation confirms that paid orders enter Refund Pending. Row actions use consistent sizing, icons and distinct colors. |
| Operator Batch Orders | Completed | Owned buyer and delivery details, kg, amount and order/payment status, plus total orders, kg sold, kg left and revenue. |
| Admin overview and analytics chart | Completed | MongoDB aggregates users, operators awaiting verification, batches, gross VALID revenue and monthly orders for the chart. |
| Admin Manage Crops | Completed | CRUD and activation with confirmation. Crops used by any batch cannot be deleted. Total, active and inactive counts are derived from the existing crop list and its refreshes. |
| Admin Manage Users | Completed | Required profile fields, role filter and verification actions for operators. |
| Admin All Batches and Transactions | Completed | Read-only batch list and transactions, server-side status filters, required columns and total VALID revenue. |
| Shared profile | Completed | Editable name, photo, phone, district, address and operator farm name. Email, role and verification are protected. Avatar and name refresh in both navigation areas. |
| Stripe Checkout, records and retries | Completed | Uses trusted BDT amounts, signed provider webhooks and session/order/amount/currency checks. Attempts record VALID, FAILED or CANCELLED. Unpaid failed orders can retry. Successful payment, deduction and refund handling are idempotent. |
| Stripe success, failure and cancellation pages | Completed | Reads verified status and shows order and transaction details or a retry/back-to-batch action. Cancelling prompts for confirmation. Stock conflicts show the refund reason. |
| Operator dispatch, delivery and cancellation synchronization | Completed | MongoDB transactions coordinate batch and order status. Verified paid orders affected by cancellation enter the refund workflow. |
| Gemini | Completed | Buyer-only Express module, system instruction, database-grounded batch discovery, server-only key, navbar placement, loading/errors and README. FS13 recorded a live Gemini smoke test. |
| Loading, custom 404, errors, empties, toasts and confirmations | Completed | Public/dashboard loading UI, farm-themed 404 with Home action, inline error and empty states, action toasts and batch/crop/payment confirmations. |
| Design and responsive requirements | Partially Completed | Source review verified consistent branding, grids, card dimensions, responsive classes, dashboard theme and status badges. Full visual and accessibility checks across devices remain manual. |
| Challenge 1 — server search/filter/sort | Completed | MongoDB title/crop search, category/district filters and price/harvest sorting. Client preserves them in the URL. |
| Challenge 2 — JWT, role middleware and ownership | Completed | Bearer JWT, 401/403 and role guards. Ownership comes from authenticated identity. Batch writes require verification. Express supports assignment /api routes alongside existing endpoints. |
| Challenge 3 — pagination | Completed | Server returns nine per page and count/page metadata. Previous/Next and page numbers are present, and filter changes reset the page. |
| Challenge 4 — atomic stock deduction | Completed | Conditional MongoDB update with sufficient-stock guard and coordinated transaction. A losing verified payment produces a cancelled/refund-pending order without a second deduction. |
| Minimum seed data | Missing | Configured database had 0 crop documents, 1 verified operator, 2 batches, 0 sold-out batches, 0 dispatched/delivered batches and 0 paid orders. Seed at least 8 crops, 2 verified operators, 10 batches covering required states and several genuinely paid Stripe sandbox orders on the demo instance. |
| Deployment, live site and reload | Partially Completed | Both Vercel deployments were supplied. GitHub `main` was still at `15afa3a`, before the local readiness fix `9e15be0`. The exported app passed locally in production mode, while live health and public listing responses still matched the pre-fix behavior. Publish and deploy the fixed revision before retesting the live API, CORS and private route reloads. |
| Stripe sandbox end-to-end | Pending Manual Verification | Use deployed client return URLs, register the Express webhook and signing secret, and manually verify test-card success, failure, cancellation and refund behavior. |
| Final submission | Pending Manual Verification | Verify live seed coverage, admin/verified operator/buyer test accounts and share the live site, repository links and disposable credentials through the assignment submission. |

The final checks passed for the Next.js production build, standalone TypeScript, targeted ESLint and Express JavaScript syntax. The focused HTTP/MongoDB smoke test used isolated fixtures and a Stripe mock. It covered role and ownership guards, trusted pricing, unsigned/invalid webhook rejection, repeat fulfillment, concurrent stock deduction, failed attempts and retries, status synchronization, refund handling and stock edits. Live Stripe and deployment checks remain manual. Configured secrets were kept out of check output.

Homepage follow-up. The latest harvest feed explicitly waits for request-time rendering inside its existing Suspense boundary. The development homepage returned 200 with live batch cards and no reported prerender error. Targeted ESLint, TypeScript and the production build passed.

Final UI polish. Improved secondary text contrast, image-caption legibility, and spacing in the existing public and dashboard layouts. My Profile uses a centered 128–144px avatar above the existing photo controls. The production build and TypeScript passed. Targeted ESLint reported one existing unused suppression in the homepage hero. A full browser review across devices is still pending.

Logout follow-up. Buyer registration and redirect, idle Logout in the dashboard and public menus, and pending state after a real logout click were checked in a browser. All dashboard roles share this control. Enabled and disabled logout cursors were verified in the same flow.

Contrast follow-up. HeroUI's muted text token is separate from the muted surface color. Shared field, action, focus and status colors were adjusted. The Add Crop modal's computed placeholder, Cancel text and close icon contrast ratios were 7.56:1, 7.78:1 and 6.46:1. Its field border measured 4.10:1. The category dropdown, focus ring and modal fit at 390px were checked in the browser.

Operator verification follow-up. Add Batch navigation is available to unverified operators. The route and overview show the same verification warning, and only verified operators reach the existing form. A temporary operator verified both route states.

Authentication form follow-up. Successful email login and registration reset native form values and local controls before redirect. Credential autocomplete remains available to password managers. A clean browser profile verified registration, login, both logouts and empty reopened forms.
