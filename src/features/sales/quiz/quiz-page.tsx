"use client";

import { ChevronDown, Pencil, RotateCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";

export function QuizPage({ demoMode }: { demoMode: boolean }) {
  const router = useRouter();
  const [refreshing, startTransition] = useTransition();

  return (
    <div className="space-y-6 text-[#182230]">
      <header className="flex items-center gap-3">
        <span className="grid size-[42px] shrink-0 place-items-center rounded-[13px] bg-red-50 text-primary">
          <Pencil className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-xl leading-tight font-extrabold sm:text-[23px]">Kuis &amp; Evaluasi CDB</h1>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Kuis resmi GRWM • Setiap kuis hanya dapat dikerjakan satu kali.</p>
        </div>
      </header>

      <details className="group rounded-2xl border bg-card shadow-sm">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-2xl p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:gap-3 sm:p-5 [&::-webkit-details-marker]:hidden">
          <span className="min-w-0">
            <span className="block text-base font-extrabold">Rapor Kuis Saya</span>
            <span className="mt-1.5 block text-xs leading-relaxed text-muted-foreground">Ringkasan hasil evaluasi CDB yang sudah kamu kerjakan.</span>
          </span>
          <span className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="rounded-full bg-red-50 px-2 py-1 text-[11px] font-bold text-red-700">Pribadi</span>
            <ChevronDown className="size-4 text-muted-foreground group-open:rotate-180" aria-hidden="true" />
          </span>
        </summary>
        <div className="px-4 pb-4 sm:px-5 sm:pb-5">
          <dl className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              ["Kuis selesai", demoMode ? "0" : "—"],
              ["Rata-rata nilai", "—"],
              ["Kuis lulus", demoMode ? "0" : "—"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border bg-muted/50 p-2.5 sm:p-4">
                <dt className="text-[11px] text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-xl font-extrabold">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 border-t pt-4 text-center text-xs leading-relaxed text-muted-foreground">
            {demoMode ? "Belum ada hasil kuis. Selesaikan kuis pertamamu untuk melihat rapor." : "Rapor belum tersedia. Data hasil kuis belum terhubung."}
          </p>
        </div>
      </details>

      <section aria-label="Daftar kuis" aria-busy={refreshing} className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <p role="status" className="text-xs text-muted-foreground">
            {refreshing ? "Memuat daftar kuis…" : demoMode ? "0 kuis tersedia" : "Daftar kuis belum tersedia"}
          </p>
          <Button
            type="button"
            variant="outline"
            className="min-h-11 shrink-0 rounded-[10px] bg-card font-bold sm:min-h-9"
            disabled={refreshing}
            onClick={() => startTransition(() => router.refresh())}
          >
            <RotateCw className="size-3.5" aria-hidden="true" />
            Muat ulang
          </Button>
        </div>
        <p className="rounded-2xl border border-dashed border-slate-300 bg-card px-4 py-8 text-center text-[13px] leading-relaxed text-muted-foreground sm:px-[18px] sm:py-10">
          {demoMode ? "Belum ada kuis aktif untuk akunmu. Periksa jadwal dan target peserta kuis dengan Admin." : "Daftar kuis resmi dari Admin GRWM belum terhubung."}
        </p>
      </section>
    </div>
  );
}
