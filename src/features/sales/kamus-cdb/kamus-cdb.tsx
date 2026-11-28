"use client";

import { useState } from "react";
import { ExternalLink, Info, NotebookPen, RotateCw } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

const kamusUrl = "https://script.google.com/macros/s/AKfycbzLkbWFK3JgJH__tB3yAQcg_pFrbP3A0Q9eBie2F1f0sS4SEtb77ZtVOfJW8V8YqOsl/exec";

export function KamusCdb() {
  const [frameVersion, setFrameVersion] = useState(0);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-2 flex items-center gap-2 text-xs font-extrabold tracking-[.08em] text-primary">
            <NotebookPen className="size-3.5" aria-hidden="true" />
            CUSTOMER DATABASE GUIDE
          </p>
          <h1 className="mb-2 text-[25px] leading-tight font-extrabold sm:text-[34px]">Kamus CDB</h1>
          <p className="text-sm text-muted-foreground">Akses monitoring data pekerjaan langsung dari portal GRWM.</p>
        </div>
        <a
          href={kamusUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "outline", className: "min-h-11 shrink-0 rounded-[11px] bg-card font-bold" })}
        >
          <ExternalLink aria-hidden="true" />
          Buka Tab Baru
        </a>
      </header>

      <section aria-labelledby="kamus-cdb-panel" className="overflow-hidden rounded-[18px] border bg-card shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-3 py-2.5 sm:px-[18px] sm:py-3">
          <h2 id="kamus-cdb-panel" className="flex items-center gap-2.5 text-sm font-extrabold">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-primary" />
            Monitoring Data Pekerjaan
          </h2>
          <Button type="button" variant="outline" className="min-h-11 rounded-[11px] font-bold" onClick={() => setFrameVersion((current) => current + 1)}>
            <RotateCw aria-hidden="true" />
            Muat Ulang
          </Button>
        </div>
        <iframe
          key={frameVersion}
          title="Aplikasi Kamus CDB"
          src={kamusUrl}
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="block h-[78vh] min-h-[600px] w-full border-0 bg-white sm:h-[min(82vh,1050px)] sm:min-h-[650px]"
        />
      </section>

      <p className="flex items-start gap-2 text-xs text-muted-foreground">
        <Info className="size-4 shrink-0" aria-hidden="true" />
        <span>Jika aplikasi tidak tampil, gunakan tombol <strong>Buka Tab Baru</strong>.</span>
      </p>
    </div>
  );
}
