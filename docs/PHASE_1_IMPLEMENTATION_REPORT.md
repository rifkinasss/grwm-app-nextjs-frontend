# GRWM Phase 1 implementation report

Date: 2026-11-18

## Delivered

- Added Supabase SSR server client, server-only admin client, profile lookup, active-account checks, server role guards, auth audit writes, login attempt limiting, and `proxy.ts` cookie refresh.
- Added Sales and Admin login using the legacy identifier mapping in `profiles`, Supabase email/password authentication, and generic credential errors. Sales login also requires an exact active roster match and matching email from the read-only Google Sheets adapter.
- Added read-only server adapters for `Nama Sales` and `Nama Dealer`, validating expected headers, Honda ID and dealer-code uniqueness, required identifiers, and formatted string values.
- Added protected reference endpoints: Sales roster is Admin-only; dealer directory requires an active authenticated profile.
- Added responsive login UI, role-protected Sales/Admin shells, mobile navigation, and explicit module placeholders. No business metrics or data writes are fabricated.
- Added a SQL migration draft at `supabase/migrations/20261117000000_auth_foundation.sql`. It has not been applied.

## Account provisioning required before login

1. Create a Supabase Auth user for each person with a unique, verified email address. Never import the GAS password, legacy hash, or a synthetic email address.
2. Insert the Auth UUID into `profiles.id`; map Sales Honda ID or normalized Admin username into its unique legacy column. Set the reviewed role and `account_status='active'` only after the person is approved.
3. For Sales, align display name, dealer code and position with the live roster. `Nama Sales` has no active-status column; the profile's explicit active state and a current roster match are required.
4. Confirm password-reset and email-confirmation settings in Supabase Auth, including a first-login/reset flow for provisioned accounts. No password migration is included.
5. Agree an operational cutover time. Supabase cannot revoke GAS cache sessions; old sessions expire under their existing GAS policy. Disable legacy entry points at the coordinated cutover, and require new Supabase credentials. Existing password material is not copied.

## Configuration and runtime blockers

`grwm-app/.env.example` documents required names. No `.env.local` or working Supabase/Google credentials were present during this implementation. Therefore Supabase login, email confirmation, session refresh against a project, Google Sheets API access, and live mismatch behavior have not been integration-tested. The auth endpoints fail closed when configuration is missing.

The login limiter is process-local and will not coordinate across server instances. Add a shared platform rate limiter before a multi-instance or production rollout. Auth audit writes fail closed only for logging (the login result remains available); configure database retention and monitoring before production.

The SQL draft is based on audit 14, not applied or validated against a live Supabase project. Review RLS and provisioning against project settings first. The source GAS app, Firebase, Sheets contents, and deployments were not changed.

## Verification

- `tsc --noEmit`: passed.
- Node contract/rate-limit tests: 4 passed.
- `npm run lint`: passed after the shared responsive hook was updated to use `useSyncExternalStore`.
- `./node_modules/.bin/tsc --noEmit`: passed.
- `node --experimental-strip-types --test tests/*.test.mjs`: 4 passed.
- Production build: not completed. Turbopack could not create a process in this environment; webpack fallback reached `next/font` then failed because `fonts.googleapis.com` is unreachable. The project still imports Inter and Geist Mono through `next/font/google`.
- Browser visual parity and end-to-end authentication: not verified. No configured credentials or browser session were available.

## Phase 1 acceptance

- [x] Login screen supports Sales Honda ID and Admin username modes.
- [x] Unknown identifiers and wrong passwords receive a generic denial; legacy password/hash is never used.
- [x] Inactive or incorrectly mapped profiles cannot log in or access protected page layouts.
- [x] Sales roster mismatch or missing Sheets configuration fails closed and clears the just-created Auth session.
- [x] Admin-only Sales reference endpoint rejects non-Admin callers.
- [x] Logout clears Auth session even when profile lookup fails.
- [ ] Live Supabase/Google integration, account provisioning, password reset, multi-instance throttling, and browser acceptance remain pending configuration and operational review.
