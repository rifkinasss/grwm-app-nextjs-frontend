import assert from "node:assert/strict";
import test from "node:test";
import { nonSalesRoles, playbookCategories } from "../src/features/sales/playbook/categories.ts";
import { playbookDemo } from "../src/features/sales/playbook/demo.ts";
import { nonSalesPlaybookDemo } from "../src/features/sales/playbook/non-sales-demo.ts";
import { paginateGuides } from "../src/features/sales/playbook/model.ts";

test("Sales Playbook has 39 guides in 11 categories with unique links and nonempty steps", () => {
  assert.equal(playbookDemo.length, 39);
  assert.equal(playbookCategories.length, 11);
  assert.deepEqual([...new Set(playbookDemo.map(({ category }) => category))], playbookCategories.map(({ id }) => id));
  assert.equal(new Set(playbookDemo.map(({ id }) => id)).size, 39);
  assert.ok(playbookDemo.every(({ steps }) => steps.length && steps.every(Boolean)));
});

test("Sales Playbook filters before pagination and clamps pages to actual results", () => {
  const first = paginateGuides(playbookDemo, "", "", "1");
  const last = paginateGuides(playbookDemo, "", "", "999");
  assert.equal(first.guides.length, 8);
  assert.equal(first.guides[0].title, "Menyambut Konsumen");
  assert.equal(last.page, 5);
  assert.equal(last.guides.length, 7);
  assert.equal(paginateGuides(playbookDemo, "", "", "2.5").page, 1);
  const found = paginateGuides(playbookDemo, playbookCategories[0].id, " SALAM SATU HATI ", "2");
  assert.equal(found.page, 1);
  assert.deepEqual(found.guides.map(({ title }) => title), ["Menyambut Konsumen"]);
  assert.equal(paginateGuides(playbookDemo, "", "tidak-ada-panduan", "4").count, 0);
});

test("Non Sales Playbook has 42 unique guides, scoped by role before filtering and pagination", () => {
  assert.equal(new Set(nonSalesPlaybookDemo.map(({ id }) => id)).size, 42);
  assert.deepEqual(nonSalesRoles.map((role) => paginateGuides(nonSalesPlaybookDemo, role, "", "1").count), [7, 4, 2, 11, 13, 5]);
  const cashier = paginateGuides(nonSalesPlaybookDemo, "Kasir", "", "2");
  assert.equal(cashier.page, 1);
  assert.equal(cashier.guides[0].title, "Video Kasir Playbook");
  assert.equal(paginateGuides(nonSalesPlaybookDemo, "Service Advisor", "", "2").guides.length, 5);
  assert.equal(paginateGuides(nonSalesPlaybookDemo, "Kasir", "pembayaran", "2").page, 1);
  assert.ok(nonSalesPlaybookDemo.every(({ steps, media }) => steps.length > 0 || media));
  assert.equal(nonSalesPlaybookDemo.filter(({ media }) => media?.kind === "video").length, 3);
});
