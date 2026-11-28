import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseSsrConfigured } from "@/lib/supabase/config";

export type GrwmRole = "sales" | "admin";
export type AccountStatus = "active" | "inactive";

export type Profile = {
  id: string;
  legacy_honda_id: string | null;
  legacy_admin_username: string | null;
  role: GrwmRole;
  account_status: AccountStatus;
  display_name: string;
  dealer_code: string | null;
  position_code: string | null;
};

export async function getCurrentProfile() {
  if (!isSupabaseSsrConfigured()) return null;
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) return null;

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("id,legacy_honda_id,legacy_admin_username,role,account_status,display_name,dealer_code,position_code")
    .eq("id", user.id)
    .maybeSingle();

  if (error || !profile || profile.account_status !== "active") return null;
  return { user, profile: profile as Profile };
}
