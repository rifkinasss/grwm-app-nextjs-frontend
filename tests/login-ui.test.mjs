import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../src/", import.meta.url);
const source = async (path) => readFile(new URL(path, root), "utf8");

test("login card height follows content and form panel stays white", async () => {
  const css = await source("app/(auth)/auth.css");
  assert.match(css, /\.auth-shell\[data-slot="card"\][\s\S]*?min-height: 0;/);
  assert.doesNotMatch(css, /min-height:\s*650px/);
  assert.match(css, /\.auth-form-side[^\n]*background: #fff/);
  assert.match(css, /@media \(max-width: 480px\)[\s\S]*?font-size: 16px/);
});

test("login fields and recovery entry remain wired to the existing login form", async () => {
  const form = await source("components/shared/login-form.tsx");
  assert.ok(form.includes('href="/forgot-password"'));
  assert.ok(form.includes('type={showPassword ? "text" : "password"}'));
  assert.ok(form.includes('fetch("/api/auth/login"'));
  assert.ok(form.includes('aria-pressed={showPassword}'));
});
