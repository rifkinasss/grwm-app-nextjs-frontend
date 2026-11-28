import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { AuthShellFallback } from "@/components/shared/auth-shell-fallback";
import { getCurrentProfile } from "@/lib/auth/profile";

async function DashboardRoleRedirect() {
  await connection();
  const current = await getCurrentProfile();
  if (!current) return redirect("/login");
  return redirect(`/${current.profile.role}/dashboard`);
}

export default function DashboardEntry() {
  return <Suspense fallback={<AuthShellFallback role="admin" />}><DashboardRoleRedirect /></Suspense>;
}
