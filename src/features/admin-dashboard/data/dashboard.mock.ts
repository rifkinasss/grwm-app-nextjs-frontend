export type AdminDashboardData = {
  updatedAt: string;
  metrics: { label: string; value: string; note: string; icon: "users" | "calendar" | "participation" | "activity" | "trend" | "dealer" }[];
  trendByPeriod: Record<"7" | "30", { date: string; activeSales: number }[] | null>;
  dealers: { name: string; participation: number; active: number | null; population: number | null }[];
  followUps: { title: string; description: string; link: { href: string; label: string; primary: boolean } | null }[];
  roleplay: { period: string; metrics: { label: string; value: string }[] };
  integrationStatus: string;
};

export const adminDashboardMock: AdminDashboardData = {
  updatedAt: "18 Nov 2026, 10.57 WITA",
  metrics: [
    { label: "Total Sales", value: "48", note: "", icon: "users" },
    { label: "Sales Aktif Hari Ini", value: "8", note: "", icon: "calendar" },
    { label: "Partisipasi Harian", value: "16.7%", note: "", icon: "participation" },
    { label: "Aktivitas Hari Ini", value: "15", note: "", icon: "activity" },
    { label: "Partisipasi dibanding kemarin", value: "Naik 8,4 poin", note: "Kemarin 8,3% → Hari ini 16,7%", icon: "trend" },
    { label: "Dealer Aktif", value: "2/3", note: "", icon: "dealer" },
  ],
  trendByPeriod: {
    "7": [
      { date: "12/11", activeSales: 1 }, { date: "13/11", activeSales: 1 },
      { date: "14/11", activeSales: 1 }, { date: "15/11", activeSales: 0 },
      { date: "16/11", activeSales: 2 }, { date: "17/11", activeSales: 4 },
      { date: "18/11", activeSales: 8 },
    ],
    "30": null,
  },
  dealers: [
    { name: "PT. HARAPAN UTAMA MAKMUR - GUNUNG SARI", participation: 100, active: null, population: null },
    { name: "ASTRA MOTOR MT HARYONO", participation: 15.2, active: null, population: null },
    { name: "ASTRA MOTOR KILO", participation: 0, active: 0, population: 1 },
  ],
  followUps: [
    { title: "Perlu Ditindaklanjuti", description: "44 Sales memiliki alasan tindak lanjut hari ini.", link: { href: "/admin/monitoring", label: "Lihat Monitoring Sales", primary: true } },
    { title: "Ringkasan Kuis", description: "2 pengerjaan pada filter evaluasi. Detail hasil tersedia di halaman evaluasi.", link: { href: "/admin/kuis", label: "Lihat Kuis & Evaluasi", primary: false } },
    { title: "Aktivitas Pembelajaran", description: "Aktivitas valid berasal dari akses materi, progres checklist wajib, dan pengerjaan kuis. Satu pengguna dihitung sekali per hari pada partisipasi.", link: null },
  ],
  roleplay: {
    period: "2026-10",
    metrics: [{ label: "Penilaian valid", value: "271" }, { label: "Sales unik", value: "100" }, { label: "Rata-rata Point", value: "89,23%" }],
  },
  integrationStatus: "Status live Google Sheets tidak diperiksa pada dashboard preview. Data ini hanya contoh tampilan, bukan status koneksi spreadsheet.",
};
