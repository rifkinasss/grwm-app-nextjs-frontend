export type AdminModuleSection = "leaderboard" | "kuis" | "bank-soal" | "roleplay" | "laporan" | "pengaturan" | "notifications";

export type LeaderboardPreviewRow = {
  hondaId: string;
  name: string;
  dealer: string;
  position: string;
  activeDays: number;
  previousRank: number | null;
  components: { name: string; weight: number; completed: number; expected: number }[];
};

export type QuizAttemptPreview = {
  hondaId: string;
  name: string;
  dealer: string;
  quizId: string;
  quizTitle: string;
  source: "ADMIN" | "LEGACY";
  score: number;
  passing: number | null;
  submittedAt: string;
};

export type QuestionPreview = { prompt: string; choices: [string, string, string, string]; answer: number; weight: number; explanation: string };
export type QuizPreview = {
  id: string;
  title: string;
  description: string;
  status: "DRAFT" | "PUBLISHED" | "CLOSED";
  questionCount: number;
  target: string;
  duration: number;
  passing: number;
  startsAt: string;
  endsAt: string;
  discussionPolicy: "DISABLED" | "AFTER_SUBMIT" | "AFTER_CLOSE" | "SCHEDULED";
  discussionOpenAt: string;
  questions: QuestionPreview[];
};

export type RoleplayPreview = {
  assessmentId: string;
  hondaId: string;
  name: string;
  dealer: string;
  area: string;
  position: string;
  period: string;
  date: string;
  source: string;
  registrationStatus: "REGISTERED" | "UNREGISTERED";
  scores: (0 | 1 | null)[];
};

const question: QuestionPreview = {
  prompt: "Contoh pertanyaan pratinjau, bukan konten kuis produksi.",
  choices: ["Contoh jawaban A", "Contoh jawaban B", "Contoh jawaban C", "Contoh jawaban D"],
  answer: 1,
  weight: 1,
  explanation: "Pembahasan contoh; bukan kebijakan kuis produksi.",
};

export const adminModulePreviewData = {
  leaderboard: {
    period: "7",
    start: "2026-11-12",
    end: "2026-11-18",
    method: "Bobot dasar materi 2, checklist pagi 1/sore 1 jika diwajibkan, penyelesaian kuis 2. Setiap komponen dinormalisasi dengan kesempatan yang relevan; nilai kuis tidak menjadi poin.",
    rows: [
      { hondaId: "DEMO-001", name: "Contoh Sales 01", dealer: "Dealer Contoh A", position: "Sales Counter S1", activeDays: 6, previousRank: 2, components: [{ name: "Materi", weight: 2, completed: 6, expected: 7 }, { name: "Checklist pagi", weight: 1, completed: 7, expected: 7 }, { name: "Checklist sore", weight: 1, completed: 6, expected: 7 }, { name: "Penyelesaian kuis", weight: 2, completed: 2, expected: 2 }] },
      { hondaId: "DEMO-002", name: "Contoh Sales 02", dealer: "Dealer Contoh B", position: "Sales Counter S0", activeDays: 5, previousRank: 1, components: [{ name: "Materi", weight: 2, completed: 4, expected: 7 }, { name: "Checklist pagi", weight: 1, completed: 6, expected: 7 }, { name: "Checklist sore", weight: 1, completed: 5, expected: 7 }, { name: "Penyelesaian kuis", weight: 2, completed: 2, expected: 2 }] },
      { hondaId: "DEMO-003", name: "Contoh Sales 03", dealer: "Dealer Contoh A", position: "Kasir", activeDays: 4, previousRank: 3, components: [{ name: "Materi", weight: 2, completed: 4, expected: 7 }, { name: "Penyelesaian kuis", weight: 2, completed: 1, expected: 2 }] },
    ] satisfies LeaderboardPreviewRow[],
  },
  quizzes: {
    quizzes: [
      { id: "DEMO-QUIZ-01", title: "Contoh Kuis CDB", description: "Materi contoh untuk pratinjau.", status: "PUBLISHED", questionCount: 3, target: "Semua Sales", duration: 20, passing: 70, startsAt: "2026-11-10 08:00", endsAt: "2026-11-30 23:59", discussionPolicy: "AFTER_SUBMIT", discussionOpenAt: "", questions: [question, question, question] },
      { id: "DEMO-QUIZ-02", title: "Contoh Kuis Produk", description: "Draft contoh.", status: "DRAFT", questionCount: 1, target: "Sales Counter", duration: 15, passing: 75, startsAt: "—", endsAt: "—", discussionPolicy: "DISABLED", discussionOpenAt: "", questions: [question] },
      { id: "DEMO-QUIZ-03", title: "Contoh Kuis Layanan", description: "Kuis contoh yang telah ditutup.", status: "CLOSED", questionCount: 2, target: "Semua Sales", duration: 10, passing: 65, startsAt: "2026-10-01 08:00", endsAt: "2026-10-31 23:59", discussionPolicy: "AFTER_CLOSE", discussionOpenAt: "", questions: [question, question] },
    ] satisfies QuizPreview[],
    attempts: [
      { hondaId: "DEMO-001", name: "Contoh Sales 01", dealer: "Dealer Contoh A", quizId: "DEMO-QUIZ-01", quizTitle: "Contoh Kuis CDB", source: "ADMIN", score: 85, passing: 70, submittedAt: "2026-11-18 09:40 WITA" },
      { hondaId: "DEMO-002", name: "Contoh Sales 02", dealer: "Dealer Contoh B", quizId: "LEGACY_CDB", quizTitle: "Contoh Kuis Lama", source: "LEGACY", score: 75, passing: null, submittedAt: "2026-11-17 14:10 WITA" },
      { hondaId: "DEMO-003", name: "Contoh Sales 03", dealer: "Dealer Contoh A", quizId: "DEMO-QUIZ-01", quizTitle: "Contoh Kuis CDB", source: "ADMIN", score: 60, passing: 70, submittedAt: "2026-11-16 11:20 WITA" },
    ] satisfies QuizAttemptPreview[],
    wrongQuestions: [{ prompt: "Contoh soal dengan jawaban salah terbanyak", respondents: 3, wrong: 2 }],
  },
  bank: {
    quizzes: [
      { id: "DEMO-QUIZ-01", title: "Contoh Kuis CDB", description: "Materi contoh untuk pratinjau.", status: "PUBLISHED", questionCount: 3, target: "Semua Sales", duration: 20, passing: 70, startsAt: "2026-11-10 08:00", endsAt: "2026-11-30 23:59", discussionPolicy: "AFTER_SUBMIT", discussionOpenAt: "", questions: [question, question, question] },
      { id: "DEMO-QUIZ-02", title: "Contoh Kuis Produk", description: "Draft contoh.", status: "DRAFT", questionCount: 1, target: "Sales Counter", duration: 15, passing: 75, startsAt: "—", endsAt: "—", discussionPolicy: "DISABLED", discussionOpenAt: "", questions: [question] },
      { id: "DEMO-QUIZ-03", title: "Contoh Kuis Layanan", description: "Kuis contoh yang telah ditutup.", status: "CLOSED", questionCount: 2, target: "Semua Sales", duration: 10, passing: 65, startsAt: "2026-10-01 08:00", endsAt: "2026-10-31 23:59", discussionPolicy: "AFTER_CLOSE", discussionOpenAt: "", questions: [question, question] },
    ] satisfies QuizPreview[],
  },
  roleplay: {
    periods: ["2026-10", "2026-09"],
    sources: ["DEMO-SOURCE-01 · DAILY OKTOBER"],
    rows: [
      { assessmentId: "DEMO-RP-01", hondaId: "DEMO-001", name: "Contoh Sales 01", dealer: "Dealer Contoh A", area: "Area Contoh", position: "Sales Counter", period: "2026-10", date: "2026-10-18", source: "DEMO-SOURCE-01 · DAILY OKTOBER", registrationStatus: "REGISTERED", scores: Array(21).fill(1) },
      { assessmentId: "DEMO-RP-02", hondaId: "DEMO-002", name: "Contoh Sales 02", dealer: "Dealer Contoh B", area: "Area Contoh", position: "Sales Counter", period: "2026-10", date: "2026-10-17", source: "DEMO-SOURCE-01 · DAILY OKTOBER", registrationStatus: "UNREGISTERED", scores: [...Array(16).fill(1), ...Array(5).fill(0)] },
      { assessmentId: "DEMO-RP-03", hondaId: "DEMO-003", name: "Contoh Sales 03", dealer: "Dealer Contoh A", area: "Area Contoh", position: "Kasir", period: "2026-09", date: "2026-09-21", source: "DEMO-SOURCE-01 · DAILY OKTOBER", registrationStatus: "REGISTERED", scores: Array(21).fill(null) },
    ] satisfies RoleplayPreview[],
    indicators: Array.from({ length: 21 }, (_, index) => ({ number: index + 1, stage: `Tahap ${Math.floor(index / 3) + 1}`, description: `Indikator penilaian contoh ${index + 1}` })),
  },
  reports: {
    dealers: ["Dealer Contoh A", "Dealer Contoh B"],
    types: ["checklist", "kamus", "quiz", "all"],
    sales: [
      { hondaId: "DEMO-001", name: "Contoh Sales 01", dealer: "Dealer Contoh A", position: "Sales Counter S1", pagi: true, sore: true, kamus: true, quizDone: true, score: 85 },
      { hondaId: "DEMO-002", name: "Contoh Sales 02", dealer: "Dealer Contoh B", position: "Sales Counter S0", pagi: true, sore: false, kamus: false, quizDone: true, score: 75 },
      { hondaId: "DEMO-003", name: "Contoh Sales 03", dealer: "Dealer Contoh A", position: "Kasir", pagi: false, sore: false, kamus: true, quizDone: false, score: null },
    ],
  },
  settings: {
    account: [{ label: "Sumber Akun", detail: "Spreadsheet administrator, sheet Admin Users.", value: "Terpisah" }, { label: "Akses Dashboard", detail: "Data administrator hanya tersedia setelah sesi diverifikasi server.", value: "Login Wajib" }],
    policies: [{ label: "Kebijakan Kuis", detail: "Setiap Sales hanya dapat mengerjakan satu percobaan untuk setiap kuis.", value: "1 Kali" }, { label: "Daily Checklist", detail: "Checklist khusus Sales Counter dengan tingkat S0, S1, dan S2.", value: "Role-Based" }, { label: "Zona Waktu", detail: "Acuan pergantian tanggal untuk monitoring aktivitas harian.", value: "UTC+8 (WITA)" }],
    integrations: [{ label: "Data Sales", detail: "Informasi Honda ID, nama, dealer, dan jabatan Sales.", value: "Nama Sales" }, { label: "Daily Checklist", detail: "Penyimpanan detail dan rekap hasil checklist.", value: "Spreadsheet" }, { label: "Aktivitas Pembelajaran", detail: "Riwayat akses materi dan Kamus CDB.", value: "Activity Logs" }, { label: "Bank Soal & Kuis", detail: "Data soal, publikasi, dan hasil pengerjaan kuis.", value: "Backend" }],
    notifications: [{ label: "Pengingat Daily Checklist", detail: "Pengingat kepada Sales yang belum menyelesaikan checklist.", value: "Berbasis Aturan" }, { label: "Informasi Kuis Baru", detail: "Pengingat saat kuis diterbitkan untuk Sales.", value: "Berbasis Aturan" }, { label: "Perangkat Notifikasi", detail: "Data perangkat yang didaftarkan untuk push notification.", value: "PushDevices" }, { label: "Riwayat Pengiriman", detail: "Pencatatan antrean dan hasil pengiriman notifikasi.", value: "NotificationLogs" }],
  },
  notificationMonitor: {
    rows: [
      { at: "2026-11-18 09:30 WITA", hondaId: "DEMO-001", dealer: "Dealer Contoh A", kind: "Pengingat Checklist", status: "Contoh Terkirim", attempts: 1 },
      { at: "2026-11-17 15:00 WITA", hondaId: "DEMO-002", dealer: "Dealer Contoh B", kind: "Informasi Kuis", status: "Contoh Antrean", attempts: 0 },
    ],
  },
} as const;

export type AdminModulePreviewData = typeof adminModulePreviewData;
