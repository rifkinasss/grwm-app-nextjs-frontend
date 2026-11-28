import { Suspense } from "react";
import { AuthShellFallback } from "@/components/shared/auth-shell-fallback";
import { DashboardPage } from "@/features/dashboard-entry/components/dashboard-page";

export const metadata = { title: "Dashboard Sales" };

export default function SalesDashboardPage() {
  return <Suspense fallback={<AuthShellFallback role="sales" />}><DashboardPage role="sales" /></Suspense>;
}
