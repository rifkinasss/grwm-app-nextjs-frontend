import { createHash } from "node:crypto";

type Window = { count: number; resetsAt: number };
const attempts = new Map<string, Window>();
// shortcut: process-local only; replace with a shared limiter before multi-instance deployment.
const limit = 10;
const windowMs = 60_000;

export function consumeLoginAttempt(identifier: string, now = Date.now()) {
  const key = createHash("sha256").update(identifier).digest("hex");
  let current = attempts.get(key);

  if (!current || current.resetsAt <= now) {
    current = { count: 0, resetsAt: now + windowMs };
    attempts.set(key, current);
  }

  if (current.count >= limit) return Math.ceil((current.resetsAt - now) / 1000);
  current.count += 1;

  if (attempts.size > 2_000) {
    for (const [entry, value] of attempts) {
      if (value.resetsAt <= now) attempts.delete(entry);
    }
  }

  return 0;
}
