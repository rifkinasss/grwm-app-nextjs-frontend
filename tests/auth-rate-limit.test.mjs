import test from "node:test";
import assert from "node:assert/strict";
import { consumeLoginAttempt } from "../src/lib/auth/rate-limit.ts";

test("login limiter allows ten attempts and then returns retry seconds", () => {
  const identity = `test-${crypto.randomUUID()}`;
  for (let attempt = 0; attempt < 10; attempt += 1) {
    assert.equal(consumeLoginAttempt(identity, 1_000), 0);
  }
  assert.equal(consumeLoginAttempt(identity, 1_000), 60);
  assert.equal(consumeLoginAttempt(identity, 61_001), 0);
});
