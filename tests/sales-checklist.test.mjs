import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { checklistDemo } from "../src/features/sales/checklist/demo.ts";

test("Daily Checklist preview includes 14 morning and 4 evening checkpoints with unique numbers in each session", () => {
  assert.equal(checklistDemo.pagi.length, 14);
  assert.equal(checklistDemo.sore.length, 4);
  for (const checkpoints of Object.values(checklistDemo)) {
    assert.equal(new Set(checkpoints.map(([number]) => number)).size, checkpoints.length);
    assert.ok(checkpoints.every(([, title, detail]) => title.trim() && detail.trim()));
  }
});

test("Daily Checklist demo records are loaded after Sales access checks and only in demo mode", async () => {
  const route = await readFile(new URL("../src/app/sales/[section]/page.tsx", import.meta.url), "utf8");
  assert.match(route, /await requireRole\("sales"\)[\s\S]*?canAccessSalesChecklist\(profile\.position_code\)[\s\S]*?demoMode \? \(await import\("@\/features\/sales\/checklist\/demo"\)\)\.checklistDemo : null/);
});

test("local saves use Honda ID and date and only restore valid checkpoints", async () => {
  const { checklistStorageKey, restoreChecklist } = await import("../src/features/sales/checklist/storage.ts");
  assert.equal(checklistStorageKey("000123", "2026-11-19"), "grwm:demo:checklist:000123:2026-11-19");
  assert.deepEqual([...restoreChecklist('[7,7,2,"1",99]', [1, 2, 7])], [2, 7]);
  assert.equal(restoreChecklist("{", [1]).size, 0);
  assert.equal(restoreChecklist(null, [1]).size, 0);
});
