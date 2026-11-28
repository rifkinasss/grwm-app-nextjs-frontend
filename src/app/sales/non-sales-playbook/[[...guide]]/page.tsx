import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { AppShell } from "@/components/shared/app-shell";
import { AuthShellFallback } from "@/components/shared/auth-shell-fallback";
import { salesDemoProfile } from "@/features/dashboard-demo/fixtures";
import { nonSalesRoles } from "@/features/sales/playbook/categories";
import { SalesPlaybook } from "@/features/sales/playbook/sales-playbook";
import { requireRole } from "@/lib/auth/require-role";
import { isDashboardDemoEnabled } from "@/lib/dashboard-demo";

type NonSalesPlaybookPageProps = PageProps<"/sales/non-sales-playbook/[[...guide]]">;

async function NonSalesPlaybookRoute({ params, searchParams }: NonSalesPlaybookPageProps) {
  await connection();
  const demoMode = isDashboardDemoEnabled();
  const profile = demoMode ? salesDemoProfile : (await requireRole("sales")).profile;
  const { guide: segments = [] } = await params;
  if (segments.length > 1) notFound();

  const search = await searchParams;
  const query = typeof search.q === "string" ? search.q.trim().slice(0, 120) : "";
  const requestedPage = typeof search.page === "string" ? search.page : "1";
  const guides = demoMode ? (await import("@/features/sales/playbook/non-sales-demo")).nonSalesPlaybookDemo : null;
  const guide = guides?.find(({ id }) => id === segments[0]);
  if (segments[0] && !guide) notFound();

  const category = guide?.category ?? nonSalesRoles.find((role) => role === search.role) ?? nonSalesRoles[0];
  return (
    <AppShell profile={profile} role="sales" demoMode={demoMode} playbookCategory={category}>
      <SalesPlaybook guides={guides} category={category} query={query} requestedPage={requestedPage} guide={guide} nonSales />
    </AppShell>
  );
}

export const metadata = { title: "Non Sales Playbook" };

export default function NonSalesPlaybookPage(props: NonSalesPlaybookPageProps) {
  return <Suspense fallback={<AuthShellFallback role="sales" />}><NonSalesPlaybookRoute {...props} /></Suspense>;
}
