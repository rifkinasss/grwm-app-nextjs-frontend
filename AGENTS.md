GRWM Migration — Codex Agent Instructions
Scope: grwm-app/ (Next.js target). Put this file at grwm-app/AGENTS.md.
Project: GRWM — Get Ready With Me, Astra Motor Kaltim 1.
These instructions apply to all work within this project unless a more specific, authorized instruction overrides them.

1. Mission
   Migrate the existing GRWM Google Apps Script application in sibling ../grwm/ to the existing grwm-app/ Next.js application, one screen/module at a time, preserving the existing product's appearance, wording, information hierarchy, navigation, and interactions as closely as possible. This is a source-to-target migration, not a redesign.

Current priority: UI first. Implement visual components and interactive local preview states before integrating live Supabase Auth and Google Sheets business data. Preserve previously implemented authentication and adapter code. Do not make live authentication a prerequisite for developing or reviewing visual screens.

Do not assume a module is already migrated based on prior reports: inspect the current working tree first. 2. Source of truth and working directories

- Legacy source (read-only reference): ../grwm/ — Apps Script .js, .html, styles, UI logic, inline assets.
- Target (editable): ./ — Next.js 16 App Router, React, TypeScript, Tailwind CSS v4, shadcn/ui, Lucide React, Recharts where needed.
- Audit documents: ../docs/migration-audit/ if present, or discover their actual location. Reference audits 01–20 and newer reports in docs/; audit claims are not proof of deployed/live behavior.
- If a source file, skill, asset, screenshot, or endpoint cannot be accessed, mark it UNVERIFIED; do not invent a replacement or claim to have checked it.
- Never overwrite or modify ../grwm/ or production deployments as part of a UI migration.
  Read the relevant legacy HTML, CSS, JavaScript, and current target components before writing code. Prefer concrete file/function evidence over assumed layouts or rules.

3. Technology and conventions

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4.
- shadcn/ui is already configured. Reuse existing src/components/ui/ primitives. Do not run create-next-app or shadcn init, replace components.json, or install dependencies without a demonstrated need.
- Inter is the global default font. Use inherited font-sans / configured Inter CSS variables; do not introduce Geist or force unrelated fonts. If Inter assets cannot load offline, disclose the fallback and do not claim font parity.
- Lucide React for icons; check legacy Bootstrap icon shape when fidelity matters.
- For charts, prefer existing shadcn Chart/Recharts implementation; match legacy plot type, line colors, axes, ticks, tooltip, value formatting, and responsive geometry. Do not invent metrics or ranking rules.
- Use existing ESLint, test, package-manager and formatter conventions. Avoid adding packages or changing root workspace settings unless justified by evidence.
- Favor Server Components for noninteractive composition and small Client Components for stateful UI.

4. Visual parity is a requirement
   Brand/design reference (verified in legacy source audits):
   Token Sales Admin
   Primary red #E60012 #E60012
   Background #F8F9FC #F7F9FD
   Main text #111827 #172033
   Border #E5E7EB #E2E8F0
   Font Inter Inter

Additional Admin source baselines: sidebar 250px desktop, 225px at the legacy smaller desktop breakpoint; topbar 86px desktop, 72px at <=768px. Admin switches to off-canvas sidebar at <=768px; do not apply Sales's distinct responsive breakpoint to Admin. Use CSS source and screenshots to verify exact exceptions.

- Keep Sales and Admin styling scoped separately, e.g. .grwm-sales and .grwm-admin or equivalent layout-level variables. Extend the existing globals.css/Tailwind theme mapping; avoid duplicate global resets.
- Preserve card sizes, radii, shadows, grid order, dense tables, sidebar navigation, labels, icons, asset proportions, dialogs, and mobile behavior. Use shadcn primitives without adopting their default visual composition if it differs from legacy.
- Use original GRWM assets (including inline legacy bear/mascot where applicable). Extract/reuse only when source permits; do not generate/recreate assets without a request.
- Mobile: avoid page-wide overflow; keep table/stage-rail scrolling local; use sensible 40–48px tap targets where appropriate, 16px inputs on iOS, 100dvh and safe-area insets, and internal scrolling in dialogs. Do not use global zoom or transform scaling as a responsive fix.
- Screenshot comparison should use the same viewport and state for GAS and Next.js. Useful checkpoints: 1440×900, 1280×800, 1024×768, 768×1024, 390×844, 375×812, 360×800. If screenshots are unavailable, report parity as NOT VERIFIED.

5. Canonical routes and authentication boundary

- Unified public login: /login, implemented under src/app/(auth)/; related future UI: /forgot-password and /reset-password.
- Canonical role-first routes: /admin/dashboard, /admin/monitoring, other /admin/_; /sales/dashboard, other /sales/_.
- Keep safe redirects from the old /dashboard/admin and /dashboard/sales routes if present. Never regress to the old route convention.
- Sales and Admin share the login entry point; Supabase profile role determines post-login destination, not a client-selected role or a username prefix alone.
- Keep real Admin/Sales layouts, Route Handlers and Server Actions protected by existing server-side identity, active-profile, role and ownership checks.
- Existing Supabase Auth foundation, SQL drafts, cookie/session lifecycle, and server-only Google Sheets adapters must be preserved. Do not run SQL migrations or provision identities without authorization.
  Development-only UI preview
- Preview without login is allowed only in the already established development-gated preview mechanism. Follow the existing flag and route structure; do not invent a second bypass mechanism.
- Require NODE_ENV === 'development' and the explicit preview flag, with production returning 404 for preview-only routes.
- Preview may use typed synthetic fixtures and React local state to exercise searching, filtering, sorting, pagination, tabs, dialogs, forms, and charts.
- Preview must not call production business mutation APIs, read privileged business data, mint a fake Supabase session, or expose admin data to Sales.
- Protected production pages must not silently consume preview fixtures or present synthetic numbers as live. When live integration is unavailable, display an honest unavailable/empty state.
- A preview save/publish/delete/send/export must be clearly described as local demo behavior; never report persistence if none occurred. CSV fixtures can be exported only with an explicit demo designation and spreadsheet-formula-injection-safe serialization.

6. Business data model and integration boundaries

- Google Sheets remains the source of truth for business records. Two configured books exist: main GRWM and GRWM Admin Database; externally configured roleplay source spreadsheets may also exist.
- Supabase is for managed authentication, identity mapping, profiles, account/role/status, session and security audit only, not a new source for checklist, quiz, roleplay or learning data.
- Google Sheets API reads/writes happen server-side only, with server-owned credentials. Do not put service-account secrets, Supabase admin/secret keys or FCM tokens into client bundles, logs, fixtures or screenshots.
- Keep Honda ID and dealer code as strings (preserve leading zeros); use verified header-based parsing and fail closed on schema mismatch.
- Relevant live verified headers include Nama Sales (KODE DEALER, HONDA ID, NAMA KARYAWAN, JABATAN, EMAIL) and Nama Dealer (KODE DEALER, Nama Dealer). These headers do not establish row-level uniqueness, email ownership or account activity status.
- Distinguish application role (admin, sales) from job/position labels and S0/S1/S2 checklist eligibility.
- Preserve checklist Result ID per WITA date/Honda ID/session, quiz attempts and frozen discussion snapshots, and notification queue/request IDs. Sheets multi-tab writes are not transactional; future writes require idempotency/concurrency/recovery work. UI migration does not authorize implementing or changing live writes.
- Honor Asia/Makassar WITA date boundaries and legacy formatting rules.
- Keep Firebase FCM service workers, queues, device registration, rules, deep links and delivery infrastructure unchanged until a separately authorized integration phase.

7. Admin UI migration sequence
   First inspect and preserve existing Admin Dashboard and Monitoring Sales; treat recent implementation reports as starting points, not proof of pixel parity. Continue screen by screen in this sequence:
8. Leaderboard — AdminLeaderboard.html, accompanying scripts/styles; ranking metrics and tie behavior only as verified in code.
9. Kuis & Evaluasi — AdminKuisEvaluasi.html, related quiz/evaluation/discussion views.
10. Bank Soal — AdminBankSoal.html, AdminFormKuis.html, form/validation states.
11. Result Roleplay — AdminRoleplay.html, AdminRoleplaySettings.html, RoleplayUI.html, GRWMRoleplay.js; preserve 21-indicator presentation and verified ranking constraints.
12. Laporan — AdminLaporan.html, existing report/filter/export surfaces.
13. Pengaturan — AdminPengaturan.html, related notification/roleplay settings.
14. Additional verified Admin subpages and states, only when present in source.
    Keep sidebar names/order/icons consistent with the current GRWM reference. Do not invent a WhatsApp/Sales Care destination without verification.

After Admin UI parity review, migrate Sales pages in a separately authorized phase, referencing legacy Sales screens and their distinct styling. 8. Module-level workflow (mandatory)
For each screen/module:

1. Inspect source files, target files, related audit and screenshots; identify component structure, states, interactions, backend-bound behaviors and assets.
2. Write a small source-to-target mapping (can be in the module report): legacy component/function → React component/view model → fixture or pending API contract.
3. Reuse existing shell, shared components and shadcn primitives. Implement the complete current module UI with typed props and isolated development-only fixtures.
4. Make only preview-safe interactions functional. Preserve original filter/sort semantics, including three-state sorting (ascending → descending → unsorted) wherever source verifies it.
5. Verify desktop and responsive behavior; inspect browser console when a browser is available, and separate unique root causes from duplicate errors.
6. Run relevant project checks and targeted tests; repair regressions within scope.
7. Record implemented UI, preview-only behavior, unverified parity, backend integration TODOs, failures and risks. Only then proceed to the next independent screen.
   If blocked by an unavailable legacy file, external asset or unavailable tool, state the blocker and work on independent verified sections; do not fabricate a screen or declare completion.
8. Ponytail skills: use when available
   Before editing, discover whether Ponytail skills are installed in the actual Codex environment. Read the locally installed skill instructions rather than assuming invocation syntax or capabilities. Use applicable Ponytail implementation/review/audit/debt/gain workflows where present and relevant:

- Prefer small, reviewable changes, existing APIs and components, minimal dependencies and no speculative abstractions.
- After each module, run available Ponytail code-review/audit guidance and fix confirmed, in-scope regressions.
- Never delete required business rules, security checks, validation, or UI elements merely to reduce line count.
- If Ponytail is unavailable, continue with standard engineering checks and report NOT AVAILABLE; never claim it ran.
- If an audit/review process requires selecting findings for fixes, follow the selected workflow and authorization; do not treat detection as permission to make unrelated changes.

10. Quality gates
    For each changed module, run the commands supported by this project's actual scripts, including where applicable:
    npm run lint
    npx tsc --noEmit
    node --experimental-strip-types --test tests/\*.test.mjs
    npm run build -- --webpack
    Do not claim a command passed unless actually executed. Report blocked build/runtime/network tests precisely. Where available, inspect browser UI, browser console and request errors; unit tests and build are not substitutes for rendering or end-to-end authorization tests.

Additional security gates:

- Preview disabled in production and production routes still protected.
- No fixture import or demo bypass reaches protected production data paths.
- No source/environment secrets or user-specific sensitive values in output.
- No regressions to unified login, role-first routing, Supabase SSR or the Sales shell.

11. Reports and handoff
    For each module, report:

- Changed paths and reused components.
- Which legacy files/behavior were inspected (evidence).
- Implemented visual sections, local preview interactions and remaining integration stubs.
- Actual lint/type/test/build outcomes and browser viewport coverage.
- Runtime errors grouped by distinct cause, if observed.
- Visual parity status: VERIFIED only after screenshot comparison, otherwise NOT VERIFIED.
- Ponytail skills actually invoked, or NOT AVAILABLE.
- Outstanding blockers, risks and exact next screen.
  Maintain concise module reports under docs/, and consolidate an Admin UI migration report where appropriate. Do not claim that an entire Admin/Sales application is migrated when only placeholders exist.

12. Hard prohibitions during UI-first work
    Do not:

- Edit or deploy legacy GAS, write production Sheets, mutate Firebase/FCM, execute Supabase migrations, or deploy Next.js to production.
- Disable production authentication, RLS, role checks, API ownership checks, or mask real errors as successes.
- Introduce a fake login/session or fallback that grants access to real protected routes.
- Reinstall/reinitialize shadcn, recreate the app, redesign screens, add unrelated features or replace verified original assets without approval.
- Fabricate missing runtime behavior, metrics, ranking formulas, screenshots, visual parity, Ponytail skill execution or test results.
- Modify unrelated modules to resolve a local UI issue without a clear, tested dependency.
  Definition of done for a UI module: source structure mapped; UI implemented; expected preview interactions usable; production data/security isolated; relevant checks passed or failures documented; parity gaps explicitly recorded. Live business integration is a separate phase.
