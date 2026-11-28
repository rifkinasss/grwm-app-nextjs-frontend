# GRWM unified login implementation report

Date: 2026-11-18

## Delivered

- Standardized the global font tokens so `font-sans` and `font-heading` resolve through `--font-inter`; the auth screen inherits the root family instead of declaring a conflicting local stack. shadcn components already use Tailwind `font-sans` and now inherit the same token.
- Replaced the Sales/Admin role tabs with one identifier field: Honda ID or Admin username. The browser sends only `identifier` and `password`; role is never supplied by the form.
- Added the screenshot-based two-panel login using the existing GRWM colors, left-side branding, gradient, corner ornaments, heading, supporting copy, badges, footer, right-side form, icons, password visibility control, and forgot-password link.
- Added responsive single-column behavior at 800px, compact layout below 480px, 16px mobile input text, viewport-fit, and safe-area padding.
- Kept `/login` as the only login page. Added a safe `/admin/login` GET redirect to `/login` for old links. Login returns `/admin/dashboard` or `/sales/dashboard` from the server-verified profile role.
- Changed backend mapping to query `legacy_honda_id` and normalized `legacy_admin_username` in parallel. The backend accepts exactly one role-consistent profile mapping, denies missing/ambiguous mappings, checks active status, verifies Supabase credentials, then validates the Sales roster/email when the mapped role is Sales. The Supabase email is never returned to the browser.
- Forgot/reset pages now share the same branded two-panel layout. Their controls remain disabled and state clearly that they do not send email or modify a password.
- The login form always submits real credentials. With Supabase unconfigured, the API returns its generic unavailable response and no session or successful login is fabricated.

## Visual source values

Values follow the existing Admin login declarations in `grwm/Admin.html`:

| Element | Existing value | Implemented |
|---|---:|---:|
| Main shell | max-width 960px, min-height 650px, radius 24px | Same |
| Main shadow | `0 20px 60px rgba(15, 23, 42, 0.10)` | Same |
| Brand panel | 45px padding; linear gradient `#f0051b`, `#dc0014`, `#b90013` | Same |
| Brand wordmark | 34px, weight 900, italic, letter-spacing -1.5px | Same |
| Brand heading | 34px, weight 800, line-height 1.2, letter-spacing -0.8px | Same |
| Form panel | 45px 50px padding | Same |
| Form heading | 28px, weight 800, letter-spacing -0.5px | Same |
| Inputs | 48px height, 11px radius, 13px text on desktop | Same; 16px on phones per iPhone requirement |
| Submit | 48px height, 11px radius, 13px weight 700 | Same |
| Responsive breakpoints | 800px and 480px | Same |

The source Admin CSS declares `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. The global token uses Inter followed by system fallbacks; the login inherits it. This environment previously could not fetch Google Fonts (`fonts.googleapis.com` DNS failure), and no Inter font file is installed in the workspace. Browsers use Inter if installed, otherwise the system fallback. Font asset parity is therefore not confirmed; no remote font fetch is required for build.

## Security checks

- Login API schema no longer accepts `role`; the schema is strict and rejects the old role field.
- Identifier mapping comes from protected `profiles` queries. If a Honda ID and Admin username collide, the mapping is ambiguous and login is denied.
- Passwords, internal emails, and Auth tokens are not returned to the browser.
- Missing Supabase configuration returns a generic unavailable response; it does not simulate a successful login.
- Admin and Sales dashboard and module pages enforce request-time `requireRole` checks. `/dashboard` redirects by the authenticated role.
- `/admin/login` only redirects; it does not render Admin content.

## Validation

- ESLint: passed.
- `next typegen` and `tsc --noEmit`: passed.
- Node tests from the earlier login pass: 8 passed. After replacing the UI preview flow with the development dashboard demo, the current test suite has 7 tests and passed.
- The latest `next build --webpack` passed with `/admin/dashboard` and `/sales/dashboard`; the `/ui-preview/*` routes are removed.
- Login/API runtime smoke checks were not repeated after changing role destination paths. The login API continues to derive role from the verified profile and protected pages keep `requireRole` guards.
- Visual screenshot comparison: not completed. Starting a local server is blocked in this environment (`listen EPERM`), so no Next screenshot could be captured or compared at the same viewport. Source CSS values were matched, but this report does not claim pixel-perfect parity.

## Files

Created or materially changed:

- `src/app/(auth)/auth.css`, `layout.tsx`, `login/page.tsx`, `forgot-password/page.tsx`, `reset-password/page.tsx`
- `src/components/shared/login-form.tsx`
- `src/app/api/auth/login/route.ts`
- `src/lib/auth/identity.ts`
- `src/app/admin/login/route.ts`, `src/app/dashboard/page.tsx`
- `tests/auth-identity.test.mjs`

No GAS source, Sheets, Firebase, Supabase project, account provisioning, database migration, or deployment was changed.
