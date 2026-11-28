# Migrasi Daily Checklist

| Sumber lama | Implementasi Next.js |
| --- | --- |
| `grwm/DailyChecklist.html` | `DailyChecklist` menampilkan tanggal WITA, tab Pagi dan Sore, daftar checkpoint, dialog Detail, dan ringkasan progres. |
| Sesi Pagi dan Sore serta perhitungan progres | Setiap sesi memiliki status centang sendiri. Persentase dan jumlah aktivitas dihitung dari centang sesi aktif. |
| Daftar pemeriksaan dari Google Sheets | `checklist/demo.ts` menyediakan 14 contoh Pagi dan 4 contoh Sore melalui mode demo yang sudah ada. Akses rute mengikuti pengecekan Sales Counter. |

Tombol Simpan Checklist menyimpan centang demo di browser berdasarkan Honda ID, tanggal WITA, dan sesi. Centang terakhir yang disimpan dipulihkan setelah muat ulang. Perubahan yang belum disimpan berlaku selama halaman terbuka. Aplikasi menampilkan status belum tersedia untuk sesi produksi sampai data Sheets terintegrasi.

Chrome lokal diperiksa pada desktop dan 390 × 844. Dialog Detail, Escape, perubahan progres, dan pemisahan centang antarsesi diuji. Lint terfokus, TypeScript, build produksi Turbopack pada salinan lokal terisolasi, serta empat tes terfokus lulus. Suite penuh mencatat 25 lulus dan tiga kegagalan Admin yang sudah ada. Pemeriksaan mengikuti panduan frontend, Antislop, dan Ponytail. Pencocokan piksel pada viewport yang sama dengan Apps Script live belum dilakukan.

Pembaruan simpan diverifikasi di Chrome lokal pada port terisolasi. Menyimpan satu centang Sore menghasilkan progres 25% setelah muat ulang, sementara Pagi tetap 0%. Lint dan TypeScript terfokus serta tes pemulihan data lokal lulus.
