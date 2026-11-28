import { redirect } from "next/navigation";
import { getCurrentProfile, type GrwmRole } from "@/lib/auth/profile";

export async function requireRole(role: GrwmRole) {
  const current = await getCurrentProfile();
  if (!current) redirect("/login");
  if (current.profile.role !== role) {
    redirect(`/${current.profile.role}/dashboard`);
  }
  return current;
}
