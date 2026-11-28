import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { AppShell } from "@/components/shared/app-shell";
import { AuthShellFallback } from "@/components/shared/auth-shell-fallback";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { salesDemoProfile } from "@/features/dashboard-demo/fixtures";
import { checklistStorageKey } from "@/features/sales/checklist/storage";
import { DailyChecklist } from "@/features/sales/checklist/daily-checklist";
import { canAccessSalesChecklist } from "@/features/sales/navigation";
import { KamusCdb } from "@/features/sales/kamus-cdb/kamus-cdb";
import { QuizPage } from "@/features/sales/quiz/quiz-page";
import { RoleplayPage } from "@/features/sales/roleplay/roleplay-page";
import { SalesJourney } from "@/features/sales/journey/sales-journey";
import { SettingsPage } from "@/features/sales/settings/settings-page";
import { isDashboardDemoEnabled } from "@/lib/dashboard-demo";
import { requireRole } from "@/lib/auth/require-role";

const modules: Record<string, string> = {
  journey: "Sales Journey", checklist: "Daily Checklist", "kamus-cdb": "Kamus CDB",
  "kuis-cdb": "Kuis CDB", roleplay: "Result Roleplay", pengaturan: "Pengaturan",
};

export async function generateMetadata({ params }: PageProps<"/sales/[section]">) {
  const { section } = await params;
  return { title: modules[section] ?? "Sales" };
}

async function SalesModuleContent({ params }: PageProps<"/sales/[section]">) {
  await connection();
  const { section } = await params;
  if (section === "notifications") redirect("/sales/dashboard");
  const title = modules[section];
  if (!title) notFound();
  const demoMode = isDashboardDemoEnabled();
  const profile = demoMode ? salesDemoProfile : (await requireRole("sales")).profile;
  if (section === "kamus-cdb") {
    return <AppShell profile={profile} role="sales" demoMode={demoMode}><KamusCdb /></AppShell>;
  }
  if (section === "kuis-cdb") {
    return <AppShell profile={profile} role="sales" demoMode={demoMode}><QuizPage demoMode={demoMode} /></AppShell>;
  }
  if (section === "roleplay") {
    return <AppShell profile={profile} role="sales" demoMode={demoMode}><RoleplayPage demoMode={demoMode} /></AppShell>;
  }
  if (section === "pengaturan") {
    const dealers = !demoMode && profile.dealer_code
      ? await (await import("@/lib/google-sheets/client")).getDealerDirectory().catch(() => null)
      : null;
    const dealerName = demoMode ? "Astra Motor (Demo)" : dealers?.find(({ code }) => code === profile.dealer_code)?.name ?? null;
    return <AppShell profile={profile} role="sales" demoMode={demoMode}><SettingsPage profile={profile} dealerName={dealerName} demoMode={demoMode} /></AppShell>;
  }
  if (section === "checklist") {
    if (!canAccessSalesChecklist(profile.position_code)) notFound();
    const items = demoMode ? (await import("@/features/sales/checklist/demo")).checklistDemo : null;
    const now = new Date();
    const timeZone = "Asia/Makassar";
    const date = new Intl.DateTimeFormat("id-ID", { dateStyle: "full", timeZone }).format(now);
    const day = new Intl.DateTimeFormat("sv-SE", { timeZone }).format(now);
    const storageKey = demoMode && profile.legacy_honda_id ? checklistStorageKey(profile.legacy_honda_id, day) : null;
    return <AppShell profile={profile} role="sales" demoMode={demoMode}><DailyChecklist key={storageKey} date={date} items={items} storageKey={storageKey} /></AppShell>;
  }
  return <AppShell profile={profile} role="sales" demoMode={demoMode}>{section === "journey" ? <SalesJourney /> : <><h1 className="mb-6 text-2xl font-semibold">{title}</h1><Card><CardHeader><CardTitle>Modul belum dimigrasikan</CardTitle></CardHeader><CardContent><p className="text-sm leading-6 text-muted-foreground">Halaman ini belum membaca atau mengubah data bisnis. Fungsinya akan dipindahkan setelah API dan aturan akses modul diverifikasi.</p></CardContent></Card></>}</AppShell>;
}

export default function SalesModule(props: PageProps<"/sales/[section]">) {
  return <Suspense fallback={<AuthShellFallback role="sales" />}><SalesModuleContent {...props} /></Suspense>;
}
