import test from "node:test";
import assert from "node:assert/strict";
import { isDashboardDemoEnabled } from "../src/lib/dashboard-demo.ts";

test("dashboard demo only opens in development with explicit flag and no Supabase SSR config", () => {
  assert.equal(isDashboardDemoEnabled("development", "true", false), true);
  assert.equal(isDashboardDemoEnabled("development", "false", false), false);
  assert.equal(isDashboardDemoEnabled("production", "true", false), false);
  assert.equal(isDashboardDemoEnabled("development", "true", true), false);
});
