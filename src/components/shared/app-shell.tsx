"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { Award, Bell, BookA, BookCopy, BookOpen, ChartNoAxesColumnIncreasing, ChevronDown, ClipboardCheck, Download, House, Layers3, Menu, PanelLeftClose, PanelLeftOpen, Route, Settings, Trophy } from "lucide-react";
import { LogoutButton } from "@/components/shared/logout-button";
import { NotificationPopover } from "@/components/shared/notification-popover";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { SalesBrand, SalesShellHeader } from "@/features/sales/components/shell-header";
import { nonSalesRoles, playbookCategories } from "@/features/sales/playbook/categories";
import { canAccessSalesChecklist } from "@/features/sales/navigation";
import type { Profile } from "@/lib/auth/profile";

const salesNav = [
  ["Dashboard", "/sales/dashboard", House], ["Sales Journey", "/sales/journey", Route],
  ["Daily Checklist", "/sales/checklist", ClipboardCheck], ["Sales Playbook", "/sales/playbook", BookOpen],
  ["Non Sales Playbook", "/sales/non-sales-playbook", BookCopy], ["Kamus CDB", "/sales/kamus-cdb", BookA],
  ["Kuis CDB", "/sales/kuis-cdb", Trophy], ["Result Roleplay", "/sales/roleplay", Award],
  ["Pengaturan", "/sales/pengaturan", Settings],
] as const;
const adminNav = [
  ["Dashboard", "/admin/dashboard", House], ["Monitoring Sales", "/admin/monitoring", ChartNoAxesColumnIncreasing],
  ["Leaderboard", "/admin/leaderboard", Trophy], ["Kuis & Evaluasi", "/admin/kuis", ClipboardCheck],
  ["Bank Soal", "/admin/bank-soal", Layers3], ["Result Roleplay", "/admin/roleplay", Award],
  ["Laporan", "/admin/laporan", Download], ["Notifikasi", "/admin/notifications", Bell],
  ["Pengaturan", "/admin/pengaturan", Settings],
] as const;

const sidebarEvents = new EventTarget();
const collapsedByRole = { sales: false, admin: false };
const sidebarMotion = "duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

function subscribeToSidebar(callback: () => void) {
  sidebarEvents.addEventListener("change", callback);
  return () => sidebarEvents.removeEventListener("change", callback);
}

export function AppShell({ profile, role, children, demoMode = false, playbookCategory }: {
  profile: Profile;
  role: "sales" | "admin";
  children: ReactNode;
  demoMode?: boolean;
  playbookCategory?: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [playbookExpanded, setPlaybookExpanded] = useState<boolean | null>(null);
  const [nonSalesExpanded, setNonSalesExpanded] = useState<boolean | null>(null);
  const pathname = usePathname();
  const isSales = role === "sales";
  // The shell remounts between modules, so keep the compact state per role.
  const sidebarCollapsed = useSyncExternalStore(subscribeToSidebar, () => collapsedByRole[role], () => false);
  function toggleSidebar() {
    collapsedByRole[role] = !collapsedByRole[role];
    sidebarEvents.dispatchEvent(new Event("change"));
  }
  const dashboardPath = `/${role}/dashboard`;
  const nav = (role === "admin" ? adminNav : salesNav).filter(([label]) =>
    label !== "Daily Checklist" || canAccessSalesChecklist(profile.position_code),
  );
  const links = (mobile = false) => nav.map(([label, href, Icon]) => {
    const target = href;
    const active = pathname === target || (target !== dashboardPath && pathname.startsWith(`${target}/`));
    const isNonSales = target === "/sales/non-sales-playbook";
    const isPlaybook = target === "/sales/playbook";
    const collapsed = !mobile && sidebarCollapsed;
    if (!isSales) return (
      <Link
        key={href}
        href={target}
        onClick={() => mobile && setMenuOpen(false)}
        aria-label={label}
        title={collapsed ? label : undefined}
        aria-current={active ? "page" : undefined}
        className={`flex items-center gap-3 overflow-hidden rounded-[10px] text-sm font-semibold transition-[padding-left,background-color,color] ${sidebarMotion} ${mobile ? "min-h-[68px] px-[15px]" : collapsed ? "min-h-11 pl-[19px]" : "min-h-11 px-[15px]"} ${active ? "bg-primary text-white shadow-[0_4px_12px_rgba(230,0,18,.16)]" : "text-slate-600 hover:bg-red-50 hover:text-primary"}`}
      >
        <Icon className="size-[18px] shrink-0" aria-hidden="true" />
        <span className={`whitespace-nowrap transition-opacity ${sidebarMotion} ${collapsed ? "opacity-0" : "opacity-100"}`}>{label}</span>
      </Link>
    );
    const submenuId = `${mobile ? "sales-mobile" : "sales-desktop"}-${isPlaybook ? "playbook" : "non-sales"}-links`;
    const hasSubmenu = isPlaybook || isNonSales;
    const expanded = isPlaybook ? (playbookExpanded ?? active) : (nonSalesExpanded ?? active);
    const activeClass = "bg-primary font-semibold text-white shadow-[0_4px_12px_rgba(230,0,18,.16)] hover:bg-primary hover:text-white";
    if (collapsed) return (
      <Link key={href} href={target} aria-label={label} title={label} aria-current={active ? "page" : undefined} className={`grid min-h-11 place-items-center rounded-[10px] ${active ? activeClass : "text-slate-600 hover:bg-red-50 hover:text-primary"}`}>
        <Icon className="size-[18px]" aria-hidden="true" />
      </Link>
    );
    return <Fragment key={href}>
      <div className={`flex rounded-[10px] ${active ? activeClass : "text-slate-600 hover:bg-red-50 hover:text-primary"}`}>
        <Link href={target} onClick={() => mobile && setMenuOpen(false)} aria-current={active ? "page" : undefined} className={`flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-[10px] pl-3.5 text-[13px] font-semibold ${hasSubmenu ? "" : "pr-3.5"}`}>
          <Icon className="size-[18px] shrink-0" aria-hidden="true" />{label}
        </Link>
        {hasSubmenu && <button type="button" aria-label={isPlaybook ? "Kategori Sales Playbook" : "Peran Non Sales Playbook"} aria-expanded={expanded} aria-controls={submenuId} onClick={() => isPlaybook ? setPlaybookExpanded(!expanded) : setNonSalesExpanded(!expanded)} className="grid w-11 shrink-0 place-items-center rounded-[10px]">
          <ChevronDown className={`size-4 ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>}
      </div>
      {isPlaybook && <div id={submenuId} hidden={!expanded} className="ml-4 space-y-1 border-l border-slate-200 pl-2.5">
        {[{ id: "", label: "Semua Panduan" }, ...playbookCategories, { id: "video", label: "Video Sales Playbook" }].map(({ id, label: categoryLabel }) => {
          const categoryHref = id === "video" ? `${target}/video` : id ? `${target}?category=${id}` : target;
          const selected = active && playbookCategory === id;
          return <Link key={id} href={categoryHref} aria-current={selected ? "true" : undefined} onClick={() => mobile && setMenuOpen(false)} className={`flex min-h-9 items-center rounded-lg px-2.5 py-2 text-[11px] leading-snug font-semibold hover:bg-red-50 hover:text-primary max-lg:min-h-11 ${selected ? "bg-red-50 font-bold text-primary" : "text-slate-500"}`}>{categoryLabel}</Link>;
        })}
      </div>}
      {isNonSales && <div id={submenuId} hidden={!expanded} className="ml-4 space-y-1 border-l border-slate-200 pl-2.5">
        {nonSalesRoles.map((name) => {
          const selected = active && playbookCategory === name;
          return <Link key={name} href={`${target}?role=${encodeURIComponent(name)}`} aria-current={selected ? "true" : undefined} onClick={() => mobile && setMenuOpen(false)} className={`flex min-h-9 items-center rounded-lg px-2.5 py-2 text-[11px] leading-snug font-semibold hover:bg-red-50 hover:text-primary max-lg:min-h-11 ${selected ? "bg-red-50 font-bold text-primary" : "text-slate-500"}`}>{name}</Link>;
        })}
      </div>}
    </Fragment>;
  });

  const logoutButton = (mobile = false) => {
    const collapsed = !mobile && sidebarCollapsed;
    return demoMode
      ? <p className={`px-3 py-3 text-xs font-medium text-muted-foreground ${collapsed ? "text-center" : ""}`}>{collapsed ? "Demo" : "Akses demo lokal"}</p>
      : <LogoutButton compact={collapsed} />;
  };

  const sidebarWidth = role === "admin"
    ? sidebarCollapsed
      ? "w-[225px] px-2 min-[769px]:w-[72px]"
      : "w-[225px] px-5 min-[1101px]:w-[250px]"
    : sidebarCollapsed
      ? "w-[72px] px-2"
      : "w-[250px] px-4 min-[1024px]:max-[1100px]:w-[225px]";
  const adminContentOffset = sidebarCollapsed ? "min-[769px]:pl-[72px]" : "min-[769px]:pl-[225px] min-[1101px]:pl-[250px]";
  const salesContentOffset = sidebarCollapsed ? "min-[1024px]:pl-[72px]" : "min-[1024px]:pl-[250px] min-[1024px]:max-[1100px]:pl-[225px]";

  return (
    <div className={`min-h-screen bg-background ${role === "admin" ? "grwm-admin" : "grwm-sales"}`}>
      <aside id={`${role}-desktop-sidebar`} className={`fixed inset-y-0 left-0 z-20 hidden flex-col overflow-x-hidden overflow-y-auto border-r bg-card py-6 transition-[width,padding] ${sidebarMotion} ${role === "admin" ? "min-[769px]:flex" : "min-[1024px]:flex"} ${sidebarWidth}`}>
        {sidebarCollapsed ? (
          <Link href={dashboardPath} aria-label="Dashboard GRWM" title="Dashboard GRWM" className="mx-auto mb-[18px] grid size-11 place-items-center rounded-[10px]">
            <Image src="/brand/grwm-icon-180.png" width={40} height={40} alt="" unoptimized />
          </Link>
        ) : isSales ? (
          <div className="mb-[18px] border-b border-slate-100 px-3.5 pt-1 pb-6">
            <Link href={dashboardPath} aria-label="Dashboard GRWM" className="mx-auto block w-fit"><SalesBrand large /></Link>
            <p className="mt-2.5 text-[11px] leading-4 break-words text-slate-500">{demoMode ? "Nama Dealer: Astra Motor (Demo)" : profile.dealer_code ? `Kode Dealer: ${profile.dealer_code}` : "Dealer belum tersedia"}</p>
          </div>
        ) : (
          <Link href={dashboardPath} aria-label="Dashboard GRWM" className="mx-auto mb-[18px] grid h-11 w-fit place-items-center">
            <SalesBrand large />
          </Link>
        )}
        <nav aria-label="Navigasi utama" className="flex-1 space-y-[5px]">{links()}</nav>
        {!isSales && logoutButton()}
        {isSales && demoMode && logoutButton()}
        {!sidebarCollapsed && <small className={isSales ? "px-3 pt-4 pb-1 text-[11px] text-slate-500" : "px-3 pb-1 text-[11px] text-muted-foreground"}>GRWM © 2026</small>}
      </aside>
      <div className={`${isSales ? salesContentOffset : adminContentOffset} transition-[padding] ${sidebarMotion}`}>
        {isSales ? <SalesShellHeader profile={profile} onOpenMenu={() => setMenuOpen(true)} sidebarCollapsed={sidebarCollapsed} onToggleSidebar={toggleSidebar} demoMode={demoMode} /> : <header className="sticky top-0 z-10 flex h-[calc(72px+env(safe-area-inset-top))] items-center justify-between border-b bg-card/95 px-4 pt-[env(safe-area-inset-top)] backdrop-blur sm:px-6 min-[769px]:h-[86px]">
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" className="min-[769px]:hidden" aria-label="Buka navigasi" onClick={() => setMenuOpen(true)}><Menu /></Button>
            <Button variant="ghost" size="icon" className="hidden size-11 shrink-0 min-[769px]:inline-flex" aria-label={sidebarCollapsed ? "Buka sidebar" : "Ciutkan sidebar"} aria-controls="admin-desktop-sidebar" aria-expanded={!sidebarCollapsed} onClick={toggleSidebar}>{sidebarCollapsed ? <PanelLeftOpen /> : <PanelLeftClose />}</Button>
            <div><p className="text-lg font-bold tracking-[-.03em]">Admin Center</p><p className="text-xs font-medium text-[#65758f]">Astra Motor Kaltim 1 Sales Learning Portal</p></div>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <NotificationPopover demoMode={demoMode} />
            <span className="hidden h-12 border-l border-[#e0e6f0] sm:block" />
            <span aria-hidden="true" className="flex size-[52px] items-center justify-center rounded-full border-2 border-[#ffc3ca] bg-[#fff0f2] text-[17px] font-bold text-[#e60012]">AD</span>
            <div className="max-w-44 text-right sm:max-w-56"><p className="truncate text-sm font-semibold">Admin</p></div>
          </div>
        </header>}
        <main className={isSales ? "mx-auto w-full px-[15px] pt-[18px] pb-[calc(env(safe-area-inset-bottom)+28px)] sm:px-6 min-[1024px]:px-8 min-[1024px]:pt-6 min-[1024px]:pb-12" : "w-full p-4 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] sm:p-6 min-[769px]:py-10"}>
          {demoMode && !isSales && <div role="note" className="mb-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-900">Data contoh lokal. Modul lain memerlukan login.</div>}
          {children}
          {demoMode && isSales && <p role="note" className="mt-7 text-xs text-muted-foreground">Data contoh lokal.</p>}
        </main>
      </div>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-[min(84vw,320px)] overflow-y-auto px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[calc(env(safe-area-inset-bottom)+1rem)]">
          <SheetTitle className="mb-4 px-2 pt-2 text-primary">{isSales ? <span className="flex justify-center"><SalesBrand large /></span> : "GRWM · Admin"}</SheetTitle>
          <nav aria-label="Navigasi utama mobile" className="space-y-[7px]">{links(true)}</nav>
          {logoutButton(true)}
        </SheetContent>
      </Sheet>
    </div>
  );
}
