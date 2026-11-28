import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { adminDashboardMock } from "../src/features/admin-dashboard/data/dashboard.mock.ts";

const root = new URL("../src/", import.meta.url);
const source = async (path) => readFile(new URL(path, root), "utf8");

test("Admin dashboard mock contains the approved reference composition and values", async () => {
  const component = await source("features/admin/components/dashboard.tsx");
  for (const section of ["Executive Overview", "Sambutan Admin", "Indikator utama", "Tren Sales Aktif", "Partisipasi per Dealer", "Tindak lanjut dan ringkasan", "Ringkasan Roleplay", "Status Integrasi Dua Spreadsheet"]) {
    assert.ok(component.includes(section), `Missing dashboard section: ${section}`);
  }
  assert.deepEqual(adminDashboardMock.metrics.map(({ value }) => value), ["48", "8", "16.7%", "15", "Naik 8,4 poin", "2/3"]);
  assert.equal(adminDashboardMock.trendByPeriod["7"].length, 7);
  assert.equal(adminDashboardMock.trendByPeriod["30"], null);
  assert.ok(component.includes("Data tren untuk periode 30 hari belum tersedia."));
  assert.ok(component.includes("setPeriod(event.target.value"));
  assert.ok(component.includes("data-testid=\"sales-trend-chart\""));
});

test("Admin dashboard mock is loaded only behind the development demo gate", async () => {
  const page = await source("features/dashboard-entry/components/dashboard-page.tsx");
  const route = await source("app/admin/page.tsx");
  const adminModule = await source("app/admin/[section]/page.tsx");
  assert.match(page, /demoMode && role === "admin"[\s\S]*?import\("@\/features\/admin-dashboard\/data\/dashboard\.mock"\)/);
  assert.doesNotMatch(route, /dashboard\.mock|adminDashboardMock/);
  assert.match(adminModule, /requireRole\("admin"\)/);
});

test("Admin and Sales keep independent sidebar breakpoints", async () => {
  const shell = await source("components/shared/app-shell.tsx");
  assert.match(shell, /role === "admin" \? "min-\[769px\]:flex" : "min-\[1024px\]:flex"/);
  assert.match(shell, /min-\[769px\]:pl-\[225px\][^"]*min-\[1101px\]:pl-\[250px\]/);
  assert.match(shell, /min-\[1024px\]:pl-\[250px\][^"]*max-\[1100px\]:pl-\[225px\]/);
});

test("role-first dashboard routes are canonical and legacy paths redirect", async () => {
  const adminRoute = await source("app/admin/dashboard/page.tsx");
  const salesRoute = await source("app/sales/dashboard/page.tsx");
  const oldAdminRoute = await source("app/dashboard/admin/page.tsx");
  const oldSalesRoute = await source("app/dashboard/sales/page.tsx");
  const adminModule = await source("app/admin/[section]/page.tsx");
  const salesModule = await source("app/sales/[section]/page.tsx");
  const dashboardPage = await source("features/dashboard-entry/components/dashboard-page.tsx");
  const loginApi = await source("app/api/auth/login/route.ts");
  assert.match(adminRoute, /DashboardPage role="admin"/);
  assert.match(salesRoute, /DashboardPage role="sales"/);
  assert.match(oldAdminRoute, /redirect\("\/admin\/dashboard"\)/);
  assert.match(oldSalesRoute, /redirect\("\/sales\/dashboard"\)/);
  assert.match(adminModule, /requireRole\("admin"\)/);
  assert.match(salesModule, /requireRole\("sales"\)/);
  assert.match(salesModule, /const demoMode = isDashboardDemoEnabled\(\)/);
  assert.match(salesModule, /demoMode \? salesDemoProfile : \(await requireRole\("sales"\)\)\.profile/);
  assert.match(salesModule, /role="sales" demoMode=\{demoMode\}/);
  assert.match(dashboardPage, /requireRole\(role\)/);
  assert.ok(loginApi.includes("redirectTo: `/${current.role}/dashboard`"));
  const shell = await source("components/shared/app-shell.tsx");
  assert.ok(shell.includes('"/admin/dashboard"'));
  assert.ok(shell.includes('"/sales/dashboard"'));
});
