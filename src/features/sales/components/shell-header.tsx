"use client";

import { Menu as AccountMenu } from "@base-ui/react/menu";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ChevronDown, LogOut, Menu, PanelLeftClose, PanelLeftOpen, Search, Settings, UserRound } from "lucide-react";
import { useLogout } from "@/components/shared/logout-button";
import { NotificationPopover } from "@/components/shared/notification-popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { canAccessSalesChecklist, getSalesSearchPath } from "@/features/sales/navigation";
import { getProfileInitials, getSalesPositionLabel } from "@/features/sales/profile-display";
import type { Profile } from "@/lib/auth/profile";

export function SalesBrand({ large = false }: { large?: boolean } = {}) {
  return (
    <Image
      src="/brand/grwm-logo.webp"
      alt="GRWM Get Ready With Me"
      width={392}
      height={142}
      unoptimized
      className={`block h-auto ${large ? "w-[114px]" : "w-[98px]"}`}
    />
  );
}

const accountItem = "flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 text-sm font-semibold outline-none data-highlighted:bg-slate-100";

export function SalesShellHeader({ profile, onOpenMenu, sidebarCollapsed, onToggleSidebar, demoMode }: {
  profile: Profile;
  onOpenMenu: () => void;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  demoMode: boolean;
}) {
  const router = useRouter();
  const { logout, pending, failed } = useLogout();
  const positionLabel = getSalesPositionLabel(profile.position_code, demoMode);
  const [searchMessage, setSearchMessage] = useState("");

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = String(new FormData(event.currentTarget).get("query") ?? "").trim();
    if (!query) return;
    const path = getSalesSearchPath(query, canAccessSalesChecklist(profile.position_code));
    if (path) {
      setSearchMessage("");
      router.push(path);
    } else {
      setSearchMessage("Topik belum ditemukan. Coba cari Sales Playbook, Kamus CDB, atau Sales Journey.");
    }
  }

  return (
    <header className="sticky top-0 z-10 flex min-h-16 items-center justify-between gap-3 border-b bg-card px-4 pt-[env(safe-area-inset-top)] sm:px-6 lg:min-h-[76px] lg:px-8">
      <Button variant="ghost" size="icon" className="size-11 min-[1024px]:hidden" aria-label="Buka navigasi" onClick={onOpenMenu}><Menu className="size-6" /></Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="hidden size-11 shrink-0 min-[1024px]:inline-flex"
        aria-label={sidebarCollapsed ? "Buka sidebar" : "Ciutkan sidebar"}
        title={sidebarCollapsed ? "Buka sidebar" : "Ciutkan sidebar"}
        aria-controls="sales-desktop-sidebar"
        aria-expanded={!sidebarCollapsed}
        onClick={onToggleSidebar}
      >
        {sidebarCollapsed ? <PanelLeftOpen className="size-5" aria-hidden="true" /> : <PanelLeftClose className="size-5" aria-hidden="true" />}
      </Button>
      <Link href="/sales/dashboard" className="absolute left-1/2 -translate-x-1/2 md:hidden" aria-label="Dashboard GRWM"><SalesBrand /></Link>
      <form role="search" onSubmit={search} className="relative hidden w-full max-w-[450px] md:block">
        <Search className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <Input name="query" type="search" autoComplete="off" aria-label="Cari panduan, SOP, atau topik" placeholder="Cari panduan, SOP, atau topik..." onChange={() => setSearchMessage("")} className="h-[42px] rounded-[11px] border-[#dce3ed] bg-[#f5f7fa] pl-11 text-base lg:text-xs" />
        {searchMessage && <p role="status" className="absolute inset-x-0 top-full mt-2 rounded-lg border bg-card px-4 py-3 text-xs shadow-sm">{searchMessage}</p>}
      </form>
      <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-4">
        <NotificationPopover demoMode={demoMode} />
        <AccountMenu.Root modal={false}>
          <AccountMenu.Trigger
            render={<Button variant="ghost" />}
            className="group h-11 gap-2.5 rounded-[10px] px-1 text-xs font-semibold text-slate-700 data-popup-open:bg-card data-popup-open:ring-1 data-popup-open:ring-primary data-popup-open:ring-offset-2 sm:px-2"
            aria-label={`Menu akun ${profile.display_name}`}
          >
            <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-[#eff3f7] text-slate-500"><UserRound className="size-[19px]" aria-hidden="true" /></span>
            <span className="hidden max-w-40 truncate sm:block">{profile.display_name}</span>
            <ChevronDown className="hidden size-4 shrink-0 group-data-popup-open:rotate-180 sm:block" aria-hidden="true" />
          </AccountMenu.Trigger>
          <AccountMenu.Portal>
            <AccountMenu.Positioner align="end" sideOffset={10} collisionPadding={12} className="z-30">
              <AccountMenu.Popup aria-label="Menu akun" className="w-64 max-w-[calc(100vw-24px)] rounded-xl border bg-card p-1.5 shadow-lg">
                <AccountMenu.Group>
                  <AccountMenu.GroupLabel className="flex flex-col items-center px-3 pt-3 pb-4 text-center">
                    <span aria-hidden="true" className="grid size-14 place-items-center rounded-full bg-red-50 text-lg font-extrabold text-primary">
                      {getProfileInitials(profile.display_name) || <UserRound className="size-6" />}
                    </span>
                    <span className="mt-2.5 max-w-full text-base leading-snug font-extrabold [overflow-wrap:anywhere]">{profile.display_name}</span>
                    {positionLabel && <span className="mt-1 max-w-full text-sm [overflow-wrap:anywhere] text-slate-600">{positionLabel}</span>}
                    {profile.dealer_code && <span className="mt-1 text-xs break-words text-muted-foreground">Kode Dealer {profile.dealer_code}</span>}
                    {demoMode && <span className="mt-2 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">Akses demo lokal</span>}
                  </AccountMenu.GroupLabel>
                  <AccountMenu.Separator className="mx-2 my-1 border-t" />
                  <AccountMenu.LinkItem render={<Link href="/sales/pengaturan" />} closeOnClick className={accountItem}>
                    <Settings className="size-4" aria-hidden="true" /> Lihat Pengaturan
                  </AccountMenu.LinkItem>
                  <AccountMenu.Item
                    render={<button type="button" />}
                    nativeButton
                    disabled={demoMode || pending}
                    closeOnClick={false}
                    onClick={logout}
                    className={`${accountItem} text-primary data-highlighted:bg-red-50 data-disabled:opacity-55`}
                  >
                    <LogOut className="size-4" aria-hidden="true" /> {pending ? "Keluar…" : "Keluar Akun"}
                  </AccountMenu.Item>
                  {failed && <p role="alert" className="px-3 pt-2 pb-1.5 text-xs text-primary">Gagal keluar. Coba lagi.</p>}
                </AccountMenu.Group>
              </AccountMenu.Popup>
            </AccountMenu.Positioner>
          </AccountMenu.Portal>
        </AccountMenu.Root>
      </div>
    </header>
  );
}
