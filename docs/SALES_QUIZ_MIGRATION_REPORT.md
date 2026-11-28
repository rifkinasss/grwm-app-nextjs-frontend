# Migrasi tampilan Kuis CDB Sales

- `src/app/sales/[section]/page.tsx` membuka `src/features/sales/quiz/quiz-page.tsx` dari sidebar Kuis CDB. Rute memakai pemeriksaan peran Sales dan mode demo pengembangan yang sudah ada.
- Acuan `../grwm/KuisCDB.html` mencakup judul, Rapor Kuis Saya yang terlipat saat awal, indikator Pribadi, tiga ringkasan rapor, tombol Muat ulang, dan daftar kosong. Lebar isi maksimal 1076 px mengikuti lebar 1100 px sumber dikurangi padding 12 px kiri dan kanan. Lebar menyusut mengikuti ruang konten AppShell.
- Mode demo menampilkan 0 kuis dan rapor kosong. Muat ulang meminta render server kembali. Halaman produksi menampilkan status data belum terhubung. Daftar kuis resmi, rapor, pengerjaan berwaktu, pengiriman jawaban, dan pembahasan menunggu integrasi data.
- Chrome lokal menampilkan halaman sesuai susunan referensi desktop. Pembukaan rapor dan muat ulang diuji. Pada viewport 390 × 844, judul, rapor, jumlah kuis, dan tombol muat ulang terlihat.
- TypeScript dan build webpack lulus. Lint selesai dengan lima peringatan Admin. Suite menghasilkan 29 tes lulus dan tiga kegagalan sebelumnya pada Kuis & Evaluasi Admin dan Monitoring Sales.
- Panduan Ponytail diterapkan dengan menggunakan kembali AppShell, Button, dan elemen disclosure bawaan browser.
