# Migrasi Dashboard Sales

Rute utama `/sales/dashboard` mengikuti komposisi Sales dari `../grwm/Index.html` dan screenshot referensi.

| Sumber lama | Implementasi Next.js |
| --- | --- |
| `getGrwmBannerImage` di `Code.js` | Banner asli `FINALL.png` dari Drive, disimpan sebagai `public/grwm-sales-banner.webp`. Rasio asli 2170 × 725 dipertahankan. |
| Sidebar dan topbar di `Index.html` | `AppShell`, `SalesShellHeader`, dan navigasi ponsel memakai Sheet yang sudah ada. Pencarian kata kunci membuka rute modul. Profil membaca nama, kode dealer, dan jabatan dari profil sesi. |
| Monitoring, akses cepat, dan riwayat di `Index.html` dan `Scripts.html` | `SalesDashboard` dengan grid tiga kolom di desktop lebar, kartu geser di ponsel, dan Daily Checklist untuk Sales Counter. |
| Status dashboard dan riwayat di `Scripts.html` | Fixture lokal untuk pratinjau development. Halaman terlindungi menampilkan status data belum tersedia sampai integrasi Sales selesai. |

Kategori dinamis Sales Playbook, data dashboard live, dan tindakan Sales Care masih memerlukan migrasi. Tombol Sales Care tidak disertakan karena tujuan aksinya belum terverifikasi. Sidebar memakai nama dealer contoh di demo dan kode dealer dari profil pada sesi terlindungi.

Chrome lokal memuat komposisi desktop dan ponsel 390 × 844. Pemeriksaan interaksi mencakup pencarian, profil dan Escape, submenu Non Sales Playbook, serta navigasi ponsel. Screenshot Apps Script live pada viewport dan sesi yang sama belum diperiksa.

Lint, pemeriksaan TypeScript, build produksi Turbopack pada salinan lokal terisolasi, dan enam tes terfokus lulus. Suite penuh mencatat 22 tes lulus dan tiga tes Admin gagal pada ekspektasi Kuis & Evaluasi dan Monitoring Sales. Pemeriksaan mengikuti panduan Ponytail dan Ponytail Review.
