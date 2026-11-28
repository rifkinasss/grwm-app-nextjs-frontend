# GRWM UI First implementation report

Date: 2026-11-18

## Routing follow-up (2026-11-18)

- Removed the `/ui-preview/*` route tree. Development dashboard fixtures now open directly at `/admin/dashboard` and `/sales/dashboard` only when `GRWM_DASHBOARD_DEMO_ENABLED=true` and Supabase SSR is not configured.
- The login API now sends Admin and Sales to their role-specific dashboard URLs. The `/dashboard` entry redirects an authenticated profile by role.
- In production or when Supabase is configured, the role-specific dashboard routes require the matching active profile. The demo uses local sample data only; protected APIs and the existing `/admin` and `/sales` route guards remain.
- Validation after this follow-up: ESLint, `next typegen`, TypeScript, all 7 Node tests, and `next build --webpack` passed. The build manifest includes `/admin/dashboard` and `/sales/dashboard` and has no `/ui-preview/*` routes.
- Runtime screenshots and the viewport matrix were not checked in this follow-up.
- The implementation details below document the original separate UI preview routes before this follow-up.

## Implemented

- Added a shared `(auth)` layout and branded login, forgot-password, and reset-password pages. Password recovery controls are visibly nonfunctional; they do not send email or change credentials.
- Added `GRWM_UI_PREVIEW_ENABLED=true` to `.env.example` and `.env.local`. Preview is enabled only when `NODE_ENV=development` and the flag is exactly `true`.
- Added `/ui-preview/sales` and `/ui-preview/admin` dashboards, plus preview routes for the existing Sales and Admin navigation. Preview screens use no session, Supabase, Sheets, or application business API calls. Preview logout is replaced by a mode label.
- Updated `proxy.ts` to skip Supabase cookie refresh for UI preview routes and preview-only auth pages; the normal SSR refresh path remains active elsewhere.
- Reused the protected Sales/Admin shell and dashboard presentation components in preview. Protected dashboards receive no mock fixtures; they show unavailable-data states until their real read models are connected.
- Added typed mock fixtures under `src/features/ui-preview/fixtures.ts`; the preview route modules are their only runtime consumers.
- Kept existing protected `/sales` and `/admin` layouts using `requireRole`, and placed request-time role checks under Suspense so they are not frozen into a build-time redirect when credentials are absent. Preserved the authentication and Google Sheets API route guards. With missing Supabase public credentials, `getCurrentProfile()` returns no profile; protected pages redirect and reference APIs return 401.
- Kept the existing Supabase SSR server/admin clients, cookie refresh in `proxy.ts`, profile authorization, SQL draft, and read-only Google Sheets repositories. There was no Supabase browser-client module in the existing source inventory, so no browser client was added.
- Removed build-time Google Fonts fetching. CSS now uses `Inter` followed by system font fallbacks. Inter may not be installed on the device, so typography parity is not confirmed.

## Preview and security behavior

| Check | Result |
|---|---|
| Development plus explicit preview flag | Enabled |
| Test/production environment or false/missing flag | Disabled; preview page calls `notFound()` |
| Production build output for `/ui-preview/sales` and `/ui-preview/admin` | Both prerender as status 404 |
| Unauthenticated `GET /api/reference/sales` | 401, `Sesi tidak valid.` |
| Unauthenticated `GET /api/reference/dealers` | 401, `Sesi tidak valid.` |
| Supabase credentials absent | Preview rendering does not construct Supabase clients; real profile lookup returns no profile and remains protected |
| Preview presentation | Only local typed fixtures; no authenticated APIs, Sheets repository, or logout request |

## Files created

- `src/app/(auth)/layout.tsx`
- `src/components/shared/auth-shell-fallback.tsx`
- `src/app/(auth)/forgot-password/page.tsx`
- `src/app/(auth)/reset-password/page.tsx`
- `src/app/ui-preview/sales/page.tsx`
- `src/app/ui-preview/sales/[section]/page.tsx`
- `src/app/ui-preview/admin/page.tsx`
- `src/app/ui-preview/admin/[section]/page.tsx`
- `src/features/sales/components/dashboard.tsx`
- `src/features/admin/components/dashboard.tsx`
- `src/features/ui-preview/fixtures.ts`
- `src/features/ui-preview/module-screen.tsx`
- `src/lib/supabase/config.ts`
- `src/lib/ui-preview.ts`
- `tests/ui-preview.test.mjs`

## Files modified

- `.env.example`, `.env.local`
- `src/app/(auth)/login/page.tsx`, `src/app/layout.tsx`, `src/app/globals.css`
- `src/app/sales/page.tsx`, `src/app/admin/page.tsx`
- `src/app/sales/[section]/page.tsx`, `src/app/admin/[section]/page.tsx`
- `src/components/shared/app-shell.tsx`, `src/components/shared/login-form.tsx`, `src/proxy.ts`
- `src/app/sales/layout.tsx`, `src/app/admin/layout.tsx`
- `src/lib/auth/profile.ts`

No GAS source, Sheets, Firebase, Supabase project, or migration was changed. The SQL migration draft was preserved and not executed. No accounts were provisioned or deployments made.

## Validation

- `npm run lint`: passed.
- `./node_modules/.bin/next typegen && ./node_modules/.bin/tsc --noEmit`: passed.
- `node --experimental-strip-types --test tests/*.test.mjs`: 6 tests passed, covering login limiting, Sales/Dealer sheet contracts, preview environment gating, and missing Supabase configuration detection.
- `./node_modules/.bin/next build --webpack`: passed. The preview routes were status 404 in production prerender output.
- Invoked the built Sales/Dealer reference handlers without cookies: both returned 401.
- Production build reports `/sales` and `/admin` as request-time partial prerender routes; auth checks remain request-bound.
- Starting the local web server for browser screenshots was blocked by the environment (`listen EPERM`); visual rendering and responsive browser checks remain unverified. The report does not claim visual parity.

## Remaining work

- Add real content layouts for individual Journey, Checklist, Playbook, CDB, quiz, roleplay, Admin monitoring, and quiz-management modules. Their preview routes currently show navigation-ready placeholders.
- Connect production dashboard read models to the same dashboard components; the protected dashboards intentionally do not use fixtures.
- Configure Supabase and Google credentials, provision verified accounts, and test real authentication, session refresh, password recovery, and live Sheets access before activation.
- Compare screenshots at the documented desktop, laptop, tablet, Android, and iPhone viewports once an existing authorized reference session and a usable browser are available.
