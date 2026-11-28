import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { monitoringSalesMock } from "../src/features/admin-monitoring-sales/data/monitoring.mock.ts";
import { dateOffset, filterMonitoringRows, getMonitoringMetrics, serializeMonitoringCsv } from "../src/features/admin-monitoring-sales/model.ts";

const root = new URL("../src/", import.meta.url);
const source = async (path) => readFile(new URL(path, root), "utf8");

test("Monitoring Sales fixture exposes only clearly synthetic sample rows", () => {
  assert.equal(monitoringSalesMock.date, "2026-11-18");
  assert.ok(monitoringSalesMock.rows.every((row) => row.hondaId.startsWith("DEMO-") && row.name.startsWith("Contoh Sales")));
  assert.equal(monitoringSalesMock.rows.length, 4);
});

test("search, dealer, and role filters operate together on the local fixture", () => {
  assert.deepEqual(filterMonitoringRows(monitoringSalesMock.rows, { search: "demo-002", dealer: "Dealer Contoh B", position: "counter" }).map((row) => row.hondaId), ["DEMO-002"]);
  assert.deepEqual(filterMonitoringRows(monitoringSalesMock.rows, { search: "", dealer: "", position: "other" }).map((row) => row.hondaId), ["DEMO-004"]);
  assert.deepEqual(filterMonitoringRows(monitoringSalesMock.rows, { search: "missing", dealer: "", position: "" }), []);
});

test("monitoring KPIs follow the legacy checklist and active-sales rules", () => {
  assert.deepEqual(getMonitoringMetrics(monitoringSalesMock.rows, true), [
    { label: "Total Sales", value: "4" },
    { label: "Sales Counter", value: "3" },
    { label: "Checklist Wajib Selesai", value: "1/3 · 33%" },
    { label: "Sales Aktif", value: "2" },
    { label: "Belum Aktif", value: "2" },
  ]);
  assert.equal(getMonitoringMetrics(monitoringSalesMock.rows, false)[3].value, "Data belum tersedia");
});

test("period offset and CSV output handle date boundaries and spreadsheet formulas", () => {
  assert.equal(dateOffset("2026-03-01", 7), "2026-02-23");
  const hostile = { ...monitoringSalesMock.rows[0], name: "=HYPERLINK(\"https://example.test\")" };
  const csv = serializeMonitoringCsv([hostile]);
  assert.ok(csv.startsWith("\uFEFF\"Honda ID\""));
  assert.ok(csv.includes("'=HYPERLINK("));
  assert.ok(csv.includes("'=HYPERLINK("));
});

test("production Monitoring route stays role protected and imports the fixture only behind the dev preview gate", async () => {
  const route = await source("app/admin/monitoring/page.tsx");
  const page = await source("features/admin-monitoring-sales/components/monitoring-sales.tsx");
  assert.match(route, /demoMode\s*\?[\s\S]*?import\("@\/features\/admin-monitoring-sales\/data\/monitoring\.mock"\)/);
  assert.match(route, /requireRole\("admin"\)/);
  assert.match(route, /data=\{data\}/);
  assert.match(page, /Data Monitoring Sales belum tersedia di Next\.js/);
  assert.doesNotMatch(page, /fetch\(/);
});

test("Monitoring Sales preserves the legacy page sections and detail interactions", async () => {
  const page = await source("features/admin-monitoring-sales/components/monitoring-sales.tsx");
  for (const text of ["SALES PERFORMANCE", "Filter Monitoring", "Tanggal pemantauan", "Riwayat detail", "Daftar Monitoring Sales", "Checklist Pagi", "Checklist Sore", "Kamus CDB", "Status Harian", "Perlu Follow Up", "Diagnostik sumber Sales", "Riwayat Aktivitas"]) {
    assert.ok(page.includes(text), `Missing Monitoring Sales UI: ${text}`);
  }
  assert.ok(page.includes("setSelected(row)"));
  assert.ok(page.includes("Ekspor CSV"));
});

test("Monitoring eyebrow meets normal-text contrast on the legacy pink surface", async () => {
  const page = await source("features/admin-monitoring-sales/components/monitoring-sales.tsx");
  assert.match(page, /SALES PERFORMANCE<\/small>/);
  assert.match(page, /font-extrabold tracking-\[\.08em\] text-\[#d00010\]/);
  const luminance = (hex) => hex.match(/[\da-f]{2}/gi).map((part) => parseInt(part, 16) / 255)
    .map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
    .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
  const ratio = (a, b) => {
    const values = [luminance(a), luminance(b)].sort((left, right) => right - left);
    return (values[0] + 0.05) / (values[1] + 0.05);
  };
  assert.ok(ratio("d00010", "fff0f2") >= 4.5);
});
