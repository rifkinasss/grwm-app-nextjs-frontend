# GRWM Login and Admin Monitoring Migration Report

Date: 2026-11-18

## Delivered

- Reduced the unified login card to content height by removing the fixed 650px minimum. Login, password reveal, and forgot-password behavior remain wired.
- Added Admin Monitoring Sales at `/admin/monitoring`, with filters, legacy-derived KPI rules, row details, history selection, follow-up items, spreadsheet diagnostics, and CSV export.
- Added typed preview-only synthetic rows. The route imports them dynamically only when `isDashboardDemoEnabled()` returns true; without that explicit development gate, the page calls `requireRole("admin")`.
- Added local filtering and CSV serialization, including spreadsheet formula escaping. Refresh and spreadsheet diagnostics disclose that Sheets is not connected; refresh does not claim to fetch live data.
- Scoped Next output tracing to the app root in `next.config.ts`.
- Corrected the Monitoring eyebrow foreground from `#e60012` to `#d00010`; contrast on `#fff0f2` is 5.15:1 (previously 4.34:1).

## Files

- `src/app/(auth)/auth.css`
- `src/app/admin/monitoring/page.tsx`
- `src/features/admin-monitoring-sales/model.ts`
- `src/features/admin-monitoring-sales/data/monitoring.mock.ts`
- `src/features/admin-monitoring-sales/components/monitoring-sales.tsx`
- `next.config.ts`
- `tests/login-ui.test.mjs`
- `tests/admin-monitoring.test.mjs`
- `docs/ADMIN_MONITORING_MIGRATION_REPORT.md`
- `docs/RUNTIME_ERROR_INVESTIGATION.md`
- `anti-slop/audit-002-2026-11-18.md`

## Browser verification

- Chrome rendered `/login` and `/admin/monitoring` in local development preview. Login’s password visibility toggle changed its accessible label; submitting the empty form was stopped by native required-field validation before a request could create a session. No successful login was simulated.
- Monitoring search for `DEMO-002` reduced the table to one row and recalculated visible KPIs. The row detail dialog opened with follow-up and activity history. Selecting 30 days produced the expected date range and explicitly reported that 30-day fixture history is unavailable.
- The CSV action reached Chrome’s Save dialog with the expected `GRWM-Monitoring-2026-11-18` filename. No file was saved, so downloaded file contents were not verified. CSV serialization and formula escaping are covered by tests.
- Refresh feedback, spreadsheet disclosure expansion, mobile navigation, and complete mobile layout could not be confirmed in the browser click-through. A 390 × 844 emulated viewport was selected, but docked DevTools obscured the page capture. Treat these checks as incomplete.
- No legacy Monitoring browser screenshot was available for a side-by-side comparison. Visual parity is not claimed.

## Runtime error result

The historical report of 27 page errors could not be reconstructed: the original Console rows, messages, source links, affected routes, and timestamps were not retained. A cleared reload of Monitoring and the observed Login page had zero error-level Console entries. The visible React DevTools, HMR, and Fast Refresh messages were informational. Network showed an extension-origin script request returning 200, not a page error. Chrome Issues showed three possible improvements, not runtime errors. Current reproduced application errors: **0**. Historical unique-error count and causes: **UNKNOWN**; do not treat the 27 as one duplicate or as 27 distinct errors.

See `docs/RUNTIME_ERROR_INVESTIGATION.md` for evidence, security boundaries, classifications, and remaining verification work.

## Verification status

- ESLint: passed.
- Next route type generation: passed.
- TypeScript (`npx tsc --noEmit`): passed.
- Existing test suite: 20 passed, 0 failed. Node emitted non-failing module-type reparse warnings for TypeScript fixture modules.
- `npm run build -- --webpack`: **passed** (optimized production build, 23 static pages, route compilation and trace finalization). The default Turbopack build produced no progress after starting optimized build for about two minutes and was stopped; the webpack build completed successfully.

## Limits and migration readiness

- Google Sheets is not connected to Monitoring. Production UI has the unavailable state; fixtures are synthetic, static, and only available for 2026-11-18. Non-fixture dates do not show fabricated metrics, and 30-day detail history is explicitly unavailable.
- The preview gate is source-verified and covered by tests: it requires development mode, the explicit flag, and no configured Supabase SSR public credentials. Real protected Admin pages use `requireRole("admin")`. The Admin Sales reference endpoint independently returns 401 without a session and 403 for non-admin profiles. `/api/reference/dealers` only requires a session and returns the shared dealer directory; it is not an Admin route or a sales-record endpoint. No `/api/admin/*` handlers exist.
- The login preview’s empty-form browser check did not create a session; the session API source returns `profile: null` when unauthenticated. This is not a test against a configured Supabase deployment.
- No Monitoring write path exists. Its CSV export is a local browser download; the Sheets client requests read-only scope. No GAS, Sheets, Firebase, Supabase configuration, database migration, or deployment was changed. No other Admin screen was migrated.
- Leaderboard migration is **not ready to proceed** until the historical 27-error report is replaced by captured Console/Network details or confirmed stale, and the remaining browser click-through checks are completed. Current clean reloads reduce immediate concern but do not explain the historical report.
