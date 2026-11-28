import type { Profile } from "@/lib/auth/profile";
import type { SalesDashboardData } from "@/features/sales/components/dashboard";

export const salesDemoProfile: Profile = {
  id: "demo-sales-profile",
  legacy_honda_id: "000123",
  legacy_admin_username: null,
  role: "sales",
  account_status: "active",
  display_name: "John Doe",
  dealer_code: "00001",
  position_code: "Sales Counter",
};

export const adminDemoProfile: Profile = {
  id: "demo-admin-profile",
  legacy_honda_id: null,
  legacy_admin_username: "admin.demo",
  role: "admin",
  account_status: "active",
  display_name: "Admin GRWM",
  dealer_code: null,
  position_code: null,
};

export const salesDashboardFixture: SalesDashboardData = {
  completed: 0,
  total: 18,
  morning: "0/14",
  afternoon: "0/4",
  lastQuizScore: null,
  roleplayScore: null,
  kamusOpened: false,
  recent: [
    { id: "demo-visit-5", page: "checklist", time: "Hari ini, 08:13" },
    { id: "demo-visit-4", page: "checklist", time: "Hari ini, 08:13" },
    { id: "demo-visit-3", page: "kuis-cdb", time: "2026-11-18, 16:35" },
    { id: "demo-visit-2", page: "journey", time: "2026-11-18, 16:35" },
    { id: "demo-visit-1", page: "checklist", time: "2026-11-18, 15:55" },
  ],
};
