import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { AppShell } from "@/components/shared/app-shell";
import { AuthShellFallback } from "@/components/shared/auth-shell-fallback";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminModulePage } from "@/features/admin-modules/components/admin-module-page";
import { adminDemoProfile } from "@/features/dashboard-demo/fixtures";
import { isDashboardDemoEnabled } from "@/lib/dashboard-demo";
import { requireRole } from "@/lib/auth/require-role";

const modules: Record<string, string> = {
  monitoring: "Monitoring Sales", leaderboard: "Leaderboard", kuis: "Kuis & Evaluasi", "bank-soal": "Bank Soal",
  roleplay: "Result Roleplay", laporan: "Laporan", pengaturan: "Pengaturan", notifications: "Notifikasi",
};

export async function generateMetadata({ params }: PageProps<"/admin/[section]">) {
  const { section } = await params;
  return { title: modules[section] ?? "Admin" };
}

async function AdminModuleContent({ params }: PageProps<"/admin/[section]">) {
  await connection();
  const { section } = await params;
  const title = modules[section];
  if (!title) notFound();
  const demoMode = isDashboardDemoEnabled();
  const profile = demoMode ? adminDemoProfile : (await requireRole("admin")).profile;
  const previewData = demoMode ? (await import("@/features/admin-modules/data/preview")).adminModulePreviewData : null;
  return <AppShell profile={profile} role="admin" demoMode={demoMode}>
    {previewData ? <AdminModulePage section={section} title={title} data={previewData} adminName={profile.display_name} /> : <><h1 className="mb-6 text-2xl font-semibold">{title}</h1><Card><CardHeader><CardTitle>{title}</CardTitle></CardHeader><CardContent><p className="text-sm leading-6 text-muted-foreground">Data modul ini belum dihubungkan. Tampilan tidak membaca atau mengubah data bisnis.</p></CardContent></Card></>}</AppShell>;
}

export default function AdminModule(props: PageProps<"/admin/[section]">) {
  return <Suspense fallback={<AuthShellFallback role="admin" />}><AdminModuleContent {...props} /></Suspense>;
}
