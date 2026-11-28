import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { AppShell } from "@/components/shared/app-shell";
import { AuthShellFallback } from "@/components/shared/auth-shell-fallback";
import { salesDemoProfile } from "@/features/dashboard-demo/fixtures";
import { playbookCategories } from "@/features/sales/playbook/categories";
import { SalesPlaybook } from "@/features/sales/playbook/sales-playbook";
import { requireRole } from "@/lib/auth/require-role";
import { isDashboardDemoEnabled } from "@/lib/dashboard-demo";

type PlaybookPageProps = PageProps<"/sales/playbook/[[...guide]]">;

async function PlaybookRoute({ params, searchParams }: PlaybookPageProps) {
  await connection();
  const demoMode = isDashboardDemoEnabled();
  const profile = demoMode ? salesDemoProfile : (await requireRole("sales")).profile;
  const { guide: segments = [] } = await params;
  if (segments.length > 1) notFound();

  const search = await searchParams;
  const query = typeof search.q === "string" ? search.q.trim().slice(0, 120) : "";
  const category = playbookCategories.find(({ id }) => id === search.category)?.id ?? "";
  const requestedPage = typeof search.page === "string" ? search.page : "1";
  const video = segments[0] === "video";
  const guides = demoMode ? (await import("@/features/sales/playbook/demo")).playbookDemo : null;
  const guide = guides?.find(({ id }) => id === segments[0]);
  if (segments[0] && !video && !guide) notFound();

  return (
    <AppShell profile={profile} role="sales" demoMode={demoMode} playbookCategory={video ? "video" : category || guide?.category || ""}>
      <SalesPlaybook guides={guides} category={category} query={query} requestedPage={requestedPage} guide={guide} video={video} />
    </AppShell>
  );
}

export const metadata = { title: "Sales Playbook" };

export default function SalesPlaybookPage(props: PlaybookPageProps) {
  return <Suspense fallback={<AuthShellFallback role="sales" />}><PlaybookRoute {...props} /></Suspense>;
}
