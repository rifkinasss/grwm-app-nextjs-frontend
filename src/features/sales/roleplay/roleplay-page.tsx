"use client";

import { Award } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { NativeSelect } from "@/components/shared/native-select";
import { Button } from "@/components/ui/button";

const noResults = "Belum Ada Hasil Roleplay";

export function RoleplayPage({ demoMode }: { demoMode: boolean }) {
  const router = useRouter();
  const [refreshing, startTransition] = useTransition();
  const refresh = () => startTransition(() => router.refresh());
  const status = demoMode ? noResults : "Data hasil Roleplay belum terhubung.";

  return (
    <div className="space-y-3.5 text-[#172033]">
      <header className="mb-6 flex items-center gap-3">
        <span className="grid size-[38px] shrink-0 place-items-center rounded-[11px] bg-red-50 text-primary">
          <Award className="size-[21px]" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-xl leading-tight font-extrabold sm:text-2xl">Result Roleplay</h1>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
            Lihat hasil evaluasi video roleplay dan perkembangan keterampilan penjualan Anda.
          </p>
        </div>
      </header>

      <div className="flex flex-wrap items-end gap-2.5">
        <label className="w-full min-w-0 space-y-1.5 text-xs font-semibold min-[360px]:w-[170px]">
          <span className="block">Periode penilaian</span>
          <NativeSelect defaultValue={demoMode ? "2026-10" : ""} disabled={!demoMode} onChange={refresh} className="min-h-11 text-base font-semibold sm:text-[13px]">
            {demoMode ? (
              <>
                <option value="2026-10">Oktober 2026</option>
                <option value="2026-09">September 2026</option>
              </>
            ) : (
              <option value="">Periode belum tersedia</option>
            )}
          </NativeSelect>
        </label>
        <Button type="button" variant="outline" disabled={refreshing || !demoMode} onClick={refresh} className="min-h-11 rounded-[9px] border-red-200 bg-card text-xs font-bold text-primary hover:text-primary">
          Perbarui
        </Button>
      </div>

      <p role="status" className="rounded-[10px] border bg-muted/35 px-3 py-2.5 text-[13px] text-muted-foreground">
        {refreshing ? "Memuat hasil pribadi…" : status}
      </p>

      {[
        ["Riwayat Penilaian", status],
        ["Perkembangan Point", demoMode ? "Grafik tersedia setelah ada minimal dua penilaian valid." : "Data perkembangan belum terhubung."],
      ].map(([title, message]) => (
        <section key={title} className="rounded-[14px] border bg-card p-4 shadow-sm">
          <h2 className="mb-3 text-base font-extrabold">{title}</h2>
          <p className="rounded-[10px] border border-dashed border-slate-300 p-4 text-center text-[13px] leading-relaxed text-muted-foreground">
            {message}
          </p>
        </section>
      ))}
    </div>
  );
}
