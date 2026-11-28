# Migrasi Sales Journey

Rute `/sales/journey` menggunakan Sales shell dan pemeriksaan sesi Sales yang sudah ada. Materinya berupa panduan statis dari Apps Script.

| Sumber lama | Implementasi Next.js |
| --- | --- |
| `grwm/SalesJourney.html` dan aturan `.sj-*` di `grwm/Styles.html` | `SalesJourney` menampilkan tujuh tab, panel tahap, foto, dan SOP. Tab bisa digeser pada layar sempit. |
| `JOURNEY_DATA` dan `GRWM_GROOMING_SECTIONS` di `grwm/Scripts.html` | `src/features/sales/journey/content.ts` mempertahankan judul, deskripsi, urutan, dan langkah kerja asli. Grooming menampilkan lima bagian standar penampilan. |
| `nextJourney()` | Tombol Tahap Berikutnya memilih tahap setelahnya dan kembali ke Standar Grooming setelah Repeat Order. Tab mendukung navigasi keyboard. |
| `Asset - Gambar/Sales Journey` | `public/sales-journey` berisi tujuh WebP dari PNG asli, termasuk poster `Group 26.png` untuk Grooming. |

Kunjungan halaman belum tercatat ke riwayat live. Jalur demo mengikuti pengaturan development yang sudah ada. Verifikasi browser memakai sesi demo lokal.

Chrome desktop dan viewport 390 px menampilkan tata letak tahap sesuai referensi. Ketujuh panel diperiksa, termasuk navigasi keyboard dan putaran Repeat Order ke Grooming. Lint terfokus, TypeScript, build Turbopack pada salinan terisolasi, dan tes Sales lulus. Suite penuh mencatat 23 tes lulus dan tiga kegagalan Admin yang sudah ada. Pemeriksaan mengikuti panduan frontend, Antislop, dan Ponytail.
