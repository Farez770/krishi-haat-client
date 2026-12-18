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
