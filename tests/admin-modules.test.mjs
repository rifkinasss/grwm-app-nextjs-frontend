import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { adminModulePreviewData } from "../src/features/admin-modules/data/preview.ts";
import { calculateLeaderboardParticipation, calculateRoleplayResult } from "../src/features/admin-modules/model.ts";

const root = new URL("../src/", import.meta.url);
const source = async (path) => readFile(new URL(path, root), "utf8");

test("Admin module fixtures contain synthetic records only", () => {
  assert.ok(adminModulePreviewData.leaderboard.rows.every((row) => row.hondaId.startsWith("DEMO-")));
  assert.ok(adminModulePreviewData.quizzes.attempts.every((row) => row.hondaId.startsWith("DEMO-")));
  assert.ok(adminModulePreviewData.roleplay.rows.every((row) => row.hondaId.startsWith("DEMO-")));
  assert.equal(adminModulePreviewData.roleplay.indicators.length, 21);
});

test("Admin dynamic route loads preview fixtures only behind the explicit demo gate", async () => {
  const route = await source("app/admin/[section]/page.tsx");
  assert.match(route, /const demoMode = isDashboardDemoEnabled\(\)/);
  assert.match(route, /demoMode \? \(await import\("@\/features\/admin-modules\/data\/preview"\)\)/);
  assert.match(route, /requireRole\("admin"\)/);
});

test("Admin module screens retain the source sections and local preview interactions", async () => {
  const page = await source("features/admin-modules/components/admin-module-page.tsx");
  for (const text of ["Komponen Skor", "Peringkat Seluruh Sales", "Distribusi Nilai", "Rata-rata &amp; Tren Kelulusan per Kuis", "Daftar Kuis", "Pratinjau Soal", "Buat Laporan", "Riwayat Laporan", "Akun Administrator", "Pengiriman Terbaru", "Pengaturan Pembahasan Soal", "Detail 21 indikator", "Pratinjau lokal"]) {
    assert.ok(page.includes(text), `Missing migrated Admin UI section: ${text}`);
  }
  assert.match(page, /setRows\(\(current\) => editingId \? current\.map\(\(row\) => row\.id === editingId \? quiz : row\) : \[quiz, \.\.\.current\]\)/);
  assert.match(page, /Bobot soal/);
  assert.match(page, /Pindahkan soal/);
  assert.match(page, /disabled className="sm:col-span-2">Antrekan pengumuman/);
});

test("Leaderboard and Roleplay preview preserve source scoring rules", () => {
  assert.equal(calculateLeaderboardParticipation([{ name: "Materi", weight: 2, completed: 6, expected: 7 }, { name: "Checklist", weight: 1, completed: 7, expected: 7 }]), 90.5);
  assert.equal(calculateLeaderboardParticipation([{ name: "Unavailable", weight: 2, completed: 0, expected: 0 }]), null);
  assert.deepEqual(calculateRoleplayResult(Array(21).fill(1)), { status: "COMPLETED", nilai: 21, point: 21 / 19, result: "PLATINUM" });
  assert.equal(calculateRoleplayResult([...Array(16).fill(1), ...Array(5).fill(0)]).result, "GOLD");
  assert.equal(calculateRoleplayResult(Array(21).fill(null)).status, "INCOMPLETE");
});
