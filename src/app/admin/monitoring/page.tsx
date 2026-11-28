import { Suspense } from "react";
import { connection } from "next/server";
import { AppShell } from "@/components/shared/app-shell";
import { AuthShellFallback } from "@/components/shared/auth-shell-fallback";
import { MonitoringSalesPage } from "@/features/admin-monitoring-sales/components/monitoring-sales";
import { adminDemoProfile } from "@/features/dashboard-demo/fixtures";
import { isDashboardDemoEnabled } from "@/lib/dashboard-demo";
import { requireRole } from "@/lib/auth/require-role";

async function AdminMonitoringContent() {
  await connection();
  const demoMode = isDashboardDemoEnabled();
  const profile = demoMode ? adminDemoProfile : (await requireRole("admin")).profile;
  const data = demoMode
    ? (await import("@/features/admin-monitoring-sales/data/monitoring.mock")).monitoringSalesMock
    : null;

  return <AppShell profile={profile} role="admin" demoMode={demoMode}>
    <MonitoringSalesPage data={data} demoMode={demoMode} />
  </AppShell>;
}

export const metadata = { title: "Monitoring Sales" };

export default function AdminMonitoringRoute() {
  return <Suspense fallback={<AuthShellFallback role="admin" />}><AdminMonitoringContent /></Suspense>;
}
