import test from "node:test";
import assert from "node:assert/strict";
import { canAccessSalesChecklist, getSalesSearchPath } from "../src/features/sales/navigation.ts";

test("Sales search routes module keywords and respects checklist visibility", () => {
  assert.equal(canAccessSalesChecklist(" Sales Counter "), true);
  assert.equal(canAccessSalesChecklist(null), false);
  assert.equal(getSalesSearchPath(" SOP pengiriman ", true), "/sales/playbook");
  assert.equal(getSalesSearchPath("Non Sales Playbook", true), "/sales/non-sales-playbook");
  assert.equal(getSalesSearchPath("Kuis CDB", true), "/sales/kuis-cdb");
  assert.equal(getSalesSearchPath("Cari checkpoint", true), "/sales/checklist");
  assert.equal(getSalesSearchPath("Cari checkpoint", false), null);
  assert.equal(getSalesSearchPath("Topik tak dikenal", true), null);
});
