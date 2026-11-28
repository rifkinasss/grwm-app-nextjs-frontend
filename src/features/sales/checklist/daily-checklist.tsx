"use client";

import { useState, useSyncExternalStore } from "react";
import { ChartNoAxesColumnIncreasing, CheckCircle2, ClipboardCheck, Hourglass, Info, Moon, Save, Store, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { restoreChecklist } from "./storage";

type Checkpoint = readonly [number, string, string];
type Session = "pagi" | "sore";

const sessions = [
  { id: "pagi", label: "Pagi", icon: Sun, caption: "Pemeriksaan Pembukaan Showroom", description: "Pemeriksaan sebelum aktivitas penjualan dimulai." },
  { id: "sore", label: "Sore", icon: Moon, caption: "Pemeriksaan Penutupan Showroom", description: "Pemeriksaan setelah aktivitas operasional selesai." },
] as const;

function ChecklistProgress({ total, done }: { total: number; done: number }) {
  const pending = total - done;
  const percentage = total ? Math.round(done * 100 / total) : 0;
  const complete = pending === 0;

  return (
    <aside aria-label="Progress Checklist" className="rounded-[14px] border bg-card p-[22px]">
      <h3 className="mb-6 flex items-center gap-2 text-sm font-extrabold"><ChartNoAxesColumnIncreasing className="size-4 text-primary" aria-hidden="true" /> Progress Checklist</h3>
      <div aria-hidden="true" className="mx-auto mb-[22px] grid size-40 place-items-center rounded-full" style={{ background: `conic-gradient(var(--primary) ${percentage}%, #eef0f3 0)` }}>
        <div className="flex size-32 flex-col items-center justify-center rounded-full bg-card">
          <strong className="text-[29px] leading-tight font-extrabold">{percentage}%</strong>
          <span className="mt-1 text-[11px] text-muted-foreground">Selesai</span>
        </div>
      </div>
      <div role="progressbar" aria-label="Aktivitas selesai" aria-valuenow={percentage} aria-valuetext={`${done} dari ${total} aktivitas selesai`} className="mb-5 h-2 overflow-hidden rounded-full bg-[#e8eaed]">
        <div className="h-full rounded-full bg-primary" style={{ width: `${percentage}%` }} />
      </div>
      <dl className="divide-y border-b text-xs">
        <div className="flex justify-between gap-2 py-3"><dt className="text-muted-foreground">Total Aktivitas</dt><dd className="font-extrabold">{total}</dd></div>
        <div className="flex justify-between gap-2 py-3"><dt className="text-muted-foreground">Sudah Diperiksa</dt><dd className="font-extrabold text-green-700">{done}</dd></div>
        <div className="flex justify-between gap-2 py-3"><dt className="text-muted-foreground">Belum Diperiksa</dt><dd className="font-extrabold text-primary">{pending}</dd></div>
      </dl>
      <p role="status" className={`mt-5 flex items-center justify-center gap-2 rounded-lg px-2 py-2.5 text-center text-[11px] font-bold ${complete ? "bg-green-50 text-green-800" : "bg-red-50 text-primary"}`}>
        {complete ? <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" /> : <Hourglass className="size-3 shrink-0" aria-hidden="true" />}
        {complete ? "Semua aktivitas selesai" : `${pending} aktivitas belum selesai`}
      </p>
      <p className="mt-[18px] text-[11px] leading-[1.7] text-muted-foreground">Centang aktivitas yang sudah diperiksa. Gunakan tombol detail untuk membaca panduan pemeriksaan.</p>
    </aside>
  );
}

function subscribeToStorage(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function useSavedChecklist(key: string | null) {
  return useSyncExternalStore(subscribeToStorage, () => {
    try {
      return key ? window.localStorage.getItem(key) : null;
    } catch {
      return null;
    }
  }, () => null);
}

export function DailyChecklist({ date, items, storageKey }: {
  date: string;
  items: Record<Session, readonly Checkpoint[]> | null;
  storageKey: string | null;
}) {
  const [session, setSession] = useState<Session>("pagi");
  const [checked, setChecked] = useState<Partial<Record<Session, Set<number>>>>({});
  const [feedback, setFeedback] = useState<Partial<Record<Session, { text: string; error: boolean }>>>({});
  const saved = {
    pagi: useSavedChecklist(storageKey && `${storageKey}:pagi`),
    sore: useSavedChecklist(storageKey && `${storageKey}:sore`),
  };

  function toggleCheckpoint(sessionId: Session, restored: Set<number>, checkpoint: number, value: boolean) {
    setFeedback((previous) => ({ ...previous, [sessionId]: undefined }));
    setChecked((previous) => {
      const next = new Set(previous[sessionId] ?? restored);
      if (value) next.add(checkpoint);
      else next.delete(checkpoint);
      return { ...previous, [sessionId]: next };
    });
  }

  function saveChecklist(sessionId: Session, selection: Set<number>) {
    if (!storageKey) return;

    try {
      window.localStorage.setItem(`${storageKey}:${sessionId}`, JSON.stringify([...selection]));
      setFeedback((previous) => ({ ...previous, [sessionId]: { text: "Checklist tersimpan di browser ini.", error: false } }));
    } catch {
      setFeedback((previous) => ({ ...previous, [sessionId]: { text: "Checklist gagal disimpan. Coba lagi.", error: true } }));
    }
  }

  return (
    <>
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:gap-5">
        <div>
          <p className="mb-2 flex items-center gap-1 text-[11px] font-extrabold tracking-[.09em] text-primary"><ClipboardCheck className="size-3" aria-hidden="true" /> DAILY ACTIVITY</p>
          <h1 className="mb-1.5 text-2xl font-extrabold tracking-tight sm:text-[28px]">Daily Checklist</h1>
          <p className="text-[13px] leading-relaxed text-muted-foreground">Pastikan kesiapan showroom dan aktivitas operasional setiap hari.</p>
        </div>
        <p className="rounded-[10px] border bg-card px-4 py-3 text-xs font-bold">{date}</p>
      </header>

      {items ? (
        <Tabs value={session} onValueChange={(value) => setSession(value === "sore" ? "sore" : "pagi")} className="gap-[18px]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <TabsList aria-label="Sesi checklist" className="w-full rounded-[10px] bg-[#eceff2] p-1 group-data-horizontal/tabs:h-auto sm:w-[258px]">
              {sessions.map(({ id, label, icon: Icon }) => (
                <TabsTrigger key={id} value={id} className="h-auto min-h-10 gap-2 rounded-lg text-xs font-bold text-foreground data-active:bg-primary data-active:text-white data-active:hover:text-white after:hidden">
                  <Icon className="size-3.5" aria-hidden="true" /> {label}
                </TabsTrigger>
              ))}
            </TabsList>
            <p className="text-xs text-muted-foreground">{sessions.find(({ id }) => id === session)?.caption}</p>
          </div>

          {sessions.map(({ id, label, description }) => {
            const restored = restoreChecklist(saved[id], items[id].map(([number]) => number));
            const selection = checked[id] ?? restored;
            return (
              <TabsContent key={id} value={id} className="grid min-w-0 items-start gap-[18px] focus-visible:outline-2 focus-visible:outline-primary min-[1100px]:grid-cols-[minmax(0,1fr)_275px]">
                <section aria-labelledby={`checklist-title-${id}`} className="rounded-[14px] border bg-card">
                  <header className="flex items-center gap-[13px] border-b p-[15px] sm:p-5">
                    <span className="grid size-[43px] shrink-0 place-items-center rounded-[10px] bg-red-50 text-primary"><Store className="size-6" aria-hidden="true" /></span>
                    <div>
                      <h2 id={`checklist-title-${id}`} className="mb-1 text-[17px] leading-tight font-extrabold">Checkpoint Showroom – {label}</h2>
                      <p className="text-xs text-muted-foreground">{description}</p>
                    </div>
                  </header>
                  <ul className="divide-y divide-slate-100 px-3.5 py-1.5 sm:px-5">
                    {items[id].map(([number, title, detail]) => {
                      const inputId = `checkpoint-${id}-${number}`;
                      const isChecked = selection.has(number);
                      return (
                        <li key={number} className="flex min-h-[74px] items-center gap-2.5 py-2 sm:gap-[13px]">
                          <Checkbox id={inputId} checked={isChecked} onCheckedChange={(value) => toggleCheckpoint(id, restored, number, value)} className="ml-0.5 size-[19px] border-slate-500 after:inset-0" aria-labelledby={`${inputId}-title`} />
                          <label htmlFor={inputId} className="flex min-h-11 min-w-0 flex-1 cursor-pointer flex-col justify-center gap-1 py-2">
                            <strong id={`${inputId}-title`} className={`text-xs leading-5 font-semibold ${isChecked ? "text-muted-foreground line-through" : ""}`}>{title}</strong>
                            <span className="text-[10px] text-muted-foreground">Checkpoint No. {number}</span>
                          </label>
                          <Dialog>
                            <DialogTrigger aria-label={`Detail ${title}`} render={<Button variant="outline" />} className="min-h-11 shrink-0 rounded-[7px] bg-card px-2.5 text-[11px] text-slate-600 shadow-none hover:border-primary hover:text-primary sm:min-h-8">Detail</DialogTrigger>
                            <DialogContent showCloseButton={false}>
                              <div>
                                <p className="mb-2 text-[10px] font-extrabold tracking-wide text-primary">DETAIL PEMERIKSAAN</p>
                                <DialogTitle className="text-base leading-snug font-bold">{title}</DialogTitle>
                              </div>
                              <DialogDescription>{detail}</DialogDescription>
                              <p className="flex gap-2 rounded-lg bg-muted p-3 text-xs leading-relaxed text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> Pastikan pemeriksaan benar-benar dilakukan sebelum menandai aktivitas sebagai selesai.</p>
                              <div className="flex justify-end"><DialogClose render={<Button />} className="min-h-10">Mengerti</DialogClose></div>
                            </DialogContent>
                          </Dialog>
                        </li>
                      );
                    })}
                  </ul>
                  <footer className="flex flex-col gap-3 border-t px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                    <div>
                      <p className="flex items-start gap-2 text-[11px] leading-relaxed text-muted-foreground"><Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" /> Hasil demo disimpan di browser ini berdasarkan Honda ID, tanggal, dan sesi.</p>
                      <p role="status" className={`text-xs font-semibold ${feedback[id]?.error ? "text-red-700" : "text-green-700"} ${feedback[id] ? "mt-2" : ""}`}>{feedback[id]?.text}</p>
                    </div>
                    <Button type="button" onClick={() => saveChecklist(id, selection)} disabled={!storageKey} className="min-h-11 shrink-0 gap-2 rounded-lg px-4 text-xs font-bold sm:min-h-10">
                      <Save className="size-3.5" aria-hidden="true" /> Simpan Checklist
                    </Button>
                  </footer>
                </section>
                <ChecklistProgress total={items[id].length} done={selection.size} />
              </TabsContent>
            );
          })}
        </Tabs>
      ) : (
        <p className="rounded-[14px] border bg-card p-5 text-sm text-muted-foreground">Daftar pemeriksaan belum tersedia. Integrasi Google Sheets masih tertunda.</p>
      )}
    </>
  );
}
