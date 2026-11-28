import type { MonitoringSalesData } from "../model";

export const monitoringSalesMock: MonitoringSalesData = {
  date: "2026-11-18",
  start: "2026-11-12",
  days: 7,
  activityAvailable: true,
  rows: [
    {
      hondaId: "DEMO-001", name: "Contoh Sales 01", dealer: "Dealer Contoh A", role: "Sales Counter S1", isCounter: true,
      checklistStatus: { pagi: "Selesai", sore: "Selesai" }, dailyActive: true, kamusAvailable: true,
      kamusAt: "2026-11-18 08:15", lastActivity: "2026-11-18 09:20", inactiveDays: 0,
      history: [{ at: "2026-11-18 08:15", title: "Membuka Kamus CDB", kind: "material" }, { at: "2026-11-18 09:20", title: "Checklist pagi selesai", kind: "checklist" }],
      followupReasons: [], quizDone: true, quizScore: 85,
    },
    {
      hondaId: "DEMO-002", name: "Contoh Sales 02", dealer: "Dealer Contoh B", role: "Sales Counter S0", isCounter: true,
      checklistStatus: { pagi: "Selesai", sore: "Belum" }, dailyActive: true, kamusAvailable: true,
      kamusAt: "", lastActivity: "2026-11-18 10:25", inactiveDays: 0,
      history: [{ at: "2026-11-18 10:25", title: "Checklist pagi selesai", kind: "checklist" }],
      followupReasons: ["Checklist sore belum selesai"], quizDone: false, quizScore: null,
    },
    {
      hondaId: "DEMO-003", name: "Contoh Sales 03", dealer: "Dealer Contoh A", role: "Sales Counter S2", isCounter: true,
      checklistStatus: { pagi: "Belum", sore: "Belum" }, dailyActive: false, kamusAvailable: true,
      kamusAt: "", lastActivity: "", inactiveDays: null,
      history: [{ at: "2026-11-15 14:10", title: "Mengakses Sales Journey", kind: "material" }],
      followupReasons: ["Checklist pagi belum selesai", "Checklist sore belum selesai", "Belum ada aktivitas tercatat pada tanggal pemantauan"], quizDone: false, quizScore: null,
    },
    {
      hondaId: "DEMO-004", name: "Contoh Sales 04", dealer: "Dealer Contoh B", role: "Salesman", isCounter: false,
      checklistStatus: { pagi: "Tidak Wajib", sore: "Tidak Wajib" }, dailyActive: false, kamusAvailable: true,
      kamusAt: "", lastActivity: "2026-11-16 15:40", inactiveDays: 1,
      history: [{ at: "2026-11-16 15:40", title: "Mengakses Sales Playbook", kind: "material" }],
      followupReasons: [], quizDone: false, quizScore: null,
    },
  ],
};
