import test from "node:test";
import assert from "node:assert/strict";
import { resolveLoginIdentity } from "../src/lib/auth/identity.ts";

const sales = { id: "sales-profile", role: "sales", account_status: "active" };
const admin = { id: "admin-profile", role: "admin", account_status: "active" };

test("login identity is resolved from exactly one profile mapping", () => {
  assert.equal(resolveLoginIdentity(sales, null), sales);
  assert.equal(resolveLoginIdentity(null, admin), admin);
});

test("ambiguous or role-inconsistent profile mappings are denied", () => {
  assert.equal(resolveLoginIdentity(sales, admin), null);
  assert.equal(resolveLoginIdentity({ ...sales, role: "admin" }, null), null);
  assert.equal(resolveLoginIdentity(null, { ...admin, role: "sales" }), null);
});
