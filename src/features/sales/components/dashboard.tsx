import Image from "next/image";
import Link from "next/link";
import { Award, BookOpen, ChevronRight, ClipboardCheck, Route, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export type SalesDashboardData = {
  completed: number;
  total: number;
  morning: string;
  afternoon: string;
  lastQuizScore: number | null;
  roleplayScore: number | null;
  kamusOpened: boolean;
  recent: { id: string; page: keyof typeof historyPages; time: string }[];
};

const shortcuts = [
  { title: "Sales Journey", description: "Tahapan aktivitas penjualan dan pelayanan Honda", href: "/sales/journey", icon: Route },
  { title: "Sales Playbook", description: "Akses SOP dan materi pendukung Sales People", href: "/sales/playbook", icon: BookOpen },
];

const historyPages = {
  journey: { title: "Sales Journey", icon: Route },
  checklist: { title: "Daily Checklist", icon: ClipboardCheck },
  playbook: { title: "Sales Playbook", icon: BookOpen },
  "kamus-cdb": { title: "Kamus CDB", icon: BookOpen },
  "kuis-cdb": { title: "Kuis CDB", icon: Trophy },
};

const monitorCard = "sales-monitor-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const iconTile = "grid size-14 shrink-0 place-items-center rounded-xl max-sm:size-16";

export function SalesDashboard({ data, checklistEligible }: { data: SalesDashboardData | null; checklistEligible: boolean }) {
  const percentage = data?.total ? Math.round((data.completed / data.total) * 100) : 0;
  const kamusUnread = data?.kamusOpened === false;
  const recent = data?.recent.filter(({ page }) => checklistEligible || page !== "checklist");

  return (
    <div className="space-y-7">
      <h1 className="sr-only">Dashboard Sales GRWM</h1>
      <Image
        src="/grwm-sales-banner.webp"
        width={2170}
        height={725}
        alt="Selamat datang di GRWM, Get Ready With Me. Pusat panduan, checklist, dan tools untuk mendukung aktivitas penjualan Anda di Honda. Astra Motor Kaltim 1."
        preload
        unoptimized
        className="block h-auto w-full rounded-xl sm:rounded-[18px]"
      />

      <section aria-labelledby="sales-monitoring-title">
        <div className="mb-6">
          <h2 id="sales-monitoring-title" className="sales-dashboard-heading">Monitoring Aktivitas Saya</h2>
          <p className="sales-dashboard-subtitle">Pantau progres belajar dan kesiapan hari ini.</p>
        </div>
        <div className="sales-monitor-grid">
          <Card className={`${monitorCard} ${kamusUnread ? "sales-monitor-unread" : ""}`}>
            <span className={`${iconTile} bg-red-50 text-primary`}><BookOpen className="size-6" aria-hidden="true" /></span>
            <div>
              <h3>Kamus CDB</h3>
              <Badge className={data?.kamusOpened ? "bg-emerald-100 text-emerald-800" : kamusUnread ? "bg-red-100 text-red-800" : "bg-muted text-muted-foreground"}>
                {data ? (kamusUnread ? "Belum dibuka" : "Sudah dibuka") : "Status belum tersedia"}
              </Badge>
              <p className="mt-2">{kamusUnread ? "Buka kamus untuk mempelajari istilah CDB." : "Panduan istilah CDB Honda."}</p>
              <Link href="/sales/kamus-cdb" className={buttonVariants({ className: "mt-3 min-h-9 rounded-[10px] px-4 text-xs font-bold shadow-[0_4px_12px_rgba(230,0,18,.15)] max-sm:min-h-11" })}>Buka Kamus</Link>
            </div>
          </Card>

          {checklistEligible && <Link href="/sales/checklist" className={monitorCard}>
            <span className="sales-monitor-ring" style={{ background: `conic-gradient(from -90deg, #e60012 0%, #ff4a57 ${percentage}%, #fde8ea ${percentage}%)` }}>
              <span>{data ? `${data.completed}/${data.total}` : "—"}</span>
            </span>
            <div>
              <h3>Daily Checklist</h3>
              <Badge className="bg-[#fff1f2] text-[#d60012]">{data ? `${percentage}% selesai` : "Data belum tersedia"}</Badge>
              {data && <p className="mt-3">Pagi: {data.morning} · Sore: {data.afternoon}</p>}
            </div>
          </Link>}

          <Link href="/sales/kuis-cdb" className={monitorCard}>
            <span className={`${iconTile} bg-amber-50 text-amber-700`}><Trophy className="size-6" aria-hidden="true" /></span>
            <div>
              <h3>Nilai Kuis CDB Terakhir</h3>
              <strong className="block text-3xl leading-tight font-extrabold text-[#a65f00]">{data?.lastQuizScore ?? "—"}</strong>
              <p className="mt-1">{data ? (data.lastQuizScore == null ? "Belum pernah mengerjakan kuis" : "Nilai terakhir") : "Data kuis belum tersedia"}</p>
            </div>
          </Link>

          <Link href="/sales/roleplay" className={monitorCard}>
            <span className={`${iconTile} bg-amber-50 text-amber-700`}><Award className="size-6" aria-hidden="true" /></span>
            <div>
              <h3>Result Roleplay</h3>
              <strong className="block text-sm font-semibold">{data ? (data.roleplayScore == null ? "Belum Ada Hasil Roleplay" : `${data.roleplayScore}%`) : "Data roleplay belum tersedia"}</strong>
              <p className="mt-2">Hasil evaluasi pribadi dari 21 indikator.</p>
              <span className="mt-3 inline-flex min-h-9 items-center rounded-[10px] bg-primary px-4 text-xs font-bold text-primary-foreground">Lihat Hasil <ChevronRight className="ml-1 size-3.5" aria-hidden="true" /></span>
            </div>
          </Link>
        </div>
      </section>

      <section aria-labelledby="sales-shortcut-title">
        <div className="mb-4">
          <h2 id="sales-shortcut-title" className="sales-dashboard-heading">Akses Cepat</h2>
          <p className="sales-dashboard-subtitle">Jelajahi panduan aktivitas penjualan Honda.</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {shortcuts.map(({ title, description, href, icon: Icon }) => (
            <Link key={href} href={href} className="flex min-h-24 min-w-0 flex-col items-center justify-center gap-2 rounded-[14px] border bg-white p-3 text-center hover:border-red-300 sm:flex-row sm:gap-3.5 sm:p-5 sm:text-left">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-red-50 text-primary sm:size-12"><Icon className="size-5 sm:size-6" aria-hidden="true" /></span>
              <span className="min-w-0 flex-1"><strong className="block text-[13px]">{title}</strong><span className="mt-1 block text-[11px] text-muted-foreground">{description}</span></span>
              <ChevronRight className="hidden size-4 shrink-0 text-slate-400 sm:block" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="sales-history-title">
        <div className="mb-6">
          <h2 id="sales-history-title" className="sales-dashboard-heading">Riwayat Aktivitas Saya</h2>
          <p className="sales-dashboard-subtitle">Halaman yang terakhir Anda buka di GRWM.</p>
        </div>
        {recent?.length ? (
          <ul className="divide-y overflow-hidden rounded-[15px] border border-[#dce3ed] bg-card">
            {recent.map(({ id, page, time }) => {
              const { title, icon: Icon } = historyPages[page];
              return (
                <li key={id}>
                  <Link href={`/sales/${page}`} className="flex items-center gap-2.5 px-3 py-3.5 hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:gap-3.5 sm:px-[18px]">
                    <span className="grid size-9 shrink-0 place-items-center rounded-[11px] bg-[#eff3f7] text-slate-600 sm:size-[42px]">
                      <Icon className="size-5 sm:size-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <strong className="block text-[13px] leading-5 font-bold">{title}</strong>
                      <span className="mt-0.5 block text-[11px] leading-4 text-muted-foreground">Membuka halaman {title}</span>
                    </span>
                    <span className="shrink-0 text-[10px] text-muted-foreground tabular-nums sm:text-[11px]">{time}</span>
                    <ChevronRight className="size-4 shrink-0 text-slate-400 sm:size-5" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="rounded-[15px] border border-[#dce3ed] bg-card px-4 py-5 text-sm text-muted-foreground">
            {data ? "Belum ada riwayat kunjungan halaman." : "Riwayat aktivitas belum tersedia."}
          </div>
        )}
      </section>
    </div>
  );
}
