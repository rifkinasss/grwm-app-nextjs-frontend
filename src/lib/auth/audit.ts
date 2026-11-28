import { randomUUID } from "node:crypto";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { GrwmRole } from "@/lib/auth/profile";

export async function recordAuthEvent(
  eventType: string,
  targetUserId?: string,
  role?: GrwmRole,
) {
  try {
    const admin = createSupabaseAdminClient();
    await admin.from("auth_audit_logs").insert({
      actor_user_id: targetUserId ?? null,
      target_user_id: targetUserId ?? null,
      event_type: eventType,
      request_id: randomUUID(),
      source: "nextjs",
      metadata: role ? { role } : {},
    });
  } catch {
    // Authentication results must not expose audit storage failures.
  }
}
