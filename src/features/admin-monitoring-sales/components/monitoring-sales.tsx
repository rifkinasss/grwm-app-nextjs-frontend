"use client";

import { useMemo, useRef, useState } from "react";
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable, type ColumnDef, type PaginationState, type SortingState } from "@tanstack/react-table";
import { ArrowDown, ArrowDownUp, ArrowRight, ArrowUp, BookOpen, CheckCircle2, ChevronLeft, ChevronRight, CircleAlert, Clock3, Download, RotateCw, Search, Store, Users, UserRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/shared/native-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { dateOffset, filterMonitoringRows, getMonitoringMetrics, serializeMonitoringCsv, type MonitoringSalesData, type MonitoringSalesRow } from "../model";

const inputClass = "h-[42px] min-w-0 rounded-[10px] border border-[#dbe2ec] bg-white text-xs shadow-none focus-visible:border-[#e60012] focus-visible:ring-[#e60012]/15 disabled:bg-slate-50";

function StatusBadge({ children }: { children: string }) {
  const done = children === "Selesai" || children === "Sudah" || children === "Aktif";
  const neutral = ["Tidak Wajib", "Belum Waktunya", "Data belum tersedia"].includes(children);
  return <Badge variant="outline" className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${done ? "border-emerald-200 bg-emerald-50 text-emerald-700" : neutral ? "border-slate-200 bg-slate-50 text-slate-600" : "border-rose-200 bg-rose-50 text-rose-700"}`}>{children}</Badge>;
}

function rowKamusStatus(row: MonitoringSalesRow) {
  return row.kamusAvailable ? row.kamusAt ? "Sudah" : "Belum" : "Data belum tersedia";
}

export function MonitoringSalesPage({ data, demoMode }: { data: MonitoringSalesData | null; demoMode: boolean }) {
  const [date, setDate] = useState(data?.date ?? "");
  const [period, setPeriod] = useState("1");
  const [dealer, setDealer] = useState("");
  const [position, setPosition] = useState("");
  const [search, setSearch] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 });
  const [selected, setSelected] = useState<MonitoringSalesRow | null>(null);
  const [message, setMessage] = useState("");
  const followupListRef = useRef<HTMLDivElement>(null);
  const hasDateData = Boolean(data && data.date === date);
  const tableData = useMemo(() => hasDateData ? filterMonitoringRows(data!.rows, { dealer, position, search: "" }) : [], [data, dealer, hasDateData, position]);
  const columns = useMemo<ColumnDef<MonitoringSalesRow>[]>(() => [
    { accessorKey: "hondaId", header: "Honda ID", cell: ({ getValue }) => <span className="font-medium text-[#334155]">{getValue<string>()}</span> },
    { accessorKey: "name", header: "Nama Sales", cell: ({ getValue }) => <span className="font-semibold text-[#172033]">{getValue<string>()}</span> },
    { accessorKey: "dealer", header: "Dealer" },
    { accessorKey: "role", header: "Jabatan" },
    { accessorFn: (row) => row.checklistStatus.pagi, id: "pagi", header: "Checklist Pagi", enableGlobalFilter: false, cell: ({ getValue }) => <StatusBadge>{getValue<string>()}</StatusBadge> },
    { accessorFn: (row) => row.checklistStatus.sore, id: "sore", header: "Checklist Sore", enableGlobalFilter: false, cell: ({ getValue }) => <StatusBadge>{getValue<string>()}</StatusBadge> },
    { accessorFn: rowKamusStatus, id: "kamus", header: "Kamus CDB", enableGlobalFilter: false, cell: ({ getValue }) => <StatusBadge>{getValue<string>()}</StatusBadge> },
    { accessorFn: (row) => row.lastActivity || "—", id: "activity", header: "Aktivitas Terakhir", enableGlobalFilter: false, cell: ({ getValue }) => <span className="text-[#64748b]">{getValue<string>()}</span> },
    { accessorFn: (row) => row.dailyActive === null ? "Data belum tersedia" : row.dailyActive ? "Aktif" : "Belum Aktif", id: "daily", header: "Status Harian", enableGlobalFilter: false, cell: ({ getValue }) => <StatusBadge>{getValue<string>()}</StatusBadge> },
    { id: "actions", header: "Tindakan", enableSorting: false, enableColumnFilter: false, cell: ({ row }) => <Button type="button" variant="outline" size="sm" className="h-8 rounded-lg border-[#dbe2ec] px-3 text-xs" onClick={() => setSelected(row.original)}>Detail</Button> },
  ], [setSelected]);
  const table = useReactTable({
    data: tableData, columns, state: { globalFilter: search, sorting, pagination },
    onGlobalFilterChange: setSearch, onSortingChange: setSorting, onPaginationChange: setPagination,
    globalFilterFn: "includesString", getColumnCanGlobalFilter: (column) => ["hondaId", "name", "dealer", "role"].includes(column.id),
    getCoreRowModel: getCoreRowModel(), getFilteredRowModel: getFilteredRowModel(), getSortedRowModel: getSortedRowModel(), getPaginationRowModel: getPaginationRowModel(),
  });
  const rows = table.getFilteredRowModel().rows.map((row) => row.original);
  const pageRows = table.getRowModel().rows;
  const pageCount = Math.max(table.getPageCount(), 1);
  const currentPage = table.getState().pagination.pageIndex + 1;
  const firstRow = rows.length ? table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1 : 0;
  const lastRow = Math.min(table.getState().pagination.pageIndex * table.getState().pagination.pageSize + pageRows.length, rows.length);
  const metrics = useMemo(() => getMonitoringMetrics(rows, Boolean(data?.activityAvailable)), [data?.activityAvailable, rows]);
  const dealers = [...new Set(data?.rows.map((row) => row.dealer) ?? [])].sort();
  const roles = [...new Set(data?.rows.map((row) => row.role) ?? [])].sort();
  const historyStart = date ? dateOffset(date, Number(period)) : "";
  const followupRows = rows.filter((row) => row.followupReasons.length > 0);

  function scrollFollowups(direction: -1 | 1) {
    const list = followupListRef.current;
    if (!list) return;
    const cardWidth = list.firstElementChild?.getBoundingClientRect().width ?? list.clientWidth;
    list.scrollBy({ left: direction * (cardWidth + 12), behavior: "smooth" });
  }

  function exportCsv() {
    if (!hasDateData) return;
    const blob = new Blob([serializeMonitoringCsv(rows)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `GRWM-Monitoring-${date}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return <section className="min-w-0 space-y-[18px]" aria-labelledby="monitoring-title">
    <header className="flex flex-wrap items-center gap-3 sm:gap-[14px]">
      <span className="grid size-[50px] shrink-0 place-items-center rounded-[15px] bg-[#fff0f2] text-[#e60012]"><BookOpen className="size-6" aria-hidden="true" /></span>
      <div className="min-w-0">
        <small className="font-extrabold tracking-[.08em] text-[#d00010]">SALES PERFORMANCE</small>
        <h1 id="monitoring-title" className="mt-0.5 text-[28px] font-extrabold leading-tight tracking-[-.7px] text-[#172033] max-[480px]:text-[23px]">Monitoring Sales</h1>
        <p className="mt-1 text-xs leading-relaxed text-[#64748b]">Pantau aktivitas, kewajiban checklist, dan pembelajaran Sales secara individual.</p>
      </div>
    </header>

    {demoMode && <p role="note" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">Pratinjau lokal dengan data contoh sintetis. Nilai ini bukan data Sales atau Google Sheets.</p>}

    <Card className="rounded-[17px] border-[#e2e8f0] p-4 shadow-[0_5px_20px_rgba(15,23,42,.035)] sm:p-6">
      <CardHeader className="flex flex-wrap flex-row items-center justify-between gap-3 border-b border-[#edf1f6] p-0 pb-4">
        <CardTitle className="text-base font-extrabold text-[#172033]">Filter Monitoring</CardTitle>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" className="h-[41px] rounded-[10px] border-[#dbe2ec] px-3.5 text-xs font-bold" onClick={() => setMessage(data ? "Fixture bersifat statis dan tidak memuat ulang data Google Sheets." : "Integrasi data belum tersedia; tidak ada permintaan yang dikirim.")}><RotateCw className="size-4" />Perbarui Data</Button>
          <Button type="button" className="h-[41px] rounded-[10px] px-3.5 text-xs font-bold" disabled={!hasDateData} onClick={exportCsv}><Download className="size-4" />Ekspor CSV</Button>
        </div>
      </CardHeader>
      <CardContent className="p-0 pt-5">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-5">
          <label className="grid min-w-0 gap-1.5 text-[11px] font-bold text-[#334155]">Tanggal pemantauan
            <Input type="date" value={date} disabled={!data} onChange={(event) => { setDate(event.target.value); setMessage(""); }} className={inputClass} />
          </label>
          <label className="grid min-w-0 gap-1.5 text-[11px] font-bold text-[#334155]">Riwayat detail
            <NativeSelect value={period} onChange={(event) => setPeriod(event.target.value)} className={inputClass}>
              <option value="1">Hari Pemantauan</option><option value="7">7 Hari Terakhir</option><option value="30">30 Hari Terakhir</option>
            </NativeSelect>
          </label>
          <label className="grid min-w-0 gap-1.5 text-[11px] font-bold text-[#334155]">Dealer
            <NativeSelect value={dealer} disabled={!data} onChange={(event) => setDealer(event.target.value)} className={inputClass}>
              <option value="">Semua Dealer</option>{dealers.map((item) => <option key={item} value={item}>{item}</option>)}
            </NativeSelect>
          </label>
          <label className="grid min-w-0 gap-1.5 text-[11px] font-bold text-[#334155]">Jabatan
            <NativeSelect value={position} disabled={!data} onChange={(event) => setPosition(event.target.value)} className={inputClass}>
              <option value="">Semua Jabatan</option><option value="counter">Sales Counter S0/S1/S2</option><option value="other">Selain Sales Counter</option>
              {roles.map((item) => <option key={item} value={item}>{item}</option>)}
            </NativeSelect>
          </label>
        </div>
        <p className="mt-4 min-h-5 text-[11px] text-[#64748b]" role="status">{message || (hasDateData ? `Status harian: ${date} WITA · Riwayat detail: ${historyStart}–${date}` : data ? `Data contoh hanya tersedia untuk ${data.date}; ringkasan disembunyikan untuk tanggal pilihan.` : "Data Monitoring Sales belum terhubung ke Google Sheets server.")}</p>
      </CardContent>
    </Card>

    {hasDateData && <section aria-label="Ringkasan Monitoring Sales" className="grid grid-cols-2 gap-3 min-[769px]:grid-cols-3 min-[1101px]:grid-cols-5">
      {metrics.map((metric, index) => {
        const Icon = [Users, Store, CheckCircle2, UserRound, CircleAlert][index];
        return <Card key={metric.label} className="flex-row min-h-[118px] min-w-0 items-center gap-3 rounded-[15px] border-[#e2e8f0] border-b-[3px] border-b-[#fecdd3] p-3.5 shadow-[0_5px_20px_rgba(15,23,42,.035)] sm:gap-3.5 sm:p-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff0f2] text-[#e60012]"><Icon className="size-[21px]" aria-hidden="true" /></span>
          <div className="min-w-0 flex-1 text-right">
            <p className="break-words text-xl font-extrabold leading-tight tracking-[-.03em] text-[#172033] sm:text-2xl">{metric.value}</p>
            <p className="mt-1 text-[11px] font-bold leading-snug text-[#334155]">{metric.label}</p>
            <p className="mt-2 border-t border-[#edf1f6] pt-1.5 text-[9px] font-medium leading-snug text-[#64748b] sm:text-[10px]">{metric.detail}</p>
          </div>
        </Card>;
      })}
    </section>}

    <Card className="min-w-0 rounded-[16px] border-[#e2e8f0] p-0 shadow-[0_5px_20px_rgba(15,23,42,.035)]">
      <CardHeader className="flex flex-wrap flex-row items-center justify-between gap-3 p-4 sm:p-[22px]">
        <CardTitle className="text-base font-extrabold text-[#172033]">Daftar Monitoring Sales</CardTitle>
        <div className="flex w-full min-w-0 items-center gap-3 sm:w-auto">
          <span className="shrink-0 text-[11px] text-[#64748b]" aria-live="polite">{hasDateData ? `${rows.length} Sales` : "—"}</span>
          <span className="relative min-w-0 flex-1 sm:w-[260px] sm:flex-none">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <Input type="search" autoComplete="off" aria-label="Cari Sales di tabel" placeholder="Cari Honda ID atau nama Sales" value={search} disabled={!data} onChange={(event) => table.setGlobalFilter(event.target.value)} className={`${inputClass} pl-9`} />
          </span>
        </div>
      </CardHeader>
      <CardContent className="min-w-0 px-4 pb-4 pt-0 sm:px-[22px] sm:pb-[22px]">
        {hasDateData ? <div className="overflow-x-auto rounded-xl border border-[#edf1f6]">
          <Table className="min-w-[1480px] border-collapse text-xs">
            <TableHeader className="bg-[#f8fafc]"><TableRow className="hover:bg-transparent">
              {table.getFlatHeaders().map((header) => <TableHead key={header.id} className="h-auto border-b border-[#e2e8f0] px-3 py-3 text-[10px] font-bold text-[#475569]">
                {header.isPlaceholder ? null : header.column.getCanSort() ? <button type="button" className="inline-flex items-center gap-1.5 text-left" onClick={header.column.getToggleSortingHandler()}>{flexRender(header.column.columnDef.header, header.getContext())}{header.column.getIsSorted() === "asc" ? <ArrowUp className="size-3.5" /> : header.column.getIsSorted() === "desc" ? <ArrowDown className="size-3.5" /> : <ArrowDownUp className="size-3.5 opacity-40" />}</button> : flexRender(header.column.columnDef.header, header.getContext())}
              </TableHead>)}
            </TableRow></TableHeader>
            <TableBody>
              {pageRows.map((tableRow) => <TableRow key={tableRow.original.hondaId} className="border-[#edf1f6] hover:bg-[#fffafb]">
                {tableRow.getVisibleCells().map((cell) => <TableCell key={cell.id} className="px-3 py-3.5">{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>)}
              </TableRow>)}
              {!rows.length && <TableRow><TableCell colSpan={10} className="h-24 px-4 text-center text-sm text-muted-foreground">Tidak ada Sales sesuai filter.</TableCell></TableRow>}
            </TableBody>
          </Table>
        </div> : <div className="rounded-xl border border-dashed border-[#dbe2ec] bg-[#f8fafc] px-4 py-8 text-center text-sm text-[#64748b]">{data ? "Tidak ada fixture untuk tanggal pemantauan ini." : "Data Monitoring Sales belum tersedia di Next.js. Integrasi Google Sheets server belum dihubungkan."}</div>}
        {hasDateData && <div className="flex flex-col gap-3 border-t border-[#edf1f6] pt-4 text-[11px] text-[#64748b] sm:flex-row sm:items-center sm:justify-between">
          <p role="status" aria-live="polite">Menampilkan <span className="font-bold text-[#334155]">{firstRow}–{lastRow}</span> dari <span className="font-bold text-[#334155]">{rows.length}</span> Sales</p>
          <div className="flex flex-wrap items-center gap-2.5">
            <label className="flex items-center gap-2">Baris per halaman
              <span className="w-[82px]"><NativeSelect value={String(pagination.pageSize)} onChange={(event) => table.setPageSize(Number(event.target.value))} className="h-9 text-xs"><option value="10">10</option><option value="25">25</option><option value="50">50</option></NativeSelect></span>
            </label>
            <Button type="button" variant="outline" size="sm" className="h-9 rounded-lg border-[#dbe2ec] px-3 text-xs" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>Sebelumnya</Button>
            <span className="min-w-[72px] text-center font-semibold text-[#334155]">{currentPage} / {pageCount}</span>
            <Button type="button" variant="outline" size="sm" className="h-9 rounded-lg border-[#dbe2ec] px-3 text-xs" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>Berikutnya</Button>
          </div>
        </div>}
      </CardContent>
    </Card>

    <Card className="rounded-[16px] border-[#e2e8f0] p-4 shadow-[0_5px_20px_rgba(15,23,42,.035)] sm:p-[22px]">
      <CardHeader className="flex flex-row items-start justify-between gap-4 p-0">
        <div><CardTitle className="text-base font-extrabold text-[#172033]">Perlu Follow Up</CardTitle><p className="mt-1.5 text-xs leading-relaxed text-[#64748b]">Sales dengan kewajiban tertunda atau tanpa aktivitas pada tanggal pemantauan.</p></div>
        {hasDateData && <div className="flex shrink-0 items-center gap-2">
          <Badge variant="outline" className="rounded-full border-rose-200 bg-rose-50 px-3 py-1 text-[11px] font-bold text-rose-700">{followupRows.length} Sales</Badge>
          {followupRows.length > 1 && <div className="flex gap-1" aria-label="Navigasi follow up">
            <Button type="button" variant="outline" size="icon" className="size-8 rounded-lg border-[#dbe2ec] bg-white" aria-label="Sales follow up sebelumnya" onClick={() => scrollFollowups(-1)}><ChevronLeft className="size-4" /></Button>
            <Button type="button" variant="outline" size="icon" className="size-8 rounded-lg border-[#dbe2ec] bg-white" aria-label="Sales follow up berikutnya" onClick={() => scrollFollowups(1)}><ChevronRight className="size-4" /></Button>
          </div>}
        </div>}
      </CardHeader>
      <CardContent className="p-0 pt-4">
        {hasDateData ? followupRows.length ? <div ref={followupListRef} role="list" aria-label="Daftar Sales yang perlu follow up" className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2">
          {followupRows.map((row) => <article key={row.hondaId} role="listitem" className="flex w-[min(86vw,420px)] shrink-0 snap-start flex-col rounded-xl border border-rose-100 bg-[#fffafb] p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0"><h3 className="truncate text-sm font-extrabold text-[#172033]">{row.name}</h3><p className="mt-1 text-[11px] font-medium text-[#64748b]">Honda ID <span className="font-bold text-[#334155]">{row.hondaId}</span></p></div>
              <Badge variant="outline" className="shrink-0 rounded-full border-rose-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-rose-700">{row.followupReasons.length} alasan</Badge>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-y border-rose-100/80 py-2 text-[11px] text-[#475569]"><span>{row.dealer}</span><span>{row.role}</span></div>
            <div className="mt-3 flex min-w-0 gap-2.5">
              <CircleAlert className="mt-0.5 size-4 shrink-0 text-[#e60012]" aria-hidden="true" />
              <ul className="min-w-0 space-y-1.5 text-xs leading-relaxed text-[#475569]">{row.followupReasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rose-100/80 pt-3">
              <p className="flex min-w-0 items-center gap-1.5 text-[10px] text-[#64748b]"><Clock3 className="size-3.5 shrink-0" aria-hidden="true" /><span className="truncate">Aktivitas terakhir: {row.lastActivity || "Belum ada aktivitas"}</span></p>
              <Button type="button" variant="outline" className="h-8 shrink-0 rounded-lg border-[#dbe2ec] bg-white px-3 text-[11px] font-bold" onClick={() => setSelected(row)}>Detail Sales<ArrowRight className="ml-1 size-3.5" /></Button>
            </div>
          </article>)}
        </div> : <p className="rounded-xl border border-dashed border-[#e2e8f0] bg-[#f8fafc] p-6 text-center text-xs text-[#64748b]">Tidak ada Sales yang perlu ditindaklanjuti pada filter ini.</p> : <p className="rounded-xl border border-dashed border-[#e2e8f0] bg-[#f8fafc] p-6 text-center text-xs text-[#64748b]">Belum ada data untuk menampilkan tindak lanjut.</p>}
      </CardContent>
    </Card>

    <Dialog open={Boolean(selected)} onOpenChange={(open) => { if (!open) setSelected(null); }}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] max-w-[720px] gap-4 overflow-y-auto rounded-[22px] border-0 p-5 shadow-[0_25px_80px_rgba(23,32,51,.27)] sm:p-7">
        {selected && <>
          <DialogHeader className="pr-8">
            <DialogTitle className="text-xl font-extrabold text-[#172033]">{selected.name}</DialogTitle>
            <DialogDescription>{selected.hondaId} · {selected.dealer} · {selected.role}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-2 sm:grid-cols-2">
            {[ ["Aktivitas terakhir", selected.lastActivity || "Belum ada aktivitas"], ["Status harian", selected.dailyActive === null ? "Data belum tersedia" : selected.dailyActive ? "Aktif" : "Belum Aktif"], ["Checklist Pagi", selected.checklistStatus.pagi], ["Checklist Sore", selected.checklistStatus.sore] ].map(([label, value]) => <div key={label} className="rounded-xl border border-[#e2e8f0] p-3"><small className="mb-1 block text-xs text-[#64748b]">{label}</small><span className="text-sm font-semibold text-[#172033]">{value}</span></div>)}
          </div>
          <section><h3 className="text-sm font-bold text-[#172033]">Alasan Follow Up</h3>{selected.followupReasons.length ? <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#64748b]">{selected.followupReasons.map((reason) => <li key={reason}>{reason}</li>)}</ul> : <p className="mt-2 text-sm text-[#64748b]">Tidak ada kewajiban tertunda menurut data yang tersedia.</p>}</section>
          <section><h3 className="text-sm font-bold text-[#172033]">Riwayat Aktivitas</h3><p className="mt-1 text-xs leading-relaxed text-[#64748b]">Periode riwayat yang dipilih · maksimal 150 aktivitas terakhir. Kuis hanya diringkas di detail; analisis lengkap tersedia pada halaman evaluasi.</p>
            {period === "30" ? <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-[#64748b]">Riwayat 30 hari belum tersedia pada fixture preview.</p> : <ul className="mt-2 max-h-64 divide-y divide-[#e2e8f0] overflow-auto">{selected.history.filter((item) => item.at.slice(0, 10) >= historyStart && item.at.slice(0, 10) <= date).slice(0, 150).map((item, index) => <li key={`${item.at}-${index}`} className="py-3 text-sm">{item.title}<small className="mt-1 block text-xs text-[#64748b]">{item.at} WITA</small></li>)}{!selected.history.some((item) => item.at.slice(0, 10) >= historyStart && item.at.slice(0, 10) <= date) && <li className="py-3 text-sm text-[#64748b]">Belum ada riwayat pada periode ini.</li>}</ul>}
          </section>
        </>}
      </DialogContent>
    </Dialog>
  </section>;
}
