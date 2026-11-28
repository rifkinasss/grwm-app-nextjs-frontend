import { NextResponse } from "next/server";
import { recordAuthEvent } from "@/lib/auth/audit";
import { getCurrentProfile } from "@/lib/auth/profile";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST() {
  const supabase = await createSupabaseServerClient();
  let current = null;
  try {
    current = await getCurrentProfile();
  } catch {
    // Always clear the Auth session even if profile lookup fails.
  }
  const { error } = await supabase.auth.signOut();
  if (current) await recordAuthEvent("logout", current.user.id, current.profile.role);
  if (error) return NextResponse.json({ error: "Logout sementara tidak tersedia." }, { status: 503 });
  return NextResponse.json({ success: true }, { headers: { "Cache-Control": "no-store" } });
}
