import { Suspense } from "react";
import { AuthShellFallback } from "@/components/shared/auth-shell-fallback";
import { DashboardPage } from "@/features/dashboard-entry/components/dashboard-page";

export const metadata = { title: "Dashboard Admin" };

export default function AdminDashboardPage() {
  return <Suspense fallback={<AuthShellFallback role="admin" />}><DashboardPage role="admin" /></Suspense>;
}
