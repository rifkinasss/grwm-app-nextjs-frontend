# Pengaturan akun Sales

- Menu Pengaturan tersedia pada sidebar Sales dan dialog akun. Rute `/sales/pengaturan` menggunakan AppShell dengan margin yang sama seperti modul Sales lain serta pemeriksaan peran yang sudah ada.
- Profil mengambil acuan visual dari `../grwm/Profile.html`. Tab menampilkan nama, inisial, Honda ID, jabatan, kode dan nama dealer. Identitas berasal dari profil sesi. Rute terautentikasi mencocokkan nama dealer dengan adapter Google Sheets di server. Saat data tidak tersedia, kolom nama dealer menampilkan status tersebut. Mode demo memakai profil lokal.
- Tab Keamanan menjelaskan bahwa ubah password belum tersedia. Tombol Keluar untuk sesi autentikasi memakai endpoint yang sudah ada. Komponen bersama menampilkan kegagalan logout tanpa mengalihkan pengguna. Mode demo tidak mengirim permintaan autentikasi.
- Chrome desktop menampilkan kartu dan informasi profil sesuai susunan referensi, dengan tab tambahan. Perpindahan tab dan pintasan dialog akun diuji di desktop. Di viewport 390 × 844, tab Keamanan dapat dibuka. Pembacaan dealer dan logout dengan akun aktif belum diuji.
- Lint selesai dengan lima peringatan Admin. TypeScript dan build webpack lulus. Suite menghasilkan 29 tes lulus dan tiga kegagalan terdahulu di Admin.
- Panduan Ponytail diterapkan dengan memakai ulang shell Sales, tab, tombol, dan endpoint autentikasi.

## Dropdown akun Sales

- Header memakai menu Base UI di bawah tombol akun. Menu memuat ringkasan profil, Lihat Pengaturan, dan Keluar Akun. Keluar berbagi logika dengan tombol di halaman Pengaturan. Aksi keluar dinonaktifkan pada mode demo.
- Di Chrome desktop, Escape menutup menu dan mengembalikan fokus. Lihat Pengaturan dari halaman Kuis membuka halaman Pengaturan. Isi menu juga tampil di viewport 390 × 844. Logout dengan sesi aktif belum diuji.
- Lint, TypeScript, dan build webpack lulus. Lint memiliki lima peringatan Admin. Suite memiliki tiga kegagalan Admin yang sudah ada.

## Ringkasan profil di dropdown

- Ringkasan akun diratakan ke tengah dengan avatar inisial, nama, jabatan, dan kode dealer di atas aksi yang sudah tersedia. Profil demo memakai John Doe, tampilan jabatan Sales Counter S0, dan kode 00001. Aturan akses Daily Checklist tetap membaca kode jabatan Sales Counter. Avatar Pengaturan memakai inisial yang sama.
- Chrome lokal menampilkan data baru di Pengaturan dan tombol akun. Pemeriksaan visual dropdown belum selesai karena Chrome berpindah jendela saat pengujian. Lint terfokus, TypeScript, build webpack, dan pemeriksaan profil serta akses checklist lulus. Suite tetap memiliki tiga kegagalan lama Admin.
