"use client";

import { useMemo, useState } from "react";
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable, type ColumnDef, type PaginationState, type SortingState } from "@tanstack/react-table";
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowDown, ArrowDownUp, ArrowUp, Award, CalendarDays, ChevronDown, ChevronUp, CircleHelp, ClipboardList, Download, Filter, RefreshCw, Search, SlidersHorizontal, UsersRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/shared/native-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { AdminModulePreviewData, RoleplayPreview } from "../data/preview";
import { calculateRoleplayResult } from "../model";

type ScoredAssessment = RoleplayPreview & ReturnType<typeof calculateRoleplayResult>;
type PerformanceRow = { rank: number; hondaId: string; name: string; dealer: string; count: number; bronze: number; silver: number; gold: number; platinum: number; average: number; goldPlus: number; status: RoleplayPreview["registrationStatus"] };
const card = "rounded-[16px] border-[#e2e8f0] bg-white shadow-[0_5px_20px_rgba(15,23,42,.035)]";
const field = "h-10 min-w-0 rounded-[10px] border-[#dbe2ec] bg-white text-xs shadow-none focus-visible:border-[#e60012] focus-visible:ring-[#e60012]/15";
const tiers = ["PLATINUM", "GOLD", "SILVER", "BRONZE"] as const;
const tierColors: Record<(typeof tiers)[number], string> = { PLATINUM: "#9b63e6", GOLD: "#f6b800", SILVER: "#aeb9c8", BRONZE: "#f07c3e" };

function FilterField({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="grid min-w-0 gap-1.5 text-[11px] font-bold text-[#334155]">{label}{children}</label>;
}

function Metric({ label, value, detail, icon: Icon, tint = "red" }: { label: string; value: string | number; detail: string; icon: typeof Award; tint?: string }) {
  const tone = tint === "purple" ? "bg-[#f2eaff] text-[#8b5bd5]" : tint === "amber" ? "bg-amber-50 text-amber-700" : tint === "slate" ? "bg-slate-100 text-slate-600" : tint === "orange" ? "bg-orange-50 text-orange-600" : "bg-[#fff0f2] text-[#e60012]";
  return <Card className={`${card} flex-row min-h-[118px] min-w-0 items-center gap-3 border-b-[3px] border-b-[#fecdd3] p-3.5 sm:gap-3.5 sm:p-4`}><CardContent className="flex-row min-w-0 flex-1 items-center gap-3 p-0 sm:gap-3.5"><span className={`grid size-11 shrink-0 place-items-center rounded-xl ${tone}`}><Icon className="size-[21px]" aria-hidden="true" /></span><div className="min-w-0 flex-1 text-right"><p className="break-words text-xl font-extrabold leading-tight tracking-[-.03em] tabular-nums text-[#172033] sm:text-2xl">{value}</p><p className="mt-1 text-[11px] font-bold leading-snug text-[#334155]">{label}</p><p className="mt-2 border-t border-[#edf1f6] pt-1.5 text-[9px] font-medium leading-snug text-[#64748b] sm:text-[10px]">{detail}</p></div></CardContent></Card>;
}

function downloadCsv(rows: ScoredAssessment[]) {
  const content = [["Honda ID", "Nama Sales", "Dealer", "Tanggal", "Point", "Result"], ...rows.map((row) => [row.hondaId, row.name, row.dealer, row.date, String(row.point ?? ""), row.result ?? ""])].map((row) => row.map((item) => `"${String(item).replace(/^([=+\-@\t\r])/, "'$1").replaceAll('"', '""')}"`).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([`\uFEFF${content}`], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a"); link.href = url; link.download = "GRWM-Preview-Roleplay.csv"; link.click(); URL.revokeObjectURL(url);
}

export function RoleplayDashboard({ data }: { data: AdminModulePreviewData }) {
  const [period, setPeriod] = useState("2026-10");
  const [dealer, setDealer] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [source, setSource] = useState("");
  const [area, setArea] = useState("");
  const [position, setPosition] = useState("");
  const [result, setResult] = useState("");
  const [date, setDate] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({ period: "2026-10", dealer: "", source: "", area: "", position: "", result: "", date: "" });
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [selected, setSelected] = useState<RoleplayPreview | null>(null);
  const [hoveredTier, setHoveredTier] = useState<(typeof tiers)[number] | null>(null);
  const [showMoreMetrics, setShowMoreMetrics] = useState(false);
  const [sorting, setSorting] = useState<SortingState>([{ id: "average", desc: true }]);
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 });
  const [notice, setNotice] = useState("");
  const assessments = useMemo(() => data.roleplay.rows
    .filter((row) => (!appliedFilters.period || row.period === appliedFilters.period) && (!appliedFilters.dealer || row.dealer === appliedFilters.dealer) && (!appliedFilters.source || row.source === appliedFilters.source) && (!appliedFilters.area || row.area === appliedFilters.area) && (!appliedFilters.position || row.position === appliedFilters.position) && (!appliedFilters.date || row.date === appliedFilters.date) && (!appliedFilters.result || calculateRoleplayResult(row.scores).result === appliedFilters.result))
    .map((row) => ({ ...row, ...calculateRoleplayResult(row.scores) })),
  [data.roleplay.rows, appliedFilters]);
  const complete = useMemo(() => assessments.filter((row) => row.status === "COMPLETED"), [assessments]);
  const counts = Object.fromEntries(tiers.map((tier) => [tier, complete.filter((row) => row.result === tier).length])) as Record<(typeof tiers)[number], number>;
  const average = complete.length ? complete.reduce((sum, row) => sum + (row.point ?? 0), 0) / complete.length : null;
  const unregistered = assessments.filter((row) => row.registrationStatus === "UNREGISTERED").length;
  const dayData = [...new Set(complete.map((row) => row.date))].sort().map((day) => ({ date: day, count: complete.filter((row) => row.date === day).length }));
  const dealerData = [...new Set(complete.map((row) => row.dealer))].map((name) => {
    const rows = complete.filter((row) => row.dealer === name);
    return { name, average: rows.reduce((sum, row) => sum + (row.point ?? 0), 0) / rows.length, count: rows.length };
  }).sort((a, b) => b.average - a.average);
  const performanceRows = useMemo(() => {
    const grouped = new Map<string, PerformanceRow>();
    for (const row of complete) {
      const item = grouped.get(row.hondaId) ?? { rank: 0, hondaId: row.hondaId, name: row.name, dealer: row.dealer, count: 0, bronze: 0, silver: 0, gold: 0, platinum: 0, average: 0, goldPlus: 0, status: row.registrationStatus };
      item.count += 1;
      item.average += row.point ?? 0;
      if (row.result === "PLATINUM") item.platinum += 1;
      if (row.result === "GOLD") item.gold += 1;
      if (row.result === "SILVER") item.silver += 1;
      if (row.result === "BRONZE") item.bronze += 1;
      if (row.result === "GOLD" || row.result === "PLATINUM") item.goldPlus += 1;
      grouped.set(row.hondaId, item);
    }
    return [...grouped.values()].map((row) => ({ ...row, average: row.average / row.count, goldPlus: row.goldPlus / row.count * 100 }))
      .filter((row) => !status || row.status === status)
      .sort((a, b) => b.average - a.average || a.hondaId.localeCompare(b.hondaId))
      .map((row, index) => ({ ...row, rank: index + 1 }));
  }, [complete, status]);
  const columns = useMemo<ColumnDef<PerformanceRow>[]>(() => [
    { accessorKey: "rank", header: "Ranking", enableGlobalFilter: false },
    { accessorKey: "hondaId", header: "Honda ID" },
    { accessorKey: "name", header: "Nama Sales" },
    { accessorKey: "dealer", header: "Dealer" },
    { accessorKey: "count", header: "Total Penilaian", enableGlobalFilter: false },
    { accessorKey: "bronze", header: "Bronze", enableGlobalFilter: false },
    { accessorKey: "silver", header: "Silver", enableGlobalFilter: false },
    { accessorKey: "gold", header: "Gold", enableGlobalFilter: false },
    { accessorKey: "platinum", header: "Platinum", enableGlobalFilter: false },
    { accessorKey: "average", header: "Rata-rata Point", enableGlobalFilter: false, cell: ({ getValue }) => `${(getValue<number>() * 100).toFixed(2)}%` },
    { accessorKey: "goldPlus", header: "% Gold+", enableGlobalFilter: false, cell: ({ getValue }) => `${getValue<number>().toFixed(0)}%` },
    { accessorKey: "status", header: "Status Performa", enableGlobalFilter: false, cell: ({ getValue }) => { const registered = getValue<RoleplayPreview["registrationStatus"]>() === "REGISTERED"; return <Badge variant="outline" className={registered ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-amber-200 bg-amber-50 text-amber-900"}>{registered ? "Terdaftar GRWM" : "Honda ID belum terdaftar"}</Badge>; } },
    { id: "detail", header: "Detail", enableSorting: false, enableGlobalFilter: false, cell: ({ row }) => <Button variant="outline" size="sm" onClick={() => setSelected(complete.find((item) => item.hondaId === row.original.hondaId) ?? null)}>Detail</Button> },
  ], [complete]);
  const table = useReactTable({ data: performanceRows, columns, state: { globalFilter: search, sorting, pagination }, onGlobalFilterChange: setSearch, onSortingChange: setSorting, onPaginationChange: setPagination, globalFilterFn: "includesString", getColumnCanGlobalFilter: (column) => ["hondaId", "name", "dealer"].includes(column.id), getCoreRowModel: getCoreRowModel(), getFilteredRowModel: getFilteredRowModel(), getSortedRowModel: getSortedRowModel(), getPaginationRowModel: getPaginationRowModel() });
  const filteredPerformance = table.getFilteredRowModel().rows;
  const visiblePerformance = table.getRowModel().rows;
  const activeExtra = [source, area, position, result, date].filter(Boolean).length;
  function clearFilters() { const empty = { period: "", dealer: "", source: "", area: "", position: "", result: "", date: "" }; setPeriod(""); setDealer(""); setSource(""); setArea(""); setPosition(""); setResult(""); setDate(""); setAppliedFilters(empty); setSearch(""); setStatus(""); table.setPageIndex(0); setNotice("Filter pratinjau dibersihkan."); }

  const metrics = [
    { label: "Total Penilaian Valid", value: complete.length, detail: "Penilaian berstatus selesai", icon: ClipboardList },
    { label: "Sales Unik Dinilai", value: new Set(assessments.map((row) => row.hondaId)).size, detail: "Peserta pada hasil filter", icon: UsersRound },
    { label: "Rata-rata Point", value: average === null ? "—" : `${(average * 100).toFixed(2)}%`, detail: "Skala poin 0–100%", icon: Award },
    ...tiers.map((tier) => ({ label: tier, value: counts[tier], detail: "Penilaian pada kategori ini", icon: Award, tint: tier === "PLATINUM" ? "purple" : tier === "GOLD" ? "amber" : tier === "SILVER" ? "slate" : "orange" })),
  ];

  return <div className="space-y-4">
    <Card className={`${card} gap-0 py-0`}><CardContent className="space-y-4 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-sm font-extrabold text-[#172033]">Filter Monitoring Global</h2><span className="text-[11px] text-[#64748b]">Tanggal menggunakan WITA</span></div>
      <div className="grid items-end gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(160px,1fr)_minmax(160px,1fr)_auto_auto_auto]">
        <FilterField label="Periode"><NativeSelect className={field} value={period} onChange={(event) => { setPeriod(event.target.value); table.setPageIndex(0); }}><option value="">Semua periode</option>{data.roleplay.periods.map((item) => <option key={item} value={item}>{new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${item}-01T00:00:00Z`))}</option>)}</NativeSelect></FilterField>
        <FilterField label="Dealer"><NativeSelect className={field} value={dealer} onChange={(event) => { setDealer(event.target.value); table.setPageIndex(0); }}><option value="">Semua dealer</option>{[...new Set(data.roleplay.rows.map((row) => row.dealer))].map((item) => <option key={item}>{item}</option>)}</NativeSelect></FilterField>
        <Button type="button" variant="outline" aria-expanded={filtersOpen} aria-controls="roleplay-additional-filters" onClick={() => setFiltersOpen((open) => !open)}><SlidersHorizontal className="mr-2 size-4" />Filter{activeExtra > 0 && <span className="ml-2 grid size-5 place-items-center rounded-full bg-[#fff0f2] text-[10px] font-bold text-[#c40010]">{activeExtra}</span>}</Button>
        <Button type="button" className="bg-[#e60012] text-white hover:bg-[#c90010]" onClick={() => { setAppliedFilters({ period, dealer, source, area, position, result, date }); table.setPageIndex(0); setNotice("Filter pratinjau diterapkan."); }}><Filter className="mr-2 size-4" />Terapkan</Button>
        <div className="flex gap-2"><Button type="button" variant="outline" onClick={clearFilters}>Bersihkan</Button><Button type="button" variant="outline" onClick={() => setNotice("Data fixture lokal sudah terbaru; tidak ada koneksi spreadsheet yang dipanggil.")}><RefreshCw className="mr-2 size-4" />Perbarui</Button></div>
      </div>
      {filtersOpen && <div id="roleplay-additional-filters" className="grid gap-3 border-t border-[#edf1f6] pt-4 sm:grid-cols-2 xl:grid-cols-5">
        <FilterField label="Sumber Spreadsheet"><NativeSelect className={field} value={source} onChange={(event) => setSource(event.target.value)}><option value="">Semua sumber</option>{data.roleplay.sources.map((item) => <option key={item}>{item}</option>)}</NativeSelect></FilterField>
        <FilterField label="Area"><NativeSelect className={field} value={area} onChange={(event) => setArea(event.target.value)}><option value="">Semua area</option>{[...new Set(data.roleplay.rows.map((row) => row.area))].map((item) => <option key={item}>{item}</option>)}</NativeSelect></FilterField>
        <FilterField label="Jabatan"><NativeSelect className={field} value={position} onChange={(event) => setPosition(event.target.value)}><option value="">Semua jabatan</option>{[...new Set(data.roleplay.rows.map((row) => row.position))].map((item) => <option key={item}>{item}</option>)}</NativeSelect></FilterField>
        <FilterField label="Result"><NativeSelect className={field} value={result} onChange={(event) => setResult(event.target.value)}><option value="">Semua result</option>{tiers.map((item) => <option key={item}>{item}</option>)}</NativeSelect></FilterField>
        <FilterField label="Tanggal"><Input className={field} type="date" value={date} onChange={(event) => setDate(event.target.value)} /></FilterField>
      </div>}
      {notice && <p role="status" className="text-xs text-[#64748b]">{notice}</p>}
    </CardContent></Card>

    <p className="text-xs leading-relaxed text-[#64748b]">{complete.length} penilaian valid · {new Set(assessments.map((row) => row.hondaId)).size} Sales unik · {unregistered} penilaian dari Honda ID yang belum terdaftar GRWM. Poin = jumlah nilai indikator / 19.</p>
    <section aria-label="Ringkasan Result Roleplay" className="space-y-3">
      <div className="grid grid-cols-1 gap-3 min-[560px]:grid-cols-2 min-[769px]:grid-cols-3 min-[1101px]:grid-cols-5">{metrics.slice(0, 5).map((metric) => <Metric key={metric.label} {...metric} />)}</div>
      {metrics.length > 5 && <><div className="flex justify-end"><Button type="button" variant="outline" className="h-9 rounded-lg border-[#dbe2ec] px-4 text-xs font-semibold" aria-expanded={showMoreMetrics} onClick={() => setShowMoreMetrics((shown) => !shown)}>{showMoreMetrics ? <>Sembunyikan <ChevronUp className="ml-2 size-4" /></> : <>Selengkapnya ({metrics.length - 5}) <ChevronDown className="ml-2 size-4" /></>}</Button></div>{showMoreMetrics && <div className="grid grid-cols-1 gap-3 min-[560px]:grid-cols-2 min-[769px]:grid-cols-3 min-[1101px]:grid-cols-5">{metrics.slice(5).map((metric) => <Metric key={metric.label} {...metric} />)}</div>}</>}
    </section>

    <div className="grid gap-4 xl:grid-cols-3">
      <Card className={card}><CardHeader><CardTitle className="text-sm font-extrabold">Distribusi Result</CardTitle></CardHeader><CardContent className="grid min-h-[250px] grid-cols-1 items-center gap-2 sm:grid-cols-[minmax(160px,.9fr)_1fr]"><div className="relative h-[220px] min-w-0"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={tiers.map((name) => ({ name, value: counts[name] }))} dataKey="value" nameKey="name" innerRadius="56%" outerRadius="82%" paddingAngle={2} onMouseEnter={(_, index) => setHoveredTier(tiers[index] ?? null)} onMouseLeave={() => setHoveredTier(null)}><Cell key="PLATINUM" fill={tierColors.PLATINUM} /><Cell key="GOLD" fill={tierColors.GOLD} /><Cell key="SILVER" fill={tierColors.SILVER} /><Cell key="BRONZE" fill={tierColors.BRONZE} /></Pie></PieChart></ResponsiveContainer><div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center" aria-live="polite">{hoveredTier ? <><strong className="text-lg font-extrabold tabular-nums text-[#172033]">{complete.length ? `${(counts[hoveredTier] / complete.length * 100).toFixed(2)}%` : "0.00%"}</strong><span className="text-[9px] font-semibold text-[#64748b]">{hoveredTier}</span></> : <><strong className="text-xl font-extrabold tabular-nums text-[#172033]">{complete.length}</strong><span className="text-[9px] text-[#64748b]">Penilaian</span></>}</div></div><ul className="grid gap-3">{tiers.map((tier) => <li key={tier} className="flex items-center justify-between gap-3 text-xs"><span className="flex items-center gap-2"><i className="size-2.5 rounded-full" style={{ backgroundColor: tierColors[tier] }} />{tier}</span><strong className="tabular-nums">{complete.length ? `${(counts[tier] / complete.length * 100).toFixed(2)}%` : "0%"} ({counts[tier]})</strong></li>)}</ul></CardContent></Card>
      <Card className={card}><CardHeader><CardTitle className="text-sm font-extrabold">Penilaian per Tanggal</CardTitle></CardHeader><CardContent><div className="h-[250px] min-w-0"><ResponsiveContainer width="100%" height="100%"><AreaChart data={dayData} margin={{ top: 12, right: 10, left: -18, bottom: 0 }}><defs><linearGradient id="roleplayRedFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#e60012" stopOpacity={0.18} /><stop offset="100%" stopColor="#e60012" stopOpacity={0.01} /></linearGradient></defs><CartesianGrid stroke="#e8edf4" vertical={false} /><XAxis dataKey="date" tickFormatter={(value: string) => value.slice(8) + "/" + value.slice(5, 7)} tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} /><YAxis allowDecimals={false} tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} /><Tooltip labelFormatter={(value) => `Tanggal ${value}`} /><Area type="monotone" dataKey="count" name="Penilaian" stroke="#e60012" strokeWidth={2.5} fill="url(#roleplayRedFill)" activeDot={{ r: 5 }} dot={{ r: 3, fill: "white", stroke: "#e60012", strokeWidth: 2 }} /></AreaChart></ResponsiveContainer></div><p className="mt-2 text-[10px] text-[#64748b]">Sorot atau pilih titik untuk melihat jumlah per hari.</p></CardContent></Card>
      <Card className={card}><CardHeader><CardTitle className="text-sm font-extrabold">Rata-rata Point per Dealer</CardTitle></CardHeader><CardContent><div className="max-h-[250px] space-y-4 overflow-y-auto pr-1">{dealerData.map((item) => <div key={item.name} className="grid grid-cols-[minmax(100px,1fr)_minmax(70px,2fr)_auto] items-center gap-2 text-[11px]"><span className="line-clamp-2 text-[#334155]">{item.name}</span><div className="h-2.5 overflow-hidden rounded-full bg-[#f1f4f8]"><div className="h-full rounded-full bg-gradient-to-r from-[#ff3150] to-[#ff7084]" style={{ width: `${Math.min(100, item.average * 100)}%` }} /></div><strong className="tabular-nums text-[#334155]">{(item.average * 100).toFixed(2)}%</strong></div>)}{!dealerData.length && <p className="py-10 text-center text-xs text-[#64748b]">Belum ada penilaian valid sesuai filter.</p>}</div><p className="mt-3 text-[10px] text-[#64748b]">Rata-rata dihitung dari penilaian valid yang terpilih.</p></CardContent></Card>
    </div>

      <Card className={`${card} gap-0 overflow-hidden py-0`}><CardHeader className="border-b border-[#edf1f6] p-4"><div className="flex items-start gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#fff0f2] text-[#e60012]"><CalendarDays className="size-5" /></span><div><CardTitle className="text-base font-extrabold">Performa Roleplay per Sales (Bulanan)</CardTitle><p className="mt-1 text-xs text-[#64748b]">Ringkasan per Sales berdasarkan distribusi hasil penilaian pada periode terpilih.</p></div></div><div className="mt-4 grid gap-2 sm:grid-cols-[minmax(220px,1fr)_220px_auto_auto_auto]"><span className="relative"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#94a3b8]" /><Input className={`${field} pl-9`} placeholder="Cari Honda ID atau nama Sales…" aria-label="Cari performa Sales" value={search} onChange={(event) => { setSearch(event.target.value); table.setPageIndex(0); }} /></span><NativeSelect className={field} aria-label="Status performa" value={status} onChange={(event) => { setStatus(event.target.value); table.setPageIndex(0); }}><option value="">Semua status</option><option value="REGISTERED">Terdaftar GRWM</option><option value="UNREGISTERED">Honda ID belum terdaftar</option></NativeSelect><Button className="bg-[#e60012] text-white hover:bg-[#c90010]" onClick={() => table.setPageIndex(0)}>Terapkan</Button><Button variant="outline" onClick={() => { setSearch(""); setStatus(""); table.setPageIndex(0); }}>Bersihkan</Button><Button variant="outline" onClick={() => downloadCsv(complete)}><Download className="mr-2 size-4" />Ekspor CSV</Button></div><div role="note" className="mt-3 flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-3 text-xs text-sky-950"><CircleHelp className="mt-0.5 size-4 shrink-0 text-sky-700" /><div className="min-w-0"><Badge variant="outline" className="mb-1 border-sky-200 bg-white text-sky-800">Aturan performa &amp; ranking</Badge><p className="leading-relaxed text-sky-900">Ranking mengurutkan rata-rata point tertinggi. Point mengikuti aturan GRWM: jumlah indikator bernilai 1 dibagi 19; kategori hasil memakai ambang sumber. Angka di halaman ini berasal dari fixture lokal sintetis.</p></div></div></CardHeader>
      <CardContent className="overflow-x-auto p-0"><Table className="min-w-[1250px] text-xs"><TableHeader className="bg-[#f1f4f8]"><TableRow>{table.getFlatHeaders().map((header) => <TableHead key={header.id} className="h-10 whitespace-nowrap text-[10px] font-bold text-[#475569]">{header.column.getCanSort() ? <button type="button" className="inline-flex items-center gap-1" onClick={header.column.getToggleSortingHandler()}>{flexRender(header.column.columnDef.header, header.getContext())}{header.column.getIsSorted() === "asc" ? <ArrowUp className="size-3.5" /> : header.column.getIsSorted() === "desc" ? <ArrowDown className="size-3.5" /> : <ArrowDownUp className="size-3.5 opacity-40" />}</button> : flexRender(header.column.columnDef.header, header.getContext())}</TableHead>)}</TableRow></TableHeader><TableBody>{visiblePerformance.map((row) => <TableRow key={row.original.hondaId} className="border-[#edf1f6]">{row.getVisibleCells().map((cell) => <TableCell key={cell.id} className="whitespace-nowrap py-3">{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>)}</TableRow>)}{!filteredPerformance.length && <TableRow><TableCell colSpan={columns.length} className="py-8 text-center text-[#64748b]">Tidak ada performa Sales sesuai pencarian dan filter.</TableCell></TableRow>}</TableBody></Table></CardContent>
      <div className="grid min-w-0 gap-3 border-t border-[#edf1f6] px-4 py-3 text-[11px] text-[#64748b] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"><span>{filteredPerformance.length} Sales ditemukan</span><div className="flex min-w-0 flex-wrap items-center gap-2 sm:flex-nowrap"><span className="whitespace-nowrap">Baris per halaman</span><span className="w-[84px] shrink-0"><NativeSelect className="h-9 w-full text-xs" style={{ paddingRight: 34 }} value={String(pagination.pageSize)} onChange={(event) => table.setPageSize(Number(event.target.value))}><option value="10">10</option><option value="25">25</option><option value="50">50</option></NativeSelect></span><Button size="sm" variant="outline" className="whitespace-nowrap" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>Sebelumnya</Button><span className="whitespace-nowrap tabular-nums">{pagination.pageIndex + 1}/{Math.max(table.getPageCount(), 1)}</span><Button size="sm" variant="outline" className="whitespace-nowrap" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>Berikutnya</Button></div></div>
    </Card>
    <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}><DialogContent className="max-h-[calc(100dvh-2rem)] max-w-[760px] overflow-y-auto rounded-[20px] p-5 sm:p-7"><DialogHeader><DialogTitle>Detail Penilaian Roleplay</DialogTitle><DialogDescription>{selected ? `${selected.name} · ${selected.hondaId} · ${selected.date} WITA` : "Detail indikator penilaian"}</DialogDescription></DialogHeader>{selected && <div className="grid gap-2 sm:grid-cols-2">{data.roleplay.indicators.map((indicator, index) => <article key={indicator.number} className="rounded-lg border border-[#e2e8f0] p-3"><p className="text-[10px] text-[#64748b]">{indicator.stage} · Indikator {indicator.number}</p><p className="mt-1 text-xs font-medium text-[#172033]">{indicator.description}</p><Badge variant="outline" className="mt-2">{selected.scores[index] === 1 ? "Memenuhi" : selected.scores[index] === 0 ? "Tidak memenuhi" : "Belum lengkap"}</Badge></article>)}</div>}</DialogContent></Dialog>
  </div>;
}
