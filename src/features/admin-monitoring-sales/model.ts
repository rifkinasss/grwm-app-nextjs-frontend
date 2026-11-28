export type ChecklistStatus = "Selesai" | "Belum" | "Belum Waktunya" | "Tidak Wajib" | "Data belum tersedia";

export type MonitoringHistoryItem = {
  at: string;
  title: string;
  kind: string;
};

export type MonitoringSalesRow = {
  hondaId: string;
  name: string;
  dealer: string;
  role: string;
  isCounter: boolean;
  checklistStatus: { pagi: ChecklistStatus; sore: ChecklistStatus };
  dailyActive: boolean | null;
  kamusAvailable: boolean;
  kamusAt: string;
  lastActivity: string;
  inactiveDays: number | null;
  history: MonitoringHistoryItem[];
  followupReasons: string[];
  quizDone: boolean;
  quizScore: number | null;
};

export type MonitoringSalesData = {
  date: string;
  start: string;
  days: 1 | 7 | 30;
  activityAvailable: boolean;
  rows: MonitoringSalesRow[];
};

export type MonitoringFilters = {
  dealer: string;
  position: string;
  search: string;
};

export function filterMonitoringRows(rows: MonitoringSalesRow[], filters: MonitoringFilters) {
  const search = filters.search.trim().toLowerCase();
  return rows.filter((row) => {
    const matchesPosition = !filters.position ||
      (filters.position === "counter" ? row.isCounter :
        filters.position === "other" ? !row.isCounter : row.role === filters.position);
    return (!filters.dealer || row.dealer === filters.dealer) && matchesPosition &&
      (!search || `${row.hondaId} ${row.name}`.toLowerCase().includes(search));
  });
}

export function getMonitoringMetrics(rows: MonitoringSalesRow[], activityAvailable: boolean) {
  const counters = rows.filter((row) => row.isCounter);
  const due = counters.filter((row) => Object.values(row.checklistStatus).some((status) => status === "Selesai" || status === "Belum"));
  const completed = due.filter((row) => Object.values(row.checklistStatus).every((status) => status !== "Belum")).length;
  const active = rows.filter((row) => row.dailyActive).length;
  const inactive = rows.length - active;
  const activityShare = (count: number) => rows.length ? `${Math.round(count / rows.length * 100)}% dari Sales terfilter` : "Tidak ada Sales pada filter";
  return [
    { label: "Total Sales", value: String(rows.length), detail: "Sales sesuai filter saat ini" },
    { label: "Sales Counter", value: String(counters.length), detail: "Wajib checklist harian" },
    { label: "Checklist Wajib Selesai", value: due.length ? `${completed}/${due.length} · ${Math.round(completed / due.length * 100)}%` : counters.some((row) => Object.values(row.checklistStatus).includes("Data belum tersedia")) ? "Data belum tersedia" : counters.length ? "Belum Waktunya" : "Tidak Wajib", detail: "Kewajiban Sales Counter" },
    { label: "Sales Aktif", value: activityAvailable ? String(active) : "Data belum tersedia", detail: activityAvailable ? activityShare(active) : "Data aktivitas belum tersedia" },
    { label: "Belum Aktif", value: activityAvailable ? String(inactive) : "Data belum tersedia", detail: activityAvailable ? activityShare(inactive) : "Data aktivitas belum tersedia" },
  ];
}

export function monitoringCsvRows(rows: MonitoringSalesRow[]) {
  return [
    ["Honda ID", "Nama", "Dealer", "Jabatan", "Checklist Pagi", "Checklist Sore", "Kamus CDB", "Aktivitas Terakhir", "Status Harian"],
    ...rows.map((row) => [
      row.hondaId, row.name, row.dealer, row.role, row.checklistStatus.pagi, row.checklistStatus.sore,
      row.kamusAvailable ? row.kamusAt ? "Sudah" : "Belum" : "Data belum tersedia",
      row.lastActivity,
      row.dailyActive === null ? "Data belum tersedia" : row.dailyActive ? "Aktif" : "Belum Aktif",
    ]),
  ];
}

export function serializeMonitoringCsv(rows: MonitoringSalesRow[]) {
  const safe = (value: string) => /^[\s]*[=+@-]/.test(value) ? `'${value}` : value;
  return "\uFEFF" + monitoringCsvRows(rows).map((row) => row.map((value) => `"${safe(value).replaceAll('"', '""')}"`).join(",")).join("\r\n");
}

export function dateOffset(date: string, days: number) {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() - days + 1);
  return value.toISOString().slice(0, 10);
}
