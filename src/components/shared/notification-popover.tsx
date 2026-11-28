"use client";

import { Popover } from "@base-ui/react/popover";
import { Bell, BellOff, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NotificationPopover({ demoMode }: { demoMode: boolean }) {
  return (
    <Popover.Root>
      <Popover.Trigger
        render={<Button type="button" variant="ghost" size="icon" />}
        className="size-11 rounded-[10px] hover:bg-slate-100 data-popup-open:bg-slate-100"
        aria-label="Notifikasi"
      >
        <Bell className="size-[21px]" aria-hidden="true" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="end" sideOffset={8} collisionPadding={12} className="z-30">
          <Popover.Popup className="w-[360px] max-w-[calc(100vw-24px)] rounded-xl border bg-card p-3 text-sm shadow-lg">
            <div className="mb-2 flex items-center justify-between gap-3 pl-2">
              <Popover.Title className="text-base font-extrabold">Notifikasi</Popover.Title>
              <Popover.Close render={<Button type="button" variant="ghost" size="icon" />} className="size-11" aria-label="Tutup notifikasi">
                <X className="size-5" aria-hidden="true" />
              </Popover.Close>
            </div>
            <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed px-4 py-6 text-center">
              <BellOff className="mb-1 size-6 text-muted-foreground" aria-hidden="true" />
              <p className="font-semibold">{demoMode ? "Belum ada notifikasi" : "Notifikasi belum tersedia"}</p>
              <Popover.Description className="text-xs text-muted-foreground">{demoMode ? "Informasi terbaru akan tampil di sini." : "Data notifikasi belum terhubung."}</Popover.Description>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
