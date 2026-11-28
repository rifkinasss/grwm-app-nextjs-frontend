# Migrasi Non Sales Playbook

- Rute `/sales/non-sales-playbook` dan halaman detail menggunakan tampilan daftar, pencarian, dan pagination Sales Playbook. Sidebar membuka daftar peran pada rute aktif. Kasir dipilih saat pertama kali masuk.
- Implementasi lama dibaca dari `../grwm/NonSalesPlaybook.html` dan fungsi `getNonSalesPlaybookData` di `../grwm/Code.js`. Salinan lokal diambil dari tab Non Sales Playbook rentang A1:F120. Total 42 panduan mencakup Kasir (7), Admin STNK/BPKB (4), Admin CRM (2), Deliveryman (11), Service Advisor (13), dan Part Counter (5).
- Panduan ditampilkan maksimal delapan per halaman. Tautan kembali mempertahankan peran, kata kunci, dan halaman. Tiga panduan memakai tautan video asli Google Drive. Detail Skrip Telepon menggunakan aset asli yang disalin sebagai WebP.
- Data panduan dimuat hanya dalam mode demo pengembangan. Rute produksi tetap menggunakan pemeriksaan peran Sales. Pembacaan Google Sheets secara langsung dan akses pengguna produksi belum diuji.
- Perbandingan visual desktop dengan referensi mencakup daftar Kasir, submenu, pencarian, dan jumlah materi. Di Chrome, pencarian, pagination Service Advisor, halaman detail dan navigasi kembali diuji. Pada viewport 390 × 844, sidebar digunakan untuk membuka Kasir dan tautan video tersedia pada detail. Pemutaran video di Drive belum diuji.
- ESLint selesai dengan lima peringatan di modul Admin. TypeScript dan build webpack lulus. Dari 32 tes, 29 lulus dan tiga kegagalan lama tetap muncul pada modul Kuis & Evaluasi serta Monitoring Sales Admin. Tes Non Sales Playbook lulus.
- Penerapan mengikuti panduan Ponytail dengan menggunakan kembali komponen dan fungsi pagination yang sudah ada.
