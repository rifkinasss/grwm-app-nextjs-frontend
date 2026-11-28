"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  ChartNoAxesCombined,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  RefreshCw,
  Store,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { AdminDashboardData } from "@/features/admin-dashboard/data/dashboard.mock";

const icons = {
  users: Users,
  calendar: CalendarCheck,
  participation: CheckCircle2,
  activity: BookOpen,
  trend: ChartNoAxesCombined,
  dealer: Store,
};

export function AdminDashboard({ data }: { data: AdminDashboardData | null }) {
  const [period, setPeriod] = useState<"7" | "30">("7");
  const [refreshMessage, setRefreshMessage] = useState("");
  const availableTrend = data?.trendByPeriod[period];
  const metrics = data?.metrics;

  return (
    <div className="space-y-5 text-[#344054] sm:space-y-6">
      <section
        className="flex flex-col justify-between gap-5 xl:flex-row xl:items-start"
        aria-labelledby="admin-dashboard-title"
      >
        <div className="flex items-center gap-4">
          <span className="flex size-[68px] shrink-0 items-center justify-center rounded-[20px] bg-[#fff0f2] text-[#e60012]">
            <ChartNoAxesCombined className="size-8" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#e60012]">
              Executive Overview
            </p>
            <h1
              id="admin-dashboard-title"
              className="mt-1 text-[28px] font-bold leading-tight tracking-[-.04em] text-[#172033] sm:text-[32px]"
            >
              Dashboard Admin
            </h1>
            <p className="mt-2 text-sm text-[#65758f] sm:text-base">
              Ringkasan performa pembelajaran dan partisipasi Sales.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-end gap-3 xl:justify-end">
          <label className="grid gap-2 text-sm font-semibold">
            Periode
            <span className="relative">
              <select
                aria-label="Periode dashboard"
                value={period}
                onChange={(event) => {
                  setPeriod(event.target.value as "7" | "30");
                  setRefreshMessage("");
                }}
                className="h-[56px] min-w-[188px] appearance-none rounded-[15px] border border-[#d9e1ed] bg-white px-5 pr-11 text-base text-[#344054] outline-none focus-visible:ring-2 focus-visible:ring-[#e60012]"
              >
                <option value="7">7 Hari Terakhir</option>
                <option value="30">30 Hari Terakhir</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2" />
            </span>
          </label>
          <Button
            variant="outline"
            className="h-[56px] rounded-[15px] border-[#ffbfc7] px-5 text-base font-bold text-[#e60012] hover:bg-[#fff1f2]"
            onClick={() =>
              setRefreshMessage(
                data
                  ? "Data pratinjau bersifat statis; pembaruan live belum tersedia."
                  : "Sumber data dashboard belum terhubung.",
              )
            }
          >
            <RefreshCw className="mr-2 size-4" />
            Perbarui
          </Button>
          <p className="w-full text-right text-xs text-[#65758f]">
            Terakhir diperbarui: {data?.updatedAt ?? "Belum tersedia"}
          </p>
          {refreshMessage && (
            <p
              role="status"
              className="w-full text-right text-xs text-[#65758f]"
            >
              {refreshMessage}
            </p>
          )}
        </div>
      </section>

      <section
        aria-label="Sambutan Admin"
        className="relative flex min-h-[105px] items-center overflow-visible rounded-[16px] bg-gradient-to-r from-[#e60012] via-[#dc0014] to-[#f43f5e] px-6 py-5 text-white sm:px-9"
      >
        <div
          aria-hidden="true"
          className="absolute -right-14 -top-36 size-[300px] rounded-full border-[24px] border-white/10"
        />
        <h2 className="relative z-[1] text-[23px] font-extrabold tracking-[-.03em] sm:text-[26px]">
          Selamat datang, Admin GRWM
        </h2>
        <Image
          src="/grwm-admin-mascot.webp"
          alt="Maskot beruang Horeee GRWM"
          width={145}
          height={145}
          priority
          className="absolute bottom-0 right-[12px] z-[2] h-[125px] w-[125px] object-contain sm:right-[25px] sm:h-[145px] sm:w-[145px]"
        />
      </section>

      <section
        aria-label="Indikator utama"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6"
      >
        {(
          metrics ??
          [
            "Total Sales",
            "Sales Aktif Hari Ini",
            "Partisipasi Harian",
            "Aktivitas Hari Ini",
            "Partisipasi dibanding kemarin",
            "Dealer Aktif",
          ].map((label) => ({
            label,
            value: "—",
            note: "Belum tersedia",
            icon: "users" as const,
          }))
        ).map((metric) => {
          const Icon = icons[metric.icon];
          return (
            <Card
              key={metric.label}
              className="[--card-spacing:0px] min-h-[120px] justify-center gap-0 rounded-[15px] border border-[#e0e6f0] border-b-4 border-b-[#fecdd3] py-0 shadow-[0_8px_25px_rgba(30,41,59,.04)]"
            >
              <div className="flex items-center gap-3 px-3 py-[15px]">
                <span className="flex size-[50px] shrink-0 items-center justify-center rounded-[13px] bg-[#fff0f2] text-[#e60012]">
                  <Icon className="size-6" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold leading-4 text-[#344054]">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-[28px] font-bold leading-tight tracking-[-.04em] text-[#101828]">
                    {metric.value}
                  </p>
                  {metric.note && (
                    <p className="mt-1 text-xs leading-4 text-[#65758f]">
                      {metric.note}
                    </p>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </section>

      <section
        aria-label="Tren dan partisipasi dealer"
        className="grid gap-4 xl:grid-cols-[1fr_1fr]"
      >
        <Card className="min-h-[450px] rounded-[20px] border border-[#e0e6f0] shadow-[0_8px_26px_rgba(30,41,59,.035)]">
          <CardContent className="p-5 sm:p-7">
            <h2 className="text-[22px] font-bold tracking-[-.03em] text-[#172033]">
              Tren Sales Aktif
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#65758f]">
              Pengguna unik per hari, berdasarkan tanggal WITA. Populasi
              historis memakai direktori saat ini.
            </p>
            {availableTrend ? (
              <div
                className="mt-6 h-[285px] w-full"
                data-testid="sales-trend-chart"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={availableTrend}
                    margin={{ top: 12, right: 12, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="salesTrendFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#e60012"
                          stopOpacity={0.11}
                        />
                        <stop
                          offset="100%"
                          stopColor="#e60012"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#e4eaf2" vertical={false} />
                    <XAxis
                      dataKey="date"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      tickMargin={12}
                    />
                    <YAxis
                      domain={[0, 8]}
                      ticks={[0, 2, 4, 6, 8]}
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      width={32}
                    />
                    <Tooltip
                      cursor={{ stroke: "#d3dce8", strokeDasharray: "4 4" }}
                      contentStyle={{
                        border: "1px solid #e1e7f0",
                        borderRadius: 12,
                        fontFamily: "inherit",
                      }}
                      formatter={(value) => [
                        `${value} Sales aktif`,
                        "Pengguna unik",
                      ]}
                    />
                    <Area
                      type="linear"
                      dataKey="activeSales"
                      stroke="#e60012"
                      strokeWidth={3}
                      fill="url(#salesTrendFill)"
                      activeDot={{
                        r: 6,
                        stroke: "#e60012",
                        strokeWidth: 2,
                        fill: "white",
                      }}
                      dot={{
                        r: 4,
                        stroke: "#e60012",
                        strokeWidth: 2,
                        fill: "white",
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div
                role="status"
                className="mt-6 flex h-[285px] items-center justify-center rounded-xl bg-[#f8fafc] px-6 text-center text-sm text-[#65758f]"
              >
                Data tren untuk periode 30 hari belum tersedia.
              </div>
            )}
            <p className="mt-4 rounded-[15px] bg-[#f7f9fc] px-4 py-3 text-sm text-[#475467]">
              Sorot, fokuskan, atau ketuk titik untuk melihat rincian.
            </p>
          </CardContent>
        </Card>

        <Card className="min-h-[450px] rounded-[20px] border border-[#e0e6f0] shadow-[0_8px_26px_rgba(30,41,59,.035)]">
          <CardContent className="p-5 sm:p-7">
            <h2 className="text-[22px] font-bold tracking-[-.03em] text-[#172033]">
              Partisipasi per Dealer
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#65758f]">
              Sales aktif hari ini dibandingkan populasi valid masing-masing
              dealer.
            </p>
            <div className="mt-7 space-y-6">
              {(data?.dealers ?? []).map((dealer) => (
                <div
                  key={dealer.name}
                  className="grid grid-cols-[minmax(130px,220px)_1fr_auto] items-center gap-3 text-sm"
                >
                  <p className="leading-5 text-[#344054]">{dealer.name}</p>
                  <div className="h-[18px] overflow-hidden rounded-full bg-[#f0f3f8]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#e60012] to-[#ff6178]"
                      style={{ width: `${dealer.participation}%` }}
                    />
                  </div>
                  <p className="font-bold text-[#344054]">
                    {dealer.participation}%
                  </p>
                </div>
              ))}
            </div>
            {data?.dealers.length ? (
              <p className="mt-5 rounded-[15px] bg-[#f7f9fc] px-4 py-3 text-sm text-[#475467]">
                {data.dealers[2]?.name}: {data.dealers[2]?.active}/
                {data.dealers[2]?.population} terdaftar ·{" "}
                {data.dealers[2]?.participation}%
              </p>
            ) : (
              <p className="mt-6 text-sm text-[#65758f]">
                Data dealer belum tersedia.
              </p>
            )}
          </CardContent>
        </Card>
      </section>

      <section
        aria-label="Tindak lanjut dan ringkasan"
        className="grid gap-4 lg:grid-cols-3"
      >
        {(
          data?.followUps ??
          [
            "Perlu Ditindaklanjuti",
            "Ringkasan Kuis",
            "Aktivitas Pembelajaran",
          ].map((title) => ({
            title,
            description: "Ringkasan belum tersedia.",
            link: null,
          }))
        ).map((item) => (
          <Card
            key={item.title}
            className="min-h-[182px] rounded-[17px] border border-[#e0e6f0] shadow-none"
          >
            <CardContent className="p-5">
              <h2 className="text-lg font-bold text-[#172033]">{item.title}</h2>
              <p className="mt-2 min-h-12 text-sm leading-6 text-[#65758f]">
                {item.description}
              </p>
              {item.link && (
                <Link
                  href={item.link.href}
                  className={`inline-flex h-12 items-center rounded-[13px] px-4 text-sm font-bold ${item.link.primary ? "bg-[#e60012] text-white hover:bg-[#c90010]" : "border border-[#ffbfc7] text-[#e60012] hover:bg-[#fff1f2]"}`}
                >
                  {item.link.label}
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              )}
            </CardContent>
          </Card>
        ))}
      </section>

      <section
        aria-label="Ringkasan Roleplay"
        className="rounded-[20px] border border-[#e0e6f0] bg-white p-5 shadow-[0_8px_26px_rgba(30,41,59,.035)] sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[22px] font-bold text-[#172033]">
            Result Roleplay
          </h2>
          <p className="text-sm text-[#65758f]">
            Periode {data?.roleplay.period ?? "—"}
          </p>
          <Link
            className="text-sm text-[#172033] hover:text-primary"
            href="/admin/roleplay"
          >
            Lihat Monitoring <ArrowRight className="ml-1 inline size-4" />
          </Link>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {(
            data?.roleplay.metrics ?? [
              { label: "Penilaian valid", value: "—" },
              { label: "Sales unik", value: "—" },
              { label: "Rata-rata Point", value: "—" },
            ]
          ).map((item) => (
            <div
              key={item.label}
              className="rounded-[16px] border border-[#e0e6f0] px-5 py-4"
            >
              <p className="text-sm text-[#65758f]">{item.label}</p>
              <p className="mt-1 text-[27px] font-bold text-[#172033]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <details className="group rounded-[20px] border border-[#e0e6f0] bg-white p-5 shadow-[0_8px_26px_rgba(30,41,59,.035)]">
        <summary className="flex cursor-pointer list-none items-center gap-2 text-base font-semibold text-[#172033]">
          <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
          Status Integrasi Dua Spreadsheet
        </summary>
        <div className="mt-4 flex items-start gap-3 rounded-xl bg-[#f7f9fc] p-4 text-sm leading-6 text-[#65758f]">
          <CircleHelp className="mt-1 size-4 shrink-0" />
          {data?.integrationStatus ??
            "Integrasi Google Sheets belum diverifikasi pada lingkungan ini."}
        </div>
      </details>
    </div>
  );
}
