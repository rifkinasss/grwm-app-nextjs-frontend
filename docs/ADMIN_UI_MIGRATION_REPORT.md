# GRWM Admin UI Migration

Tanggal: 18 November 2026  
Status: seluruh layar dan subhalaman Admin sudah memiliki target UI di Next.js; pemeriksaan visual lewat screenshot belum dilakukan.

## Cakupan yang selesai

| Layar | Route Next.js | Sumber legacy yang dipetakan | Hasil |
|---|---|---|---|
| Dashboard Admin | `/admin/dashboard` | `AdminDashboard.html`, `GRWMAdminCenter.js` | Komposisi dashboard, enam KPI, chart tren dan dealer, banner, kartu tindak lanjut, ringkasan roleplay, status integrasi. Fixture dashboard hanya untuk demo lokal. |
| Monitoring Sales | `/admin/monitoring` | `AdminMonitoring.html`, `GRWMAdminCenter.js` | Filter, tabel, detail, ekspor CSV dan state kosong/error. Lihat [laporan migrasi Monitoring](./ADMIN_MONITORING_MIGRATION_REPORT.md). |
| Leaderboard | `/admin/leaderboard` | `AdminLeaderboard.html`, `GRWMAdminCenter.js` | Filter periode/dealer/kategori/cari, podium, tabel, dialog rincian komponen dan pengecualian. Skor serta urutan seri mengikuti fungsi sumber. Periode 30 hari menampilkan state tidak tersedia bila fixture tidak memilikinya. |
| Kuis & Evaluasi | `/admin/kuis` | `AdminKuisEvaluasi.html`, `AdminScripts.html` | Filter kuis/dealer/sumber dengan terapkan/reset, KPI, distribusi nilai, rata-rata dan kelulusan per kuis, histori, serta state jujur untuk analisis yang membutuhkan snapshot jawaban. |
| Bank Soal | `/admin/bank-soal` | `AdminBankSoal.html`, `AdminFormKuis.html`, `AdminScripts.html` | Filter status, KPI, tabel, pratinjau, editor lokal kuis dan soal, pilihan/kunci, bobot, pembahasan, urutan, durasi, ambang lulus, jadwal, target serta kebijakan pembahasan. Publish/close meminta konfirmasi dan hanya mengubah state demo. |
| Result Roleplay | `/admin/roleplay` | `AdminRoleplay.html`, `AdminRoleplaySettings.html`, `RoleplayUI.html`, `GRWMRoleplay.js` | Filter, pencarian, pengurutan, pagination, KPI, distribusi, tabel/detail 21 indikator, ekspor CSV preview, serta panel konfigurasi sumber tanpa koneksi atau penyimpanan. Rumus dan tier mempertahankan `nilai / 19`. |
| Laporan | `/admin/laporan` | `AdminLaporan.html`, `AdminScripts.html` | Filter dealer/jenis, tanggal WITA, ringkasan, CSV fixture berlabel demo dan riwayat kosong; PDF tetap dinyatakan belum tersedia. |
| Pengaturan | `/admin/pengaturan` | `AdminPengaturan.html` | Identitas admin aktif, kebijakan pembelajaran, integrasi, notifikasi, keamanan/akses dan informasi sistem. Perubahan konfigurasi tidak ditawarkan sebagai berhasil atau disimpan. |
| Notifikasi | `/admin/notifications` | `AdminNotifications.html`, `AdminScripts.html` | Monitoring, tabel terbaru dan form pengumuman dengan preview lokal. Tombol antrekan nonaktif; tidak ada panggilan atau perubahan FCM. |

## Implementasi dan batas data

- UI bersama untuk modul Admin ada di `src/features/admin-modules/components/admin-module-page.tsx`; kalkulasi preview di `src/features/admin-modules/model.ts`; fixture bertipe hanya di `src/features/admin-modules/data/preview.ts`.
- Route dinamis `src/app/admin/[section]/page.tsx` memuat fixture hanya ketika `isDashboardDemoEnabled()` benar. Gate yang ada mensyaratkan `NODE_ENV=development`, flag demo eksplisit, dan Supabase SSR belum dikonfigurasi. Di luar gate, route tetap memanggil `requireRole("admin")` dan menampilkan status integrasi yang belum tersedia.
- Semua data modul yang terlihat pada UI preview memakai ID `DEMO-*`. Interaksi simpan, publish, tutup, konfigurasi sumber dan pengumuman hanya mengubah state browser sementara atau tetap nonaktif. Tidak ada Google Sheets write, Supabase migration, Firebase/FCM write, atau deploy.
- `src/features/admin-dashboard/data/dashboard.mock.ts` dan fixture Monitoring tetap dibatasi oleh mekanisme preview existing. Sales UI tidak diubah.

## Verifikasi

- TypeScript: lulus (`npx tsc --noEmit`).
- ESLint: lulus (`npm run lint`).
- Build webpack: lulus (`npm run build -- --webpack`), termasuk TypeScript dan pembuatan 23 halaman.
- Tes: lulus, 24 test (`node --experimental-strip-types --test --test-reporter=dot tests/*.test.mjs`). Dua assertion awal diperbaiki agar menguji label/rumus yang benar-benar digunakan; seluruh suite akhir lulus.
- ESLint: lulus (`npm run lint`). TypeScript: lulus (`npx tsc --noEmit`).
- Browser/screenshot: belum diverifikasi. Server dev lokal ditolak oleh lingkungan dengan `listen EPERM` saat membuka `127.0.0.1:3000`, sehingga tampilan baru tidak dapat dibandingkan pada viewport yang sama dengan GAS. Klaim pixel parity tidak dibuat. Audit AFTER mencatat batas ini dan target sentuh tombol kecil di [audit-003](../anti-slop/audit-003-2026-11-18.md).

## Yang masih perlu sebelum integrasi produksi

UI dan state demo sudah tersedia, tetapi business data, snapshot jawaban kuis, daftar akun pengecualian, konfigurasi roleplay, histori laporan, telemetri notifikasi, dan mutasi kuis belum dihubungkan ke adapter server. Notifikasi tetap perlu integrasi existing yang aman dengan FCM. Teks indikator roleplay pada fixture adalah contoh sintetis; label live berasal dari template spreadsheet. Tidak ada klaim bahwa integrasi tersebut sudah teruji.

## Sidebar desktop

Sidebar Admin menggunakan logo GRWM dan baris ikon ringkas seperti Sales. Lebar sidebar dan padding konten memakai transisi 300 ms dengan kurva yang sama. Preferensi gerak berkurang mematikan transisi. Konten Admin memakai lebar yang tersedia dan status ringkas dipertahankan saat pindah modul dalam satu sesi halaman.

Di Chrome lokal, sidebar diciutkan pada Dashboard Admin, ikon Monitoring Sales membuka modul, dan sidebar dapat dibuka kembali. Pemeriksaan lint dan build webpack lulus. Tiga kegagalan tes Admin terdahulu tetap tercatat.

## Akses Notifikasi Admin

- `Admin.html` dan `AdminScripts.html` menempatkan monitoring `AdminNotifications.html` pada panel overview. Di Next.js, menu Notifikasi pada `AppShell` membuka modul monitoring yang sudah ada di `/admin/notifications`.
- Lonceng di header Admin memakai `NotificationPopover` bersama Sales. Panel terbuka di bawah tombol dan menampilkan keadaan kosong untuk demo serta status data belum terhubung untuk mode biasa. Indikator belum dibaca memerlukan data inbox yang terverifikasi.
- Chrome desktop dengan demo lokal memverifikasi posisi pop-up, URL tetap saat dibuka, fokus kembali ke lonceng saat ditutup dengan Escape, serta navigasi sidebar ke halaman monitoring. Tampilan mobile dan perbandingan visual dengan Apps Script belum diverifikasi.
- Lint lulus dengan lima peringatan TanStack Table, TypeScript dan build webpack lulus. Suite mendapat 29 lulus dan tiga kegagalan yang sudah ada pada label Kuis & Evaluasi, KPI Monitoring Sales, dan bagian diagnostik Monitoring Sales. Perubahan ditinjau dengan panduan Ponytail.

### Tata letak monitoring Notifikasi

- Halaman memakai satu penanda demo dari shell, ringkasan yang lebih ringkas, tabel pengiriman dengan status berlabel, dan satu panel analisis setelah tabel. Tabel memakai area gulir bawaan komponen Table untuk layar sempit.
- Tombol muat ulang menampilkan status koneksi. Formulir menampilkan hasil pratinjau di dekat tombolnya, dengan pengantrean tetap nonaktif. Perubahan ditinjau dengan panduan Ponytail dan Antislop UI.
- Tampilan diperiksa di Chrome desktop dan pada lebar CSS sekitar 428 px melalui zoom. Tombol muat ulang dan pratinjau formulir diuji di desktop. Perangkat mobile fisik dan perbandingan visual dengan Apps Script belum diuji.
- Lint lulus dengan lima peringatan TanStack Table yang sudah ada. TypeScript dan build webpack lulus. Hasil suite tetap 29 lulus dan tiga kegagalan lama di Kuis & Evaluasi dan Monitoring Sales.

### Dialog pengumuman Admin

- Formulir dari `AdminNotifications.html` kini dibuka melalui tombol di sebelah Muat ulang notifikasi. Dialog memakai komponen bersama dan dropdown target memakai fixture laporan untuk dealer, jabatan, dan Honda ID. Opsi semua Sales Counter mengikuti cakupan S0/S1/S2 pada sumber.
- Chrome desktop memverifikasi pembukaan dialog, pilihan awal kosong, pemilihan dealer, hasil pratinjau, dan pengembalian fokus ke tombol saat ditutup. Pengantrean tetap nonaktif di demo. Tampilan perangkat mobile belum diperiksa.
- Lint, TypeScript, dan build webpack lulus. Suite tetap 29 lulus dan tiga kegagalan lama di Kuis & Evaluasi dan Monitoring Sales.
