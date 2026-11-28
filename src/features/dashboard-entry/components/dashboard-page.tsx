import { connection } from "next/server";
import { AppShell } from "@/components/shared/app-shell";
import { AdminDashboard } from "@/features/admin/components/dashboard";
import { canAccessSalesChecklist } from "@/features/sales/navigation";
import { SalesDashboard } from "@/features/sales/components/dashboard";
import { adminDemoProfile, salesDashboardFixture, salesDemoProfile } from "@/features/dashboard-demo/fixtures";
import { requireRole } from "@/lib/auth/require-role";
import { isDashboardDemoEnabled } from "@/lib/dashboard-demo";
import type { GrwmRole } from "@/lib/auth/profile";

export async function DashboardPage({ role }: { role: GrwmRole }) {
  await connection();
  const demoMode = isDashboardDemoEnabled();
  const adminData = demoMode && role === "admin"
    ? (await import("@/features/admin-dashboard/data/dashboard.mock")).adminDashboardMock
    : null;
  const profile = demoMode
    ? role === "admin" ? adminDemoProfile : salesDemoProfile
    : (await requireRole(role)).profile;

  return <AppShell role={role} profile={profile} demoMode={demoMode}>
    {role === "admin"
      ? <AdminDashboard data={adminData} />
      : <SalesDashboard data={demoMode ? salesDashboardFixture : null} checklistEligible={canAccessSalesChecklist(profile.position_code)} />}
  </AppShell>;
}
