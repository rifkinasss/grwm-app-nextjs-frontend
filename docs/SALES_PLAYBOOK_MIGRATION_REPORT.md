# Migrasi Sales Playbook

| Sumber lama | Implementasi Next.js |
| --- | --- |
| Tab `Sales Playbook` kolom A–D di workbook GRWM, dibaca oleh `getSalesPlaybookData()` | Salinan 39 panduan dalam 11 kategori di fixture server khusus demo lokal. Judul, kategori, urutan, dan langkah mengikuti sumber. |
| `SalesPlaybook.html` dan submenu di `Scripts.html` | Dropdown sidebar, filter kategori, dan pencarian judul maupun langkah. Daftar menunjukkan delapan panduan per halaman. |
| Panel langkah SOP | Setiap panduan mempunyai URL sendiri. Tautan kembali mempertahankan kategori, pencarian, dan halaman asal. |
| Konfigurasi video di `SalesPlaybook.html` | Halaman video membuka berkas Google Drive yang sama dan memakai izin berbagi Drive. Metadata mengidentifikasi berkas sebagai video QuickTime. |

Rute produksi memakai pemeriksaan role Sales. Panduan dari fixture hanya tersedia dalam mode demo sampai pembacaan Google Sheets terintegrasi.

Chrome desktop memverifikasi dropdown, kategori, pencarian, halaman kedua, serta kembali dari detail. Panel navigasi ponsel diperiksa pada lebar 390 px. Pemutaran video belum diuji. Lint terfokus, TypeScript, build Turbopack pada salinan lokal terisolasi, dan empat tes terfokus lulus. Suite penuh mencatat 28 lulus dan tiga kegagalan Admin yang sudah ada. Pemeriksaan mengikuti panduan frontend, Antislop, dan Ponytail.
