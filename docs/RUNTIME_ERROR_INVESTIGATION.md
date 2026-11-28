# GRWM Runtime Error Investigation

Date: 2026-11-18  
Scope: unified `/login` and Admin Monitoring Sales migration. No unrelated Admin screens reviewed for runtime defects.

## Summary

| Measure | Result |
|---|---|
| Historical Chrome page-error count | 27 reported, underlying entries unavailable |
| Distinct historical root causes | **UNKNOWN** |
| Application error-level entries reproduced in this check | **0** |
| Confirmed scoped correction | 1 contrast defect |
| Leaderboard readiness | **Blocked pending historical error evidence and remaining browser checks** |

The previous report retained only the aggregate count “27 page errors.” It did not preserve Console messages, stack/source links, affected URLs, timestamps, or a HAR. It is therefore impossible to classify each historical entry or safely calculate a unique-error count. The number 27 is not evidence that all entries shared one cause.

## Error inventory and classification

| Observation | Route | Source | Classification | Reproduced? | Severity | Targeted response |
|---|---|---|---|---|---|---|
| Historical aggregate: 27 “page errors” | Route(s) unknown | Console rows and source links not retained | **UNKNOWN** among application, network, extension, asset, hydration, or environment | No; no messages to reproduce | Untriaged | Capture Console with Preserve log, route URL, source/stack, and Network HAR; group by message + stack before changing code. |
| Error-level Console messages after cleared reload | `/admin/monitoring` | None observed | Application errors: none observed | No errors on clean reload | None | No correction indicated by current evidence. |
| Error-level Console messages on observed Login page | `/login` | None observed | Application errors: none observed | No errors observed | None | No correction indicated by current evidence. |
| React DevTools recommendation, HMR connected, Fast Refresh status | Login/Monitoring during development | Next/React development tooling (`forward-logs-shared.ts` in `node_modules/next`) | Environment/development informational output; not an error | Yes, informational only | None | No application correction. |
| Extension script request returned HTTP 200 | Monitoring tab | `chrome-extension://…/js/js.js`, initiated by extension content script | Browser extension traffic, successful request; not a page error | Yes, request observed | None | No application correction. |
| Chrome Issues showed three “possible improvements” | DevTools Issues panel | Browser diagnostics; no error rows or failing source identified | Browser diagnostic, not a runtime error | Yes, diagnostic count observed | None | Inspect individually only if a specific issue maps to application code. |

**Unique runtime error count:** zero application errors were reproduced in this run. The historical unique count remains unknown. The extension request and browser Issues entries are observations, not errors, and are excluded from the count.

## Confirmed correction

Audit finding R-25 measured the 11px Monitoring eyebrow `#e60012` against `#fff0f2` at 4.34:1. The text color is now `#d00010`, measured at 5.15:1, and a test asserts the AA normal-text threshold. The red icon and primary brand color were not changed.

Audit finding R-35 is only partially addressed. Login password visibility and required-field validation were exercised; Monitoring search, a 30-day period selection, and detail dialog were exercised. CSV reached the browser Save dialog but no file was saved, so file contents were not browser-verified. Refresh feedback, spreadsheet disclosure expansion, and mobile navigation/layout were not fully checked.

## Authentication and data boundaries

### Verified from source and tests

- `src/lib/dashboard-demo.ts` enables demo only for `NODE_ENV === "development"`, explicit `GRWM_DASHBOARD_DEMO_ENABLED === "true"`, and absent Supabase URL/publishable key. Tests cover all three conditions.
- `src/app/admin/monitoring/page.tsx` awaits `connection()` before choosing the preview branch. It imports the Monitoring mock only in that branch; otherwise it invokes `requireRole("admin")`.
- `src/lib/auth/require-role.ts` redirects missing profiles to `/login` and mismatched roles to that role’s dashboard.
- `src/app/api/reference/sales/route.ts` returns 401 without a session and 403 unless the profile role is Admin before reading the Sales roster. There are no `/api/admin/*` route handlers in this app.
- `src/app/api/reference/dealers/route.ts` checks for a session but does not restrict role; it returns the shared dealer directory. It is not an Admin route or Sales-record endpoint. Do not describe it as Admin-only.
- The login preview was tested with the required fields empty. Native validation prevented the request; no successful session was fabricated. `/api/auth/session` returns `profile: null` when `getCurrentProfile()` finds no session. Local preview environment had no Supabase public URL/key configured.
- `src/features/admin-monitoring-sales/components/monitoring-sales.tsx` contains no fetch or Sheets mutation. CSV generation is local. `src/lib/google-sheets/client.ts` requests `spreadsheets.readonly` scope; no Sheets write methods or route were found in the scoped implementation.

### Not verified against a live identity provider

No Supabase project was configured for this local UI preview, and no valid credentials were submitted. Therefore live session issuance, refresh, role enforcement with real profiles, and provider behavior were not exercised end-to-end. Source guards and unit/static tests are evidence of intended boundaries, not a production penetration test.

## Visual and interaction checks

| Check | Result |
|---|---|
| Login route rendering and fields | Verified in Chrome local preview |
| Password visibility toggle | Verified; accessible label changed to “Sembunyikan password” |
| Empty login submission | Verified; browser required-field validation stopped submission |
| Login visual alignment/spacing | Rendered, but no reliable viewport-matched legacy comparison available |
| Monitoring search | Verified: `DEMO-002` reduced results to one and recalculated local metrics |
| Period selection | Verified: 30-day range shown; unavailable fixture history labeled rather than fabricated |
| Sales details dialog | Verified: selected row and activity/follow-up content rendered |
| CSV action | Click reached Save dialog with expected `GRWM-Monitoring-2026-11-18` name; no save, so actual downloaded file unverified |
| CSV serialization | Existing unit test verifies BOM/header and spreadsheet formula escaping |
| Monitoring refresh feedback | Not confirmed in browser |
| Spreadsheet integration disclosure | Not confirmed expanded in browser |
| Mobile layout/navigation | Not verified: 390 × 844 emulation was selected, but DevTools obscured the page capture |
| Navigation and empty/error states | Source and automated structural tests reviewed; no complete browser walkthrough |
| Legacy screenshot comparison | Not available for Monitoring; visual parity is not claimed |

## Validation run

- `npm run lint` — **passed**.
- `npx next typegen` — **passed**.
- `npx tsc --noEmit` — **passed**.
- `node --experimental-strip-types --test tests/*.test.mjs` — **20 passed, 0 failed**. Node printed non-failing module-type reparse warnings for TypeScript modules.
- `npm run build` (default Turbopack) — no progress after “Creating an optimized production build” for about two minutes; stopped manually, no compiler error observed.
- `npm run build -- --webpack` — **passed**: optimized build compiled, TypeScript finished, 23 static pages generated, and build traces finalized.
- Browser — local preview checks listed above; not a complete viewport matrix or live-Supabase test.

## Remaining blockers and readiness

1. Recover/capture the original 27 Console entries, or have the reporter confirm the count is stale. Without that evidence, historical root causes cannot be triaged.
2. Finish browser checks for Monitoring refresh feedback, spreadsheet disclosure, mobile off-canvas navigation, mobile overflow, and actual CSV contents (save to a disposable test location if the user wants file-level verification).
3. Complete screenshot comparison at a known viewport if visual parity is an acceptance gate.

Do not start Leaderboard until blockers 1 and 2 are resolved. A clean current Console is encouraging but does not establish the cause or resolution of the prior 27 reports.
