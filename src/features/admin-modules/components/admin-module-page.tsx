"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable, type ColumnDef, type PaginationState, type SortingState } from "@tanstack/react-table";
import { Archive, ArrowDown, ArrowDownUp, ArrowRight, ArrowUp, Award, Bell, BookOpen, BookOpenCheck, CalendarDays, CircleCheck, CircleHelp, CircleX, ClipboardList, Download, FileBarChart2, FileQuestion, FileSearch, FileText, Gauge, GraduationCap, Info, Layers3, ListChecks, Plus, RefreshCw, Search, Settings2, ShieldCheck, Store, Trophy, UsersRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/shared/native-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { AdminModulePreviewData, QuizPreview } from "../data/preview";
import { pendingEditQuizStorageKey, pendingQuizStorageKey } from "../data/quiz-preview-storage";
import { calculateLeaderboardParticipation } from "../model";
import { RoleplayDashboard } from "./roleplay-dashboard";

type Props = { section: string; title: string; data: AdminModulePreviewData; adminName: string };
const field = "h-10 min-w-0 rounded-[10px] border-[#dbe2ec] bg-white text-xs shadow-none focus-visible:border-[#e60012] focus-visible:ring-[#e60012]/15";
const card = "rounded-[16px] border-[#e2e8f0] shadow-[0_5px_20px_rgba(15,23,42,.035)]";
const headings: Record<string, { eyebrow: string; description: string; icon: typeof Trophy }> = {
  leaderboard: { eyebrow: "SALES ACTIVITY", description: "Peringkat partisipasi pembelajaran; bukan ukuran performa penjualan.", icon: Trophy },
  kuis: { eyebrow: "LEARNING OUTCOMES", description: "Analisis hasil pengerjaan kuis dan pemahaman materi Sales.", icon: GraduationCap },
  "bank-soal": { eyebrow: "QUIZ MANAGEMENT", description: "Kelola, susun, tinjau, dan terbitkan kuis pilihan ganda untuk pembelajaran Sales.", icon: Layers3 },
  roleplay: { eyebrow: "ROLEPLAY PERFORMANCE", description: "Pantau penilaian video roleplay berdasarkan periode, dealer, dan kategori pencapaian.", icon: Award },
  laporan: { eyebrow: "REPORTS & EXPORT", description: "Rekap aktivitas GRWM untuk monitoring, evaluasi, dan tindak lanjut dealer.", icon: FileBarChart2 },
  pengaturan: { eyebrow: "ADMIN SETTINGS", description: "Informasi administrator, kebijakan pembelajaran, dan konfigurasi operasional GRWM.", icon: Settings2 },
  notifications: { eyebrow: "NOTIFICATION MONITORING", description: "Pantau riwayat pengiriman notifikasi GRWM per perangkat.", icon: Bell },
};

function PageHeading({ section, title, description }: { section: string; title: string; description: string }) {
  const Icon = headings[section]?.icon ?? BookOpenCheck;
  return <header className="mb-6 flex min-w-0 items-center gap-3.5 sm:gap-[18px]">
    <span className="grid size-[52px] shrink-0 place-items-center rounded-[15px] border border-[#fecdd3] bg-[#fff1f2] text-[#e60012]"><Icon className="size-[25px]" aria-hidden="true" /></span>
    <div className="min-w-0">{section !== "roleplay" && <small className="font-extrabold tracking-[.12em] text-[#d00010]">{headings[section]?.eyebrow}</small>}<h1 id="admin-module-title" className="mt-0.5 text-[25px] font-extrabold leading-tight tracking-[-.7px] text-[#172033] sm:text-[30px]">{title}</h1><p className="mt-1 text-xs leading-relaxed text-[#64748b]">{description}</p></div>
  </header>;
}

function Empty({ children }: { children: string }) { return <p className="rounded-xl border border-dashed border-[#dbe2ec] bg-[#f8fafc] px-4 py-8 text-center text-sm text-[#64748b]">{children}</p>; }
function PreviewMark() { return <p role="note" className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">Pratinjau lokal dengan data sintetis. Tidak ada data bisnis produksi yang dibaca atau diubah.</p>; }
function Filters({ children }: { children: React.ReactNode }) { return <Card className={`${card} mb-5`}><CardContent className="grid grid-cols-1 items-end gap-3 p-4 sm:grid-cols-2 xl:grid-cols-4">{children}</CardContent></Card>; }
function Filter({ label, children }: { label: string; children: React.ReactNode }) { return <label className="grid min-w-0 gap-1.5 text-[11px] font-bold text-[#334155]">{label}{children}</label>; }
function DetailDialog({ open, onClose, title, description, children }: { open: boolean; onClose: () => void; title: string; description: string; children: React.ReactNode }) {
  return <Dialog open={open} onOpenChange={(value) => !value && onClose()}><DialogContent className="max-h-[calc(100dvh-2rem)] max-w-[720px] overflow-y-auto rounded-[20px] p-5 sm:p-7"><DialogHeader><DialogTitle>{title}</DialogTitle><DialogDescription>{description}</DialogDescription></DialogHeader>{children}</DialogContent></Dialog>;
}

function Leaderboard({ data }: { data: AdminModulePreviewData }) {
  type RankedRow = AdminModulePreviewData["leaderboard"]["rows"][number] & { score: number | null; rank: number; change: number | null };
  const [period, setPeriod] = useState("7");
  const [dealer, setDealer] = useState("");
  const [category, setCategory] = useState("ALL");
  const [search, setSearch] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 });
  const [selected, setSelected] = useState<RankedRow | null>(null);
  const rankedRows = useMemo(() => data.leaderboard.rows
    .filter((row) => (!dealer || row.dealer === dealer) && (category === "ALL" || (category === "SALES_COUNTER") === row.position.startsWith("Sales Counter")))
    .map((row) => ({ ...row, score: calculateLeaderboardParticipation(row.components) }))
    .sort((a, b) => (b.score ?? -1) - (a.score ?? -1) || b.activeDays - a.activeDays || a.hondaId.localeCompare(b.hondaId))
    .map((row, index) => ({ ...row, rank: index + 1, change: row.previousRank === null ? null : row.previousRank - (index + 1) })),
  [category, data.leaderboard.rows, dealer]);
  const columns = useMemo<ColumnDef<RankedRow>[]>(() => [
    { accessorKey: "rank", header: "#", enableSorting: false, enableGlobalFilter: false },
    { accessorKey: "hondaId", header: "Honda ID" },
    { accessorKey: "name", header: "Nama Sales" },
    { accessorKey: "dealer", header: "Dealer" },
    { accessorKey: "position", header: "Jabatan" },
    { accessorKey: "activeDays", header: "Hari Aktif", enableGlobalFilter: false },
    { accessorKey: "score", header: "Skor Partisipasi", enableGlobalFilter: false, cell: ({ getValue }) => <span className="font-bold text-[#172033]">{getValue<number | null>()?.toFixed(1) ?? "—"}</span> },
    { accessorKey: "change", header: "Perubahan", enableGlobalFilter: false, enableSorting: false, cell: ({ getValue }) => { const change = getValue<number | null>(); return <span className={`font-semibold ${change === null || change === 0 ? "text-[#64748b]" : change > 0 ? "text-emerald-700" : "text-rose-700"}`}>{change === null ? "—" : `${change > 0 ? "↑" : change < 0 ? "↓" : "–"} ${Math.abs(change)}`}</span>; } },
    { id: "details", header: "Rincian", enableGlobalFilter: false, enableSorting: false, cell: ({ row }) => <Button size="sm" variant="outline" className="h-8 rounded-lg px-3 text-[10px]" onClick={() => setSelected(row.original)}>Komponen<ArrowRight className="ml-1 size-3.5" /></Button> },
  ], []);
  const table = useReactTable({
    data: rankedRows, columns, state: { globalFilter: search, sorting, pagination },
    onGlobalFilterChange: setSearch, onSortingChange: setSorting, onPaginationChange: setPagination,
    globalFilterFn: "includesString", getColumnCanGlobalFilter: (column) => ["hondaId", "name", "dealer", "position"].includes(column.id),
    getCoreRowModel: getCoreRowModel(), getFilteredRowModel: getFilteredRowModel(), getSortedRowModel: getSortedRowModel(), getPaginationRowModel: getPaginationRowModel(),
  });
  const matchingRows = table.getFilteredRowModel().rows.map((row) => row.original);
  const tableRows = table.getRowModel().rows;
  const pageCount = Math.max(table.getPageCount(), 1);
  const currentPage = pagination.pageIndex + 1;
  const firstRow = matchingRows.length ? pagination.pageIndex * pagination.pageSize + 1 : 0;
  const lastRow = Math.min(pagination.pageIndex * pagination.pageSize + tableRows.length, matchingRows.length);
  const scoreWeights = [...new Map(data.leaderboard.rows.flatMap((row) => row.components).map((component) => [component.name, component.weight])).entries()];
  return <>
    <Card className={`${card} mb-4 gap-0 py-0`}><CardContent className="grid grid-cols-1 items-end gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
      <Filter label="Periode"><NativeSelect className={field} value={period} onChange={(event) => setPeriod(event.target.value)}><option value="7">7 Hari Terakhir</option><option value="30">30 Hari Terakhir</option></NativeSelect></Filter>
      <Filter label="Dealer"><NativeSelect className={field} value={dealer} onChange={(event) => { setDealer(event.target.value); table.setPageIndex(0); }}><option value="">Semua Dealer</option>{[...new Set(data.leaderboard.rows.map((row) => row.dealer))].map((item) => <option key={item}>{item}</option>)}</NativeSelect></Filter>
      <Filter label="Kategori"><NativeSelect className={field} value={category} onChange={(event) => { setCategory(event.target.value); table.setPageIndex(0); }}><option value="ALL">Semua Jabatan</option><option value="SALES_COUNTER">Sales Counter S0/S1/S2</option><option value="OTHER">Jabatan Lain</option></NativeSelect></Filter>
    </CardContent></Card>
    {period === "30" ? <Empty>Data periode 30 hari tidak tersedia pada fixture preview.</Empty> : <>
      <section aria-label="Tiga peringkat teratas" className="mb-4">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2"><div><h2 className="text-sm font-extrabold text-[#172033]">Podium Partisipasi</h2><p className="mt-1 text-[11px] text-[#64748b]">Tiga skor tertinggi dari filter dan pencarian.</p></div><span className="text-[11px] text-[#64748b]">{matchingRows.length} Sales</span></div>
        {matchingRows.length ? <div className="grid gap-5 pt-4 sm:grid-cols-3">{matchingRows.slice(0, 3).map((row) => {
          const tone = row.rank === 1 ? "border-amber-300 bg-[#fff4bf] text-[#a66a00]" : row.rank === 2 ? "border-[#d9e1eb] bg-[#f1f5f9] text-[#64748b]" : "border-orange-200 bg-[#fff0e5] text-[#b45309]";
          return <Card key={row.hondaId} className={`${card} relative min-h-[220px] gap-0 overflow-visible border-b-[3px] border-b-[#fecdd3] py-0`}><span className={`absolute left-1/2 top-0 z-10 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border text-lg font-extrabold shadow-sm ${tone}`}>{row.rank}</span><CardContent className={`flex min-h-[220px] flex-col items-center justify-center gap-2 rounded-[16px] px-5 pb-5 pt-8 text-center ${row.rank === 1 ? "bg-[#fff9dc]" : row.rank === 2 ? "bg-[#f7f9fc]" : "bg-[#fff5ed]"}`}>
            <h3 className="max-w-full truncate text-sm font-extrabold text-[#172033]">{row.name}</h3><p className="max-w-full truncate text-[11px] text-[#64748b]">{row.hondaId} · {row.activeDays} hari aktif</p><strong className="mt-1 text-2xl font-extrabold leading-none text-[#e60012]">{row.score?.toFixed(1) ?? "—"} poin</strong>
          </CardContent></Card>;
        })}</div> : <Empty>Tidak ada Sales sesuai filter.</Empty>}
      </section>
      <Card className={`${card} mb-4 gap-0 overflow-hidden py-0`}><CardContent className="p-4">
        <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-sm font-extrabold text-[#172033]">Komponen dan Bobot Skor</h2><p className="mt-1 text-[10px] text-[#64748b]">Periode: {data.leaderboard.start}–{data.leaderboard.end} WITA</p></div></div>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">{scoreWeights.map(([name, weight]) => <li key={name} className="flex items-center justify-between gap-3 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-[11px]"><span className="font-semibold text-[#334155]">{name}</span><Badge variant="outline" className="shrink-0 rounded-full border-[#fecdd3] bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#c40010]">Bobot {weight}</Badge></li>)}</ul>
        <p className="mt-3 text-[10px] leading-relaxed text-[#64748b]">Setiap komponen dinormalisasi sesuai kesempatan yang tersedia. Checklist dihitung jika diwajibkan oleh jabatan; nilai kuis tidak menjadi poin.</p>
      </CardContent></Card>
      <Card className={`${card} gap-0 overflow-hidden py-0`}><CardHeader className="flex flex-wrap flex-row items-center justify-between gap-3 border-b border-[#edf1f6] p-4"><div><CardTitle className="text-sm font-extrabold text-[#172033]">Peringkat Seluruh Sales</CardTitle><p className="mt-1 text-[10px] text-[#64748b]">{matchingRows.length} Sales ditemukan</p></div><span className="relative w-full sm:w-[260px]"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#94a3b8]" aria-hidden="true" /><Input className={`${field} pl-9`} placeholder="Cari Honda ID, nama, atau dealer" aria-label="Cari di tabel Leaderboard" value={search} onChange={(event) => table.setGlobalFilter(event.target.value)} /></span></CardHeader><CardContent className="overflow-x-auto p-4 pt-0"><Table className="min-w-[900px] text-xs"><TableHeader className="bg-[#f8fafc]"><TableRow>{table.getFlatHeaders().map((header) => <TableHead key={header.id} className="h-10 text-[10px] font-bold text-[#475569]">{header.column.getCanSort() ? <button type="button" className="inline-flex items-center gap-1.5" onClick={header.column.getToggleSortingHandler()}>{flexRender(header.column.columnDef.header, header.getContext())}{header.column.getIsSorted() === "asc" ? <ArrowUp className="size-3.5" /> : header.column.getIsSorted() === "desc" ? <ArrowDown className="size-3.5" /> : <ArrowDownUp className="size-3.5 opacity-40" />}</button> : flexRender(header.column.columnDef.header, header.getContext())}</TableHead>)}</TableRow></TableHeader><TableBody>{tableRows.map((tableRow) => <TableRow key={tableRow.original.hondaId} className="border-[#edf1f6]">{tableRow.getVisibleCells().map((cell) => <TableCell key={cell.id} className="py-3">{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>)}</TableRow>)}{!matchingRows.length && <TableRow><TableCell colSpan={columns.length}><Empty>Tidak ada Sales sesuai pencarian dan filter.</Empty></TableCell></TableRow>}</TableBody></Table></CardContent><div className="flex flex-col gap-3 border-t border-[#edf1f6] px-4 py-3 text-[11px] text-[#64748b] sm:flex-row sm:items-center sm:justify-between"><p>Menampilkan <strong className="text-[#334155]">{firstRow}–{lastRow}</strong> dari <strong className="text-[#334155]">{matchingRows.length}</strong> Sales</p><div className="flex items-center gap-2"><span>Baris per halaman</span><span className="w-[76px]"><NativeSelect value={String(pagination.pageSize)} onChange={(event) => table.setPageSize(Number(event.target.value))} className="h-8 text-[10px]"><option value="10">10</option><option value="25">25</option><option value="50">50</option></NativeSelect></span><Button type="button" size="sm" variant="outline" className="h-8 rounded-lg px-2.5 text-[10px]" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>Sebelumnya</Button><span className="min-w-[48px] text-center font-semibold text-[#334155]">{currentPage}/{pageCount}</span><Button type="button" size="sm" variant="outline" className="h-8 rounded-lg px-2.5 text-[10px]" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>Berikutnya</Button></div></div></Card>
    </>}
    <DetailDialog open={Boolean(selected)} onClose={() => setSelected(null)} title="Komponen Skor" description={selected ? `${selected.name} · ${selected.hondaId} · ${selected.dealer}` : "Rincian skor"}>{selected && <div className="space-y-2">{selected.components.map((item) => <div key={item.name} className="flex justify-between gap-3 rounded-lg border border-[#e2e8f0] p-3 text-sm"><span>{item.name} · bobot {item.weight}</span><strong>{item.completed}/{item.expected}</strong></div>)}</div>}</DetailDialog>
  </>;
}

function QuizEvaluation({ data }: { data: AdminModulePreviewData }) {
  type Attempt = AdminModulePreviewData["quizzes"]["attempts"][number];
  const [quiz, setQuiz] = useState(""); const [dealer, setDealer] = useState(""); const [source, setSource] = useState("ALL"); const [applied, setApplied] = useState({ quiz: "", dealer: "", source: "ALL" }); const [discussionOpen, setDiscussionOpen] = useState(false);
  const [search, setSearch] = useState(""); const [sorting, setSorting] = useState<SortingState>([]); const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 });
  const rows = data.quizzes.attempts.filter((row) => (!applied.quiz || row.quizId === applied.quiz) && (!applied.dealer || row.dealer === applied.dealer) && (applied.source === "ALL" || row.source === applied.source));
  const average = rows.length ? (rows.reduce((sum, row) => sum + row.score, 0) / rows.length).toFixed(1) : "—";
  const quizAverages = [...new Set(rows.map((row) => row.quizId))].map((id) => {
    const attempts = rows.filter((row) => row.quizId === id); const measurable = attempts.filter((row) => row.passing !== null);
    return { id, title: attempts[0].quizTitle, count: attempts.length, latestAttempt: attempts.map((row) => row.submittedAt).sort().at(-1) ?? "", average: attempts.reduce((sum, row) => sum + row.score, 0) / attempts.length, passingRate: measurable.length ? measurable.filter((row) => row.score >= (row.passing ?? Infinity)).length / measurable.length * 100 : null };
  }).sort((a, b) => b.latestAttempt.localeCompare(a.latestAttempt));
  const bands = [[0, 20], [20, 40], [40, 60], [60, 80], [80, 100]].map(([low, high], index) => ({ label: index === 0 ? "0–20" : `>${low}–${high}`, count: rows.filter((row) => (index === 0 ? row.score >= low : row.score > low) && row.score <= high).length }));
  const columns = useMemo<ColumnDef<Attempt>[]>(() => [
    { accessorKey: "hondaId", header: "Honda ID" }, { accessorKey: "name", header: "Nama Sales" }, { accessorKey: "dealer", header: "Dealer" }, { accessorKey: "quizTitle", header: "Judul Kuis" },
    { accessorKey: "source", header: "Sumber", cell: ({ getValue }) => getValue<string>() === "ADMIN" ? "Kuis Admin" : "Kuis CDB Lama" },
    { accessorKey: "score", header: "Nilai", cell: ({ row }) => <span className="font-bold tabular-nums">{row.original.score}</span> },
    { id: "result", header: "Kelulusan", enableSorting: false, cell: ({ row }) => row.original.passing === null ? <Badge variant="outline" className="text-slate-600">Belum ditetapkan</Badge> : row.original.score >= row.original.passing ? <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-700">Lulus</Badge> : <Badge variant="outline" className="border-rose-200 bg-rose-50 text-rose-700">Belum lulus</Badge> },
    { accessorKey: "submittedAt", header: "Waktu Selesai (WITA)" },
  ], []);
  const table = useReactTable({ data: rows, columns, state: { globalFilter: search, sorting, pagination }, onGlobalFilterChange: setSearch, onSortingChange: setSorting, onPaginationChange: setPagination, globalFilterFn: "includesString", getColumnCanGlobalFilter: (column) => ["hondaId", "name", "dealer", "quizTitle"].includes(column.id), getCoreRowModel: getCoreRowModel(), getFilteredRowModel: getFilteredRowModel(), getSortedRowModel: getSortedRowModel(), getPaginationRowModel: getPaginationRowModel() });
  const visibleRows = table.getRowModel().rows; const matchingRows = table.getFilteredRowModel().rows.length; const pageCount = Math.max(table.getPageCount(), 1);
  const metrics = [["Total pengerjaan", rows.length, "Semua percobaan pada filter"], ["Sales unik", new Set(rows.map((row) => row.hondaId)).size, "Peserta yang mengerjakan"], ["Rata-rata nilai", average, "Skala nilai 0–100"], ["Lulus terukur", rows.filter((row) => row.passing !== null && row.score >= row.passing).length, "Passing grade tersedia"], ["Belum lulus", rows.filter((row) => row.passing !== null && row.score < row.passing).length, "Perlu tindak lanjut"], ["Tanpa passing grade", rows.filter((row) => row.passing === null).length, "Kelulusan tidak dinilai"]];
  return <>
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-[#64748b]">Ringkasan mengikuti filter setelah tombol Terapkan dipilih.</p><Button variant="outline" className="h-9 rounded-lg text-xs" onClick={() => setDiscussionOpen(true)}><Settings2 className="mr-2 size-4" />Pengaturan Pembahasan Soal</Button></div>
    <Filters><Filter label="Kuis"><NativeSelect className={field} value={quiz} onChange={(event) => setQuiz(event.target.value)}><option value="">Semua Kuis</option>{[...new Set(data.quizzes.attempts.map((row) => row.quizId))].map((id) => <option key={id} value={id}>{data.quizzes.attempts.find((row) => row.quizId === id)?.quizTitle}</option>)}</NativeSelect></Filter><Filter label="Dealer"><NativeSelect className={field} value={dealer} onChange={(event) => setDealer(event.target.value)}><option value="">Semua Dealer</option>{[...new Set(data.quizzes.attempts.map((row) => row.dealer))].map((item) => <option key={item}>{item}</option>)}</NativeSelect></Filter><Filter label="Sumber"><NativeSelect className={field} value={source} onChange={(event) => setSource(event.target.value)}><option value="ALL">Semua Sumber</option><option value="ADMIN">Kuis Admin</option><option value="LEGACY">Kuis CDB Lama</option></NativeSelect></Filter><div className="flex gap-2"><Button className="h-10 rounded-lg px-4 text-xs" onClick={() => { setApplied({ quiz, dealer, source }); table.setPageIndex(0); }}>Terapkan</Button><Button className="h-10 rounded-lg px-4 text-xs" variant="outline" onClick={() => { setQuiz(""); setDealer(""); setSource("ALL"); setApplied({ quiz: "", dealer: "", source: "ALL" }); table.setPageIndex(0); }}>Reset</Button></div></Filters>
    <div className="mb-5 grid grid-cols-2 gap-3 min-[769px]:grid-cols-3 min-[1101px]:grid-cols-6">{metrics.map(([label, value, detail], index) => { const Icon = [ClipboardList, UsersRound, Gauge, CircleCheck, CircleX, CircleHelp][index]; return <Card key={String(label)} className="flex-row min-h-[118px] min-w-0 items-center gap-3 rounded-[15px] border-[#e2e8f0] border-b-[3px] border-b-[#fecdd3] p-3.5 shadow-[0_5px_20px_rgba(15,23,42,.035)] sm:gap-3.5 sm:p-4"><span className={`grid size-11 shrink-0 place-items-center rounded-xl ${index < 3 ? "bg-[#fff0f2] text-[#e60012]" : index === 3 ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}><Icon className="size-[21px]" aria-hidden="true" /></span><div className="min-w-0 flex-1 text-right"><p className="break-words text-xl font-extrabold leading-tight tracking-[-.03em] text-[#172033] sm:text-2xl">{value}</p><p className="mt-1 text-[11px] font-bold leading-snug text-[#334155]">{label}</p><p className="mt-2 border-t border-[#edf1f6] pt-1.5 text-[9px] font-medium leading-snug text-[#64748b] sm:text-[10px]">{detail}</p></div></Card>; })}</div>
    <div className="mb-5 grid items-start gap-4 xl:grid-cols-[0.9fr_1.1fr]"><Card className={card}><CardHeader className="pb-2"><CardTitle className="text-sm">Distribusi Nilai</CardTitle><p className="text-[11px] text-[#64748b]">Jumlah pengerjaan pada setiap rentang nilai.</p></CardHeader><CardContent className="space-y-3">{bands.map((band) => <div key={band.label} className="grid grid-cols-[54px_1fr_24px] items-center gap-3 text-[11px]"><span className="text-[#64748b]">{band.label}</span><div className="h-2.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#e60012] transition-[width]" style={{ width: `${rows.length ? band.count / rows.length * 100 : 0}%` }} /></div><strong className="text-right tabular-nums text-[#334155]">{band.count}</strong></div>)}</CardContent></Card><Card className={card}><CardHeader className="pb-2"><CardTitle className="text-sm">Ringkasan per Kuis</CardTitle><p className="text-[11px] text-[#64748b]">Diurutkan dari pengerjaan terbaru.</p></CardHeader><CardContent className="grid gap-2">{quizAverages.length ? quizAverages.map((item) => <article key={item.id} className="rounded-xl border border-[#e2e8f0] bg-[#fbfcfe] p-3"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="truncate text-xs font-bold text-[#172033]">{item.title}</h3><p className="mt-1 text-[10px] text-[#64748b]">{item.count} pengerjaan · Terakhir: {item.latestAttempt}</p></div><div className="shrink-0 text-right"><strong className="text-sm tabular-nums text-[#172033]">{item.average.toFixed(1)}</strong><p className="text-[9px] text-[#94a3b8]">rata-rata</p></div></div><div className="mt-3 flex items-center justify-between border-t border-[#edf1f6] pt-2 text-[10px]"><span className="text-[#64748b]">Tingkat kelulusan</span><span className="font-semibold text-[#334155]">{item.passingRate === null ? "Tidak tersedia" : `${item.passingRate.toFixed(1)}%`}</span></div></article>) : <Empty>Tidak ada pengerjaan pada filter ini.</Empty>}</CardContent></Card></div>
    <Card className={`${card} mb-5`}><CardHeader className="pb-2"><CardTitle className="text-sm">Soal dengan Jawaban Salah</CardTitle><p className="text-[11px] text-[#64748b]">Ringkasan contoh dari snapshot jawaban yang tersedia.</p></CardHeader><CardContent className="grid gap-2 sm:grid-cols-2">{data.quizzes.wrongQuestions.length ? data.quizzes.wrongQuestions.slice(0, 5).map((item, index) => <div key={item.prompt} className="flex items-center justify-between gap-3 rounded-xl border border-[#e2e8f0] px-3 py-2.5"><div className="flex min-w-0 items-center gap-2.5"><span className="grid size-7 shrink-0 place-items-center rounded-lg bg-rose-50 text-xs font-bold text-[#e60012]">{index + 1}</span><p className="text-xs font-medium text-[#334155]">{item.prompt}</p></div><span className="shrink-0 rounded-full bg-rose-50 px-2.5 py-1 text-[10px] font-semibold text-rose-700">{item.wrong}/{item.respondents} salah</span></div>) : <Empty>Data snapshot jawaban belum tersedia.</Empty>}</CardContent></Card>
    <Card className={`${card} gap-0 overflow-hidden py-0`}><CardHeader className="flex flex-wrap flex-row items-center justify-between gap-3 border-b border-[#edf1f6] p-4"><div><CardTitle className="text-sm">Riwayat Hasil Pengerjaan</CardTitle><p className="mt-1 text-[10px] text-[#64748b]">{matchingRows} hasil ditemukan · nilai lulus hanya dinilai jika passing grade ditetapkan.</p></div><span className="relative w-full sm:w-[280px]"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#94a3b8]" aria-hidden="true"/><Input className={`${field} pl-9`} placeholder="Cari ID, nama, dealer, atau kuis" aria-label="Cari riwayat kuis" value={search} onChange={(event) => { table.setGlobalFilter(event.target.value); table.setPageIndex(0); }}/></span></CardHeader><CardContent className="overflow-x-auto p-4 pt-0"><Table className="min-w-[900px] text-xs"><TableHeader className="bg-[#f8fafc]"><TableRow>{table.getFlatHeaders().map((header) => <TableHead key={header.id} className="h-10 text-[10px] font-bold text-[#475569]">{header.column.getCanSort() ? <button type="button" className="inline-flex items-center gap-1.5" onClick={header.column.getToggleSortingHandler()}>{flexRender(header.column.columnDef.header, header.getContext())}{header.column.getIsSorted() === "asc" ? <ArrowUp className="size-3"/> : header.column.getIsSorted() === "desc" ? <ArrowDown className="size-3"/> : <ArrowDownUp className="size-3 opacity-40"/>}</button> : flexRender(header.column.columnDef.header, header.getContext())}</TableHead>)}</TableRow></TableHeader><TableBody>{visibleRows.map((row) => <TableRow key={`${row.original.hondaId}-${row.original.quizId}-${row.original.submittedAt}`} className="border-[#edf1f6]">{row.getVisibleCells().map((cell) => <TableCell key={cell.id} className="py-3">{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>)}</TableRow>)}{!visibleRows.length && <TableRow><TableCell colSpan={columns.length}><Empty>Tidak ada hasil sesuai filter.</Empty></TableCell></TableRow>}</TableBody></Table></CardContent><div className="flex flex-col gap-3 border-t border-[#edf1f6] px-4 py-3 text-[11px] text-[#64748b] sm:flex-row sm:items-center sm:justify-between"><p>Menampilkan <strong className="text-[#334155]">{matchingRows ? pagination.pageIndex * pagination.pageSize + 1 : 0}–{Math.min((pagination.pageIndex + 1) * pagination.pageSize, matchingRows)}</strong> dari <strong className="text-[#334155]">{matchingRows}</strong> hasil</p><div className="flex items-center gap-2"><span>Baris per halaman</span><span className="w-[76px]"><NativeSelect value={String(pagination.pageSize)} onChange={(event) => table.setPageSize(Number(event.target.value))} className="h-8 text-[10px]"><option value="10">10</option><option value="25">25</option><option value="50">50</option></NativeSelect></span><Button type="button" size="sm" variant="outline" className="h-8 rounded-lg px-2.5 text-[10px]" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>Sebelumnya</Button><span className="min-w-[48px] text-center font-semibold text-[#334155]">{pagination.pageIndex + 1}/{pageCount}</span><Button type="button" size="sm" variant="outline" className="h-8 rounded-lg px-2.5 text-[10px]" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>Berikutnya</Button></div></div></Card>
    <DetailDialog open={discussionOpen} onClose={() => setDiscussionOpen(false)} title="Pengaturan Pembahasan Soal" description="Kebijakan pembahasan pada sistem sumber. Nilai di bawah ini hanya menerangkan bahwa konfigurasi live belum dihubungkan."><Empty>Data Quiz Discussion Policies belum tersedia di Next.js.</Empty></DetailDialog>
  </>;
}

function BankSoal({ data }: { data: AdminModulePreviewData }) {
  const router = useRouter();
  const [rows, setRows] = useState<QuizPreview[]>([...data.bank.quizzes]);
  const [status, setStatus] = useState("ALL");
  const [search, setSearch] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 });
  const [selected, setSelected] = useState<QuizPreview | null>(null);
  const [message, setMessage] = useState("");
  useEffect(() => {
    const raw = sessionStorage.getItem(pendingQuizStorageKey);
    if (!raw) return;
    sessionStorage.removeItem(pendingQuizStorageKey);
    try {
      const quiz = JSON.parse(raw) as QuizPreview;
      const valid = quiz && typeof quiz.id === "string" && typeof quiz.title === "string" && typeof quiz.description === "string" && ["DRAFT", "PUBLISHED", "CLOSED"].includes(quiz.status) && Array.isArray(quiz.questions) && quiz.questions.every((question) => typeof question.prompt === "string" && Array.isArray(question.choices) && question.choices.length === 4 && typeof question.answer === "number");
      if (!valid) return;
      setRows((current) => current.some((row) => row.id === quiz.id) ? current.map((row) => row.id === quiz.id ? quiz : row) : [quiz, ...current]);
      setSelected(quiz); setStatus("ALL"); setSearch(""); setMessage("Draft pratinjau tersimpan di sesi browser ini saja.");
    } catch {
      setMessage("Draft pratinjau tidak dapat dibaca. Silakan buat ulang draft.");
    }
  }, []);
  const filtered = useMemo(() => rows.filter((row) => status === "ALL" || row.status === status), [rows, status]);
  const statuses = ["ALL", "DRAFT", "PUBLISHED", "CLOSED"];
  const changeStatus = useCallback((quiz: QuizPreview, next: QuizPreview["status"]) => {
    if (!window.confirm(`${next === "PUBLISHED" ? "Terbitkan" : "Tutup"} kuis contoh ini pada pratinjau lokal?`)) return;
    const updated = { ...quiz, status: next }; setRows((current) => current.map((row) => row.id === quiz.id ? updated : row)); if (selected?.id === quiz.id) setSelected(updated); setMessage("Status contoh diperbarui di state lokal saja; tidak ada perubahan pada sistem.");
  }, [selected]);
  const columns = useMemo<ColumnDef<QuizPreview>[]>(() => [
    { accessorKey: "title", header: "Judul Kuis", cell: ({ row }) => <div className="min-w-[180px]"><p className="font-semibold text-[#172033]">{row.original.title}</p><p className="mt-1 line-clamp-1 text-[10px] text-[#64748b]">{row.original.description}</p></div> },
    { accessorFn: (row) => row.questions.length, id: "questions", header: "Jumlah Soal", cell: ({ getValue }) => <span className="tabular-nums">{getValue<number>()}</span> },
    { accessorKey: "target", header: "Target" }, { accessorKey: "duration", header: "Durasi", cell: ({ getValue }) => `${getValue<number>()} menit` },
    { accessorKey: "passing", header: "Nilai Lulus", cell: ({ getValue }) => <span className="tabular-nums">{getValue<number>()}</span> },
    { accessorKey: "startsAt", header: "Mulai (WITA)" }, { accessorKey: "endsAt", header: "Berakhir (WITA)" },
    { accessorKey: "status", header: "Status", cell: ({ getValue }) => { const value = getValue<QuizPreview["status"]>(); const style = value === "PUBLISHED" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : value === "DRAFT" ? "border-amber-200 bg-amber-50 text-amber-800" : "border-slate-200 bg-slate-50 text-slate-600"; return <Badge variant="outline" className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${style}`}>{value === "PUBLISHED" ? "Terbit" : value === "DRAFT" ? "Draft" : "Ditutup"}</Badge>; } },
    { id: "actions", header: "Tindakan", enableSorting: false, enableGlobalFilter: false, cell: ({ row }) => <div className="flex flex-wrap gap-1.5"><Button size="sm" variant="outline" className="h-8 rounded-lg px-2.5 text-[10px]" onClick={() => setSelected(row.original)}>Pratinjau</Button>{row.original.status === "DRAFT" && <><Button size="sm" variant="outline" className="h-8 rounded-lg px-2.5 text-[10px]" onClick={() => { if (row.original.id.startsWith("DEMO-LOCAL-")) sessionStorage.setItem(pendingEditQuizStorageKey, JSON.stringify(row.original)); router.push(`/admin/bank-soal/${encodeURIComponent(row.original.id)}/edit`); }}>Edit</Button><Button size="sm" className="h-8 rounded-lg px-2.5 text-[10px]" onClick={() => changeStatus(row.original, "PUBLISHED")}>Terbitkan</Button></>}{row.original.status === "PUBLISHED" && <Button size="sm" variant="outline" className="h-8 rounded-lg px-2.5 text-[10px]" onClick={() => changeStatus(row.original, "CLOSED")}>Tutup</Button>}</div> },
  ], [changeStatus, router]);
  const table = useReactTable({ data: filtered, columns, state: { globalFilter: search, sorting, pagination }, onGlobalFilterChange: setSearch, onSortingChange: setSorting, onPaginationChange: setPagination, globalFilterFn: "includesString", getColumnCanGlobalFilter: (column) => column.id === "title", getCoreRowModel: getCoreRowModel(), getFilteredRowModel: getFilteredRowModel(), getSortedRowModel: getSortedRowModel(), getPaginationRowModel: getPaginationRowModel() });
  const tableRows = table.getRowModel().rows; const matchingRows = table.getFilteredRowModel().rows.length; const pageCount = Math.max(table.getPageCount(), 1);
  const quizMetrics = [
    { label: "Total Kuis", value: rows.length, Icon: Layers3 },
    { label: "Draft", value: rows.filter((row) => row.status === "DRAFT").length, Icon: FileText },
    { label: "Terbit", value: rows.filter((row) => row.status === "PUBLISHED").length, Icon: CircleCheck },
    { label: "Ditutup", value: rows.filter((row) => row.status === "CLOSED").length, Icon: Archive },
  ];
  return <>
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-[#64748b]">Susun kuis, atur status publikasi, lalu tinjau soal sebelum digunakan.</p><Button className="h-10 rounded-lg px-4 text-xs" onClick={() => router.push("/admin/bank-soal/create")}><Plus className="mr-2 size-4" />Buat Kuis Baru</Button></div>
    <Card className={`${card} mb-4`}><CardHeader className="pb-3"><CardTitle className="text-sm">Daftar Kuis</CardTitle><p className="text-[11px] text-[#64748b]">Pilih status untuk menyaring kuis.</p></CardHeader><CardContent className="flex flex-row flex-wrap gap-2 pt-0">{statuses.map((value) => { const Icon = value === "ALL" ? Layers3 : value === "DRAFT" ? FileText : value === "PUBLISHED" ? CircleCheck : Archive; const label = value === "ALL" ? "Semua" : value === "PUBLISHED" ? "Terbit" : value === "CLOSED" ? "Ditutup" : "Draft"; return <Button key={value} size="sm" className="h-10 rounded-lg px-4 text-xs" variant={status === value ? "default" : "outline"} onClick={() => { setStatus(value); table.setPageIndex(0); }}><Icon className="mr-2 size-4" aria-hidden="true" />{label}</Button>; })}</CardContent></Card>
    <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">{quizMetrics.map(({ label, value, Icon }) => <Card key={label} className="flex-row min-h-[96px] items-center gap-3 rounded-[15px] border-[#e2e8f0] border-b-[3px] border-b-[#fecdd3] p-3.5 shadow-[0_5px_20px_rgba(15,23,42,.035)]"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#fff0f2] text-[#e60012]"><Icon className="size-5" aria-hidden="true" /></span><div className="min-w-0"><p className="text-[11px] font-bold text-[#64748b]">{label}</p><p className="mt-1 text-xl font-extrabold text-[#172033]">{value}</p></div></Card>)}</div>
    <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(300px,.9fr)]">
      <Card className={`${card} min-w-0 gap-0 overflow-hidden py-0`}><CardHeader className="flex flex-wrap flex-row items-center justify-between gap-3 border-b border-[#edf1f6] p-4"><div className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#fff0f2] text-[#e60012]"><ClipboardList className="size-5" aria-hidden="true" /></span><div><CardTitle className="text-sm font-extrabold text-[#172033]">Manajemen Kuis</CardTitle><p className="mt-1 text-[10px] text-[#64748b]">{matchingRows} kuis · perubahan hanya tersimpan di pratinjau lokal.</p></div></div><span className="relative w-full sm:w-[250px]"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#94a3b8]" aria-hidden="true"/><Input className={`${field} pl-9`} value={search} aria-label="Cari bank soal" placeholder="Cari judul kuis" onChange={(event) => { table.setGlobalFilter(event.target.value); table.setPageIndex(0); }}/></span></CardHeader><CardContent className="overflow-x-auto p-4 pt-0"><Table className="min-w-[1120px] text-xs"><TableHeader className="bg-[#f8fafc]"><TableRow>{table.getFlatHeaders().map((header) => <TableHead key={header.id} className="h-10 whitespace-nowrap text-[10px] font-bold text-[#475569]">{header.column.getCanSort() ? <button type="button" className="inline-flex items-center gap-1.5" onClick={header.column.getToggleSortingHandler()}>{flexRender(header.column.columnDef.header, header.getContext())}{header.column.getIsSorted() === "asc" ? <ArrowUp className="size-3"/> : header.column.getIsSorted() === "desc" ? <ArrowDown className="size-3"/> : <ArrowDownUp className="size-3 opacity-40"/>}</button> : flexRender(header.column.columnDef.header, header.getContext())}</TableHead>)}</TableRow></TableHeader><TableBody>{tableRows.map((row) => <TableRow key={row.original.id} className="border-[#edf1f6]">{row.getVisibleCells().map((cell) => <TableCell key={cell.id} className="py-3">{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>)}</TableRow>)}{!tableRows.length && <TableRow><TableCell colSpan={columns.length}><Empty>Belum ada kuis yang cocok dengan pencarian dan status ini.</Empty></TableCell></TableRow>}</TableBody></Table></CardContent><div className="flex flex-col gap-3 border-t border-[#edf1f6] px-4 py-3 text-[11px] text-[#64748b] sm:flex-row sm:items-center sm:justify-between"><p role="status">{message || `${matchingRows} kuis dalam fixture pratinjau.`}</p><div className="flex items-center gap-2"><span>Baris per halaman</span><span className="w-[76px]"><NativeSelect value={String(pagination.pageSize)} onChange={(event) => table.setPageSize(Number(event.target.value))} className="h-8 text-[10px]"><option value="10">10</option><option value="25">25</option><option value="50">50</option></NativeSelect></span><Button type="button" size="sm" variant="outline" className="h-8 rounded-lg px-2.5 text-[10px]" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>Sebelumnya</Button><span className="min-w-[48px] text-center font-semibold text-[#334155]">{pagination.pageIndex + 1}/{pageCount}</span><Button type="button" size="sm" variant="outline" className="h-8 rounded-lg px-2.5 text-[10px]" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>Berikutnya</Button></div></div></Card>
      <Card className={`${card} min-w-0 xl:sticky xl:top-4`}><CardHeader className="flex flex-row items-center gap-3 pb-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#fff0f2] text-[#e60012]"><FileText className="size-5" aria-hidden="true" /></span><div><CardTitle className="text-sm font-extrabold text-[#172033]">Pratinjau Soal</CardTitle><p className="mt-1 text-[10px] text-[#64748b]">Tinjau soal dan pilihan jawaban.</p></div></CardHeader><CardContent className="max-h-[min(72vh,720px)] overflow-y-auto pt-0">{selected ? <><div className="mb-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3"><div className="flex items-start justify-between gap-2"><strong className="text-xs text-[#172033]">{selected.title}</strong><Badge variant="outline" className="shrink-0 text-[9px]">{selected.status === "PUBLISHED" ? "Terbit" : selected.status === "DRAFT" ? "Draft" : "Ditutup"}</Badge></div><p className="mt-1 text-[10px] text-[#64748b]">{selected.questions.length} soal · {selected.duration} menit · Nilai lulus {selected.passing}</p></div>{selected.questions.length ? <div className="space-y-2.5">{selected.questions.map((item, index) => <article key={`${selected.id}-${index}`} className="rounded-xl border border-[#e2e8f0] p-3"><h3 className="text-xs font-bold leading-relaxed text-[#172033]">{index + 1}. {item.prompt}</h3><ul className="mt-2 grid gap-1.5">{item.choices.map((choice, answer) => <li key={`${index}-${answer}`} className={`rounded-lg border px-2.5 py-2 text-[10px] ${answer === item.answer ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-[#e2e8f0] bg-white text-[#475569]"}`}><span className="mr-2 font-bold">{String.fromCharCode(65 + answer)}.</span>{choice}{answer === item.answer && <span className="ml-1 font-semibold">· Kunci</span>}</li>)}</ul></article>)}</div> : <Empty>Belum ada soal dalam kuis ini.</Empty>}<div className="mt-3 rounded-lg bg-[#f8fafc] p-3 text-[10px]"><p className="font-semibold text-[#334155]">Pembahasan</p><p className="mt-1 text-[#64748b]">{selected.discussionPolicy === "DISABLED" ? "Tidak ditampilkan" : selected.discussionPolicy === "AFTER_SUBMIT" ? "Tampil setelah kuis selesai" : selected.discussionPolicy === "AFTER_CLOSE" ? "Tampil setelah periode ditutup" : `Terjadwal ${selected.discussionOpenAt || "belum ditentukan"}`}</p></div></> : <div className="flex min-h-[280px] flex-col items-center justify-center px-5 text-center"><span className="mb-4 grid size-14 place-items-center rounded-2xl bg-[#f8fafc] text-[#94a3b8]"><FileText className="size-7" aria-hidden="true" /></span><h3 className="text-sm font-bold text-[#172033]">Belum ada kuis dipilih</h3><p className="mt-2 max-w-[260px] text-xs leading-relaxed text-[#64748b]">Pilih tombol Pratinjau pada daftar untuk melihat soal pilihan ganda.</p></div>}</CardContent></Card>
    </div>
  </>;
}

function Roleplay({ data }: { data: AdminModulePreviewData }) {
  return <RoleplayDashboard data={data} />;
}

function Reports({ data }: { data: AdminModulePreviewData }) {
  const [type, setType] = useState<string>("checklist");
  const [dealer, setDealer] = useState("");
  const [format, setFormat] = useState<"pdf" | "xlsx">("pdf");
  const [message, setMessage] = useState("");
  const rows = data.reports.sales.filter((row) => !dealer || row.dealer === dealer);
  const counters = rows.filter((row) => row.position.startsWith("Sales Counter"));
  const reportRows = [
    ...(type === "checklist" || type === "all" ? [
      { activity: "Checklist Pagi", target: counters.length, complete: counters.filter((row) => row.pagi).length },
      { activity: "Checklist Sore", target: counters.length, complete: counters.filter((row) => row.sore).length },
    ] : []),
    ...(type === "kamus" || type === "all" ? [{ activity: "Akses Kamus", target: rows.length, complete: rows.filter((row) => row.kamus).length }] : []),
    ...(type === "quiz" || type === "all" ? [{ activity: "Kuis terpilih", target: rows.length, complete: rows.filter((row) => row.quizDone).length }] : []),
  ].map((row) => ({ ...row, pending: Math.max(0, row.target - row.complete) }));
  function printReport() {
    const printWindow = window.open("", "_blank");
    if (!printWindow) { setMessage("Browser memblokir jendela cetak. Izinkan pop-up lalu coba lagi."); return; }
    const safe = (value: string) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);
    const tableRows = reportRows.map((row) => `<tr><td>${safe(row.activity)}</td><td>${row.target}</td><td>${row.complete}</td><td>${row.pending}</td><td>${row.target ? Math.round(row.complete / row.target * 100) : 0}%</td></tr>`).join("");
    printWindow.document.write(`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Laporan GRWM</title><style>
      @page{size:A4;margin:16mm}*{box-sizing:border-box}body{margin:0;color:#172033;font:14px Arial,sans-serif}.paper{border:1px solid #dbe2ec;border-radius:12px;overflow:hidden}.brand{display:flex;align-items:center;gap:18px;padding:22px;border-bottom:1px solid #dbe2ec}.logo{color:#e60012;font-size:32px;font-weight:900;font-style:italic;letter-spacing:-2px}.brand h1{margin:0 0 6px;font-size:20px}.muted{margin:0;color:#64748b;line-height:1.5}.meta{padding:18px 22px;color:#64748b}table{width:100%;border-collapse:collapse}th,td{padding:14px 16px;border-bottom:1px solid #dbe2ec;text-align:left}th{background:#f8fafc;color:#475569;font-size:12px}tr:last-child td{border-bottom:0}.foot{padding:16px 22px;border-top:1px solid #dbe2ec;color:#64748b;font-size:12px}
      </style></head><body><article class="paper"><header class="brand"><div class="logo">GRWM</div><div><h1>Laporan Monitoring GRWM</h1><p class="muted">Astra Motor Kaltim 1 · Rekap aktivitas pembelajaran dan evaluasi Sales</p></div></header><p class="meta">Tanggal: 18 November 2026 (WITA) · ${safe(dealer || "Semua Dealer")}</p><table><thead><tr><th>Aktivitas</th><th>Target</th><th>Selesai</th><th>Belum</th><th>%</th></tr></thead><tbody>${tableRows}</tbody></table><footer class="foot">Pratinjau dari fixture sintetis; bukan data Google Sheets atau laporan produksi.</footer></article><script>window.onload=()=>setTimeout(()=>window.print(),200)</script></body></html>`);
    printWindow.document.close();
    setMessage("Lembar laporan siap dicetak atau disimpan sebagai PDF.");
  }
  async function exportReport() {
    if (format === "pdf") { printReport(); return; }
    try {
      const ExcelJS = await import("exceljs");
      const workbook = new ExcelJS.Workbook();
      const sheet = workbook.addWorksheet("Laporan GRWM");
      sheet.addRows([
        ["Laporan Monitoring GRWM"], ["Astra Motor Kaltim 1"], ["Tanggal", "18 November 2026 (WITA)"], ["Dealer", dealer || "Semua Dealer"], [],
        ["Aktivitas", "Target", "Selesai", "Belum", "%"],
        ...reportRows.map((row) => [row.activity, row.target, row.complete, row.pending, `${row.target ? Math.round(row.complete / row.target * 100) : 0}%`]),
      ]);
      sheet.columns = [{ width: 30 }, { width: 12 }, { width: 12 }, { width: 12 }, { width: 10 }];
      const buffer = await workbook.xlsx.writeBuffer();
      const url = URL.createObjectURL(new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "GRWM-Laporan-Preview-2026-11-18.xlsx";
      link.click();
      URL.revokeObjectURL(url);
      setMessage("File XLSX berisi ringkasan fixture sintetis, bukan laporan produksi.");
    } catch {
      setMessage("File XLSX gagal dibuat. Coba lagi.");
    }
  }
  function updateType(value: string) { setType(value); setMessage(""); }
  function updateDealer(value: string) { setDealer(value); setMessage(""); }
  const options: { id: (typeof data.reports.types)[number]; label: string; Icon: typeof ClipboardList }[] = [
    { id: "checklist", label: "Checklist", Icon: ClipboardList },
    { id: "kamus", label: "Akses Kamus", Icon: BookOpen },
    { id: "quiz", label: "Kuis", Icon: FileQuestion },
    { id: "all", label: "Gabungan", Icon: Layers3 },
  ];
  return <>
    <div className="grid items-start gap-4 xl:grid-cols-[minmax(320px,.82fr)_minmax(0,1.18fr)]">
      <Card className={`${card} gap-0 py-0`}>
        <CardHeader className="border-b border-[#edf1f5] px-5 py-4"><CardTitle className="flex items-center gap-3 text-base"><span className="grid size-10 place-items-center rounded-xl bg-[#fff1f2] text-[#e60012]"><FileBarChart2 className="size-5" /></span>Buat Laporan</CardTitle><p className="text-xs leading-relaxed text-[#64748b]">Pilih cakupan dan aktivitas yang ingin dirangkum.</p></CardHeader>
        <CardContent className="space-y-4 p-5">
          <Filter label="Cakupan Dealer"><span className="relative"><Store className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#94a3b8]" /><NativeSelect className={`${field} pl-9`} value={dealer} onChange={(event) => updateDealer(event.target.value)}><option value="">Semua Dealer</option>{data.reports.dealers.map((item) => <option key={item}>{item}</option>)}</NativeSelect></span></Filter>
          <fieldset><legend className="mb-2 flex items-center gap-2 text-xs font-bold text-[#334155]"><ListChecks className="size-4 text-[#64748b]" />Jenis Laporan</legend><div className="grid grid-cols-2 gap-2">{options.filter((item) => data.reports.types.includes(item.id)).map(({ id, label, Icon }) => <label key={id} className={`flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${type === id ? "border-rose-200 bg-rose-50 text-[#b80010]" : "border-[#e2e8f0] bg-white text-[#334155] hover:bg-slate-50"}`}><input className="sr-only" type="radio" name="report-type" checked={type === id} onChange={() => updateType(id)} /><Icon className="size-4 shrink-0" aria-hidden="true" />{label}</label>)}</div></fieldset>
          <Filter label="Tanggal Pemantauan (WITA)"><span className="relative"><CalendarDays className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#94a3b8]" /><Input className={`${field} pl-9`} type="date" value="2026-11-18" disabled readOnly /></span></Filter>
          <fieldset><legend className="mb-2 text-xs font-bold text-[#334155]">Format Ekspor</legend><div className="grid grid-cols-2 gap-2 text-xs">{([ ["pdf", "PDF", FileText], ["xlsx", "Excel (.xlsx)", FileBarChart2] ] as const).map(([id, label, Icon]) => <label key={id} className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border px-3 font-semibold transition-colors ${format === id ? "border-rose-200 bg-rose-50/60 text-[#b80010]" : "border-[#e2e8f0] text-[#334155] hover:bg-slate-50"}`}><input className="sr-only" type="radio" name="report-format" checked={format === id} onChange={() => setFormat(id)} /><Icon className="size-4" />{label}</label>)}</div></fieldset>
          <p className="flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3 py-3 text-[11px] leading-relaxed text-sky-900"><Info className="mt-0.5 size-4 shrink-0" />Pratinjau dan ekspor menggunakan data sintetis lokal. PDF dibuat melalui dialog cetak browser; Excel diunduh sebagai XLSX.</p>
          <div className="flex justify-end"><Button onClick={() => void exportReport()}><Download className="mr-2 size-4" />Buat Laporan {format.toUpperCase()}</Button></div><p role="status" aria-live="polite" className="min-h-4 text-[11px] text-[#64748b]">{message}</p>
        </CardContent>
      </Card>
      <Card className={`${card} gap-0 py-0`}>
        <CardHeader className="border-b border-[#edf1f5] px-5 py-4"><CardTitle className="flex items-center gap-3 text-base"><span className="grid size-10 place-items-center rounded-xl bg-[#fff1f2] text-[#e60012]"><FileSearch className="size-5" /></span>Pratinjau Laporan</CardTitle><p className="text-xs text-[#64748b]">Ringkasan aktivitas berdasarkan data yang tersedia saat ini.</p></CardHeader>
        <CardContent className="p-5"><div id="grwm-report-paper" className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white">
          <div className="flex flex-wrap items-start gap-4 border-b border-[#e2e8f0] bg-[#fbfcfe] p-4"><strong className="text-2xl font-black italic tracking-[-.08em] text-[#e60012]">GRWM</strong><div className="min-w-0"><h2 className="text-sm font-bold text-[#172033]">Laporan Monitoring GRWM</h2><p className="mt-0.5 text-[11px] text-[#64748b]">Astra Motor Kaltim 1 · Rekap aktivitas pembelajaran dan evaluasi Sales</p></div></div>
          <p className="px-4 py-3 text-[11px] text-[#64748b]">Tanggal: 18 Nov 2026 (WITA) <span aria-hidden="true">·</span> {dealer || "Semua Dealer"}</p>
          <div className="overflow-x-auto px-4 pb-4"><Table className="min-w-[500px]"><TableHeader><TableRow>{["Aktivitas", "Target", "Selesai", "Belum", "%"].map((item) => <TableHead key={item}>{item}</TableHead>)}</TableRow></TableHeader><TableBody>{reportRows.map((row) => <TableRow key={row.activity}><TableCell className="font-medium">{row.activity}</TableCell><TableCell>{row.target}</TableCell><TableCell>{row.complete}</TableCell><TableCell>{row.pending}</TableCell><TableCell>{row.target ? Math.round(row.complete / row.target * 100) : 0}%</TableCell></TableRow>)}</TableBody></Table></div>
          <p className="border-t border-[#edf1f5] px-4 py-3 text-[10px] text-[#64748b]">Pratinjau dari fixture sintetis; bukan data Google Sheets atau laporan produksi.</p>
        </div></CardContent>
      </Card>
    </div>
    <Card className={`${card} mt-4 gap-0 py-0`}><CardHeader className="px-5 py-4"><CardTitle className="flex items-center gap-2 text-sm"><FileText className="size-4 text-[#64748b]" />Riwayat Laporan</CardTitle><p className="text-xs text-[#64748b]">Riwayat akan muncul setelah penyimpanan laporan tersedia.</p></CardHeader><CardContent className="px-5 pb-5"><Empty>Belum ada laporan tersimpan. Pratinjau tidak dicatat sebagai riwayat.</Empty></CardContent></Card>
  </>;
}

function Settings({ data, adminName }: { data: AdminModulePreviewData; adminName: string }) {
  const [notificationPreferences, setNotificationPreferences] = useState({ checklistReminder: true, newQuizNotice: true });
  const groups = [
    { id: "account", title: "Akun", icon: UsersRound, items: data.settings.account },
    { id: "policies", title: "Aturan", icon: BookOpen, items: data.settings.policies },
    { id: "integrations", title: "Integrasi", icon: Store, items: data.settings.integrations },
    { id: "notifications", title: "Notifikasi", icon: Bell, items: data.settings.notifications },
    { id: "security", title: "Keamanan", icon: ShieldCheck, items: [
      { label: "Autentikasi Administrator", detail: "Akun Admin diverifikasi melalui mekanisme login aplikasi.", value: "Login" },
      { label: "Pemisahan Akun", detail: "Identitas administrator dikelola terpisah dari akun Sales.", value: "Admin Users" },
      { label: "Otorisasi Data", detail: "Hak akses data diperiksa pada setiap endpoint backend.", value: "Perlu Integrasi" },
      { label: "Pengelolaan Kata Sandi", detail: "Perubahan kredensial dilakukan melalui mekanisme yang berwenang.", value: "Backend" },
    ] },
    { id: "system", title: "Sistem", icon: Settings2, items: [
      { label: "Nama Aplikasi", detail: "Get Ready With Me - Sales Learning Portal.", value: "GRWM" },
      { label: "Platform", detail: "Portal admin Next.js; data bisnis tetap pada spreadsheet sumber.", value: "Next.js" },
      { label: "Zona Waktu Operasional", detail: "Acuan waktu aktivitas dan laporan harian.", value: "UTC+8" },
      { label: "Format Laporan", detail: "Ekspor yang didukung pada halaman laporan.", value: "PDF, XLSX" },
      { label: "Firebase Cloud Messaging", detail: "Konfigurasi layanan push yang digunakan sistem sumber.", value: "Tidak diubah" },
    ] },
  ];
  return <div className="space-y-4">
    <Tabs defaultValue="account" className={`${card} gap-0 overflow-hidden rounded-[16px] border bg-white`}>
      <TabsList variant="line" className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-none border-b border-[#e2e8f0] bg-white px-3 pt-2 sm:px-5">
        {groups.map(({ id, title, icon: Icon }) => <TabsTrigger key={id} value={id} className="min-h-11 flex-none rounded-t-lg px-3 text-xs text-[#64748b] data-active:text-[#b80010] after:bg-[#e60012] sm:px-4"><Icon className="size-4" aria-hidden="true" />{title}</TabsTrigger>)}
      </TabsList>
      {groups.map(({ id, title, icon: Icon, items }) => <TabsContent key={id} value={id} className="p-4 sm:p-6">
        {id === "account" && <div className="mb-5 flex items-center gap-3 rounded-xl bg-[#f8fafc] p-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#fff1f2] font-extrabold text-[#e60012]">AD</span>
          <div className="min-w-0 flex-1"><p className="text-[10px] font-bold uppercase tracking-wide text-[#64748b]">Administrator</p><p className="truncate text-sm font-bold text-[#172033]">{adminName}</p></div>
          <Badge variant="outline">Admin</Badge>
        </div>}
        <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#172033]"><Icon className="size-4 text-[#e60012]" aria-hidden="true" />{title}</div>
        <div className="divide-y divide-[#edf1f5]">
          {items.map((item) => {
            const preference = id === "notifications" && item.label === "Pengingat Daily Checklist"
              ? "checklistReminder"
              : id === "notifications" && item.label === "Informasi Kuis Baru"
                ? "newQuizNotice"
                : null;
            return <div key={item.label} className="flex items-center justify-between gap-4 py-3.5 first:pt-2">
              <div className="min-w-0"><p className="text-xs font-semibold text-[#172033]">{item.label}</p><p className="mt-1 text-[11px] leading-relaxed text-[#64748b]">{item.detail}</p></div>
              {preference ? <label className="flex shrink-0 items-center gap-2 text-xs font-medium text-[#475569]">
                <span>{notificationPreferences[preference] ? "Aktif" : "Nonaktif"}</span>
                <Checkbox aria-label={`${item.label} ${notificationPreferences[preference] ? "aktif" : "nonaktif"}`} checked={notificationPreferences[preference]} onCheckedChange={(checked) => setNotificationPreferences((current) => ({ ...current, [preference]: checked === true }))} />
              </label> : <Badge variant="outline" className="mt-0.5 shrink-0">{item.value}</Badge>}
            </div>;
          })}
        </div>
        {id === "notifications" && <p role="note" className="mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-[11px] leading-relaxed text-sky-900">Pilihan ini hanya berlaku selama halaman terbuka. Pengaturan belum disimpan dan tidak mengirim push notification.</p>}
        {id === "account" && <section className="mt-5 rounded-xl border border-[#e2e8f0] bg-white p-4 sm:p-5" aria-labelledby="account-details-title">
          <h3 id="account-details-title" className="text-sm font-bold text-[#172033]">Detail yang ditampilkan untuk akun</h3>
          <p className="mt-1 text-xs leading-relaxed text-[#64748b]">Bagian ini disiapkan untuk menjelaskan identitas dan akses setiap pengguna secara lengkap. Saat ini data akun live dan pengelolaannya belum terhubung.</p>
          <dl className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {[
              ["Identitas", "Nama dan ID login yang terhubung ke profil pengguna."],
              ["Peran dan akses", "Admin mengelola area administrator; Sales hanya mengakses fitur Sales."],
              ["Penempatan Sales", "Dealer dan jabatan ditampilkan untuk akun Sales jika datanya tersedia."],
              ["Status akun", "Status aktif atau nonaktif menentukan apakah pengguna boleh masuk."],
              ["Kata sandi", "Kata sandi tidak ditampilkan. Reset dilakukan melalui alur pemulihan yang berwenang."],
              ["Sesi dan aktivitas", "Waktu akses dan perubahan akun ditampilkan jika pencatatan server sudah terhubung."],
            ].map(([label, detail]) => <div key={label} className="border-t border-[#edf1f5] py-3 first:border-0 sm:[&:nth-child(2)]:border-0"><dt className="text-xs font-semibold text-[#172033]">{label}</dt><dd className="mt-1 text-[11px] leading-relaxed text-[#64748b]">{detail}</dd></div>)}
          </dl>
        </section>}
      </TabsContent>)}
    </Tabs>
    <p role="note" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">Pengaturan ini hanya informasi pratinjau. Perubahan akun, notifikasi, Firebase, dan integrasi belum tersedia serta tidak disimpan.</p>
  </div>;
}

function Notifications({ data }: { data: AdminModulePreviewData }) {
  const [reloadStatus, setReloadStatus] = useState("Monitoring live belum terhubung.");
  const [announcementPreview, setAnnouncementPreview] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [target, setTarget] = useState("");
  const [scheduled, setScheduled] = useState("");
  const [page, setPage] = useState("dashboard");
  const rows = data.notificationMonitor.rows;
  const sales = data.reports.sales;
  const dealers = [...new Set(sales.map((person) => person.dealer))];
  const positions = [...new Set(sales.map((person) => person.position))];

  function previewAnnouncement(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAnnouncementPreview(`Pratinjau lokal · ${title} · target ${target} · tujuan /${page} · ${scheduled || "segera (WITA)"}. Isi: ${body}`);
  }

  return (
    <Dialog>
      <div className="grid gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="flex items-center gap-2 text-xs text-muted-foreground">
            <Info className="size-4 shrink-0" aria-hidden="true" />
            {reloadStatus}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" className="min-h-10 bg-card" onClick={() => setReloadStatus("Data live belum bisa dimuat. Riwayat contoh tetap ditampilkan.")}>
              <RefreshCw className="size-4" aria-hidden="true" />
              Muat ulang notifikasi
            </Button>
            <DialogTrigger render={<Button type="button" />} className="min-h-10">
              <Plus className="size-4" aria-hidden="true" />
              Siapkan pengumuman
            </DialogTrigger>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-xl border bg-card px-4 py-3">
            <dt className="text-xs font-medium text-muted-foreground">Inbox contoh</dt>
            <dd className="mt-1 text-2xl font-bold tabular-nums">{rows.length}</dd>
          </div>
          {["Perangkat", "Status pengiriman", "Notifikasi dibuka"].map((label) => (
            <div key={label} className="rounded-xl border bg-card px-4 py-3">
              <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">Belum tersedia</dd>
            </div>
          ))}
        </dl>

        <Card size="sm" className={card}>
          <CardHeader>
            <h2 className="font-semibold">Pengiriman Terbaru</h2>
            <p className="text-xs text-muted-foreground">Riwayat contoh untuk pratinjau monitoring.</p>
          </CardHeader>
          <CardContent>
            {rows.length ? (
              <Table className="min-w-[640px]">
                <TableHeader className="bg-muted/60">
                  <TableRow>
                    {["Waktu WITA", "Honda ID", "Dealer", "Jenis", "Status", "Percobaan"].map((label) => (
                      <TableHead key={label} scope="col" className="text-xs font-semibold">{label}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((row) => (
                    <TableRow key={row.hondaId + row.at}>
                      <TableCell className="tabular-nums">{row.at}</TableCell>
                      <TableCell>{row.hondaId}</TableCell>
                      <TableCell>{row.dealer}</TableCell>
                      <TableCell>{row.kind}</TableCell>
                      <TableCell><Badge variant="secondary">{row.status}</Badge></TableCell>
                      <TableCell className="tabular-nums">{row.attempts}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : <Empty>Belum ada riwayat pengiriman.</Empty>}
          </CardContent>
        </Card>

        <Card size="sm" className={card}>
          <CardHeader><h2 className="font-semibold">Analisis Pengiriman</h2></CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-3">
            {[
              ["Tren pengiriman harian (WITA)", "Riwayat contoh belum cukup untuk membentuk tren."],
              ["Pengiriman per kategori", "Menunggu data pengiriman live."],
              ["Pengiriman per dealer", "Menunggu data pengiriman live."],
            ].map(([heading, description]) => (
              <div key={heading} className="rounded-lg bg-muted/60 px-3 py-3">
                <h3 className="text-xs font-semibold">{heading}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <DialogContent className="max-h-[calc(100dvh-2rem)] gap-4 overflow-y-auto sm:max-w-xl">
        <DialogHeader className="pr-8">
          <DialogTitle>Siapkan pengumuman admin</DialogTitle>
          <DialogDescription>Gunakan data contoh untuk melihat pratinjau pengumuman.</DialogDescription>
        </DialogHeader>
        <form className="grid min-w-0 gap-3 sm:grid-cols-2" onSubmit={previewAnnouncement}>
          <Filter label="Judul"><Input className={field} value={title} required maxLength={160} onChange={(event) => setTitle(event.target.value)} /></Filter>
          <Filter label="Target">
            <NativeSelect className={field} style={{ paddingInlineEnd: 36 }} value={target} required onChange={(event) => setTarget(event.target.value)}>
              <option value="">Pilih target</option>
              <option>Semua Sales Counter S0/S1/S2</option>
              <optgroup label="Dealer">
                {dealers.map((dealer) => <option key={dealer}>{dealer}</option>)}
              </optgroup>
              <optgroup label="Jabatan">
                {positions.map((position) => <option key={position}>{position}</option>)}
              </optgroup>
              <optgroup label="Honda ID">
                {sales.map((person) => <option key={person.hondaId}>{person.name} · {person.hondaId}</option>)}
              </optgroup>
            </NativeSelect>
          </Filter>
          <label className="grid gap-1.5 text-[11px] font-bold text-[#334155] sm:col-span-2">
            Isi
            <textarea className={`${field} min-h-24 border p-3`} value={body} required maxLength={1500} onChange={(event) => setBody(event.target.value)} />
          </label>
          <Filter label="Waktu WITA (kosong = segera)"><Input className={field} type="datetime-local" value={scheduled} onChange={(event) => setScheduled(event.target.value)} /></Filter>
          <Filter label="Tujuan">
            <NativeSelect className={field} value={page} onChange={(event) => setPage(event.target.value)}>
              <option value="dashboard">Dashboard</option>
              <option value="checklist">Daily Checklist</option>
              <option value="quiz">Kuis CDB</option>
            </NativeSelect>
          </Filter>
          <div className="flex flex-wrap gap-2 sm:col-span-2">
            <Button type="submit">Lihat pratinjau</Button>
            <Button type="button" variant="outline" disabled>Antrekan pengumuman</Button>
          </div>
          <p role="status" className="break-words text-xs leading-relaxed text-muted-foreground sm:col-span-2">{announcementPreview}</p>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function AdminModulePage({ section, title, data, adminName }: Props) {
  const intro = headings[section];
  if (!intro) return <Empty>Modul Admin tidak ditemukan.</Empty>;
  return <section className="min-w-0" aria-labelledby="admin-module-title"><PageHeading section={section} title={section === "roleplay" ? "Monitoring Result Roleplay" : section === "laporan" ? "Laporan & Ekspor" : title} description={intro.description} />{section !== "laporan" && section !== "notifications" && <PreviewMark />}{section === "leaderboard" ? <Leaderboard data={data} /> : section === "kuis" ? <QuizEvaluation data={data} /> : section === "bank-soal" ? <BankSoal data={data} /> : section === "roleplay" ? <Roleplay data={data} /> : section === "laporan" ? <Reports data={data} /> : section === "pengaturan" ? <Settings data={data} adminName={adminName} /> : <Notifications data={data} />}</section>;
}
