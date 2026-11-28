# Migrasi Kamus CDB

- Rute `/sales/kamus-cdb` mengganti placeholder di `src/app/sales/[section]/page.tsx`. Rute memakai AppShell Sales, pemeriksaan peran, dan mode demo pengembangan yang sudah ada.
- Komponen `src/features/sales/kamus-cdb/kamus-cdb.tsx` mengikuti judul, panel iframe, tombol Muat Ulang, dan tautan Buka Tab Baru di `../grwm/KamusCDB.html`. Tombol Muat Ulang memasang kembali iframe. Tautan membuka deployment yang sama di tab baru.
- Chrome desktop di localhost menampilkan formulir Kode MD asli. Perbandingan dengan tangkapan layar referensi mencakup susunan judul, toolbar, panel dan formulir. Muat Ulang menampilkan kembali formulir di halaman yang sama. Buka Tab Baru membuka formulir pada deployment sumber. Viewport 390 × 844 menampilkan kedua kontrol dan formulir.
- TypeScript dan build webpack lulus. Lint selesai dengan lima peringatan Admin. Suite menghasilkan 29 tes lulus dan tiga kegagalan Admin yang sudah ada, terkait Kuis & Evaluasi dan Monitoring Sales.
- Akses setelah memasukkan Kode MD dan perilaku iframe pada domain produksi belum diuji. Pencatatan kunjungan ke Learning Activity Logs dan integrasi status dashboard menunggu tahap integrasi data.
- Panduan Ponytail diterapkan dengan menggunakan kembali rute Sales, AppShell, dan komponen Button.
