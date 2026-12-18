<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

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
