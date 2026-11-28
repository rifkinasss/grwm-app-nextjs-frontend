import type { PlaybookGuide } from "./model";

export const playbookDemo: PlaybookGuide[] = [
  {
    id: "2-menyambut-konsumen",
    category: "ketika-masuk-ke-showroom",
    title: "Menyambut Konsumen",
    steps: [
      "Menyambut konsumen dengan Salam Satu Hati dan Salam Cuaca.",
      "Menanyakan nama dan kebutuhan kunjungan konsumen (pembelian motor, pengambilan STNK, dan lainnya).",
    ],
  },
  {
    id: "3-pengecekan-loyalty-customer-apps",
    category: "ketika-masuk-ke-showroom",
    title: "Pengecekan Loyalty Customer Apps",
    steps: [
      "Meminta izin mengecek tier loyalty konsumen melalui Customer Apps.",
      "Membantu konsumen mengunduh dan registrasi Customer Apps jika belum memiliki akun.",
      "Khusus Big Wing:",
      "- Mengarahkan konsumen tier Champion ke parkiran Big Bike.",
      "- Memasang cover jok sesuai tier (Champion/Racer).",
    ],
  },
  {
    id: "4-mengarahkan-konsumen",
    category: "ketika-masuk-ke-showroom",
    title: "Mengarahkan Konsumen",
    steps: [
      "Mengarahkan konsumen yang sudah membuat janji atau konsumen Repeat Order (RO) kepada Sales People terkait.",
      "Memberikan brosur motor premium apabila Wing Sales People sedang sibuk dan konsumen membutuhkan informasi.",
    ],
  },
  {
    id: "5-memperkenalkan-produk",
    category: "ketika-masuk-ke-showroom",
    title: "Memperkenalkan Produk",
    steps: [
      "Memberikan brosur produk sesuai minat konsumen.",
      "Menawarkan konsumen untuk melihat unit di display showroom.",
    ],
  },
  {
    id: "6-menyambut-dan-mengidentifikasi-konsumen",
    category: "membuat-perjanjian",
    title: "Menyambut dan Mengidentifikasi Konsumen",
    steps: [
      "Menyapa konsumen dengan Salam Satu Hati.",
      "Menanyakan nama, nomor telepon, dan keperluan konsumen.",
    ],
  },
  {
    id: "7-mengatur-jadwal-perjanjian",
    category: "membuat-perjanjian",
    title: "Mengatur Jadwal Perjanjian",
    steps: [
      "Menanyakan dan mengonfirmasi tanggal kedatangan konsumen.",
      "Menginformasikan dokumen yang perlu dibawa sesuai keperluan (STNK, BPKB, pembelian motor, dan lainnya).",
      "Mengecek prospek dan jadwal janji temu melalui NMS/NMS Mobile.",
    ],
  },
  {
    id: "8-mengecek-tier-loyalty-konsumen",
    category: "membuat-perjanjian",
    title: "Mengecek Tier Loyalty Konsumen",
    steps: [
      "Meminta izin mengecek tier loyalty melalui Customer Apps.",
      "Membantu konsumen mengunduh dan mendaftar Customer Apps jika belum memiliki akun.",
      "Khusus Big Wing:",
      "- Mengarahkan konsumen tier Champion ke parkiran Big Bike.",
      "- Memasang cover jok sesuai tier Champion/Racer.",
    ],
  },
  {
    id: "9-monitoring-prospek-dan-penjualan",
    category: "membuat-perjanjian",
    title: "Monitoring Prospek dan Penjualan",
    steps: [
      "Mengecek daftar leads/prospect yang perlu di-follow-up melalui NMS/NMS Mobile.",
      "Memantau pencapaian prospek dan penjualan (Target vs Actual) melalui NMS Mobile.",
    ],
  },
  {
    id: "10-menunjukkan-dan-memperkenalkan-unit-display",
    category: "menuju-display-area",
    title: "Menunjukkan dan Memperkenalkan Unit Display",
    steps: [
      "Menawarkan melihat unit: Mendampingi konsumen melihat dan mengenal produk yang tersedia di showroom.",
      "Memberikan alternatif informasi: Jika unit tidak tersedia, menjelaskan produk melalui brosur, tablet, HP, atau Sales Talk.",
      "Demonstrasi motor EV: Mempraktikkan pemasangan dan pelepasan baterai pada unit serta charger (khusus HES).",
    ],
  },
  {
    id: "11-informasi-dan-pengetahuan-produk",
    category: "menjelaskan-tentang-unit-dan-after-sales-services",
    title: "Informasi dan Pengetahuan Produk",
    steps: [
      "SC/SM menjelaskan produk menggunakan My Hero Apps, termasuk fitur RFC untuk memberikan rekomendasi motor sesuai kebutuhan konsumen.",
      "Memperkenalkan katalog motor digital melalui website, Customer Apps, atau VE.",
      "Menjelaskan fitur dan keunggulan Honda RoadSync.",
    ],
  },
  {
    id: "12-garansi-dan-layanan-after-sales",
    category: "menjelaskan-tentang-unit-dan-after-sales-services",
    title: "Garansi dan Layanan After Sales",
    steps: [
      "Menjelaskan cakupan garansi ATPM (mesin, kelistrikan, rangka, dan PGM-FI).",
      "Menjelaskan buku servis, Service Talk Flyer (termasuk EV), jumlah KPB gratis, dan jadwal servis berkala.",
    ],
  },
  {
    id: "13-customer-apps-dan-program-loyalty",
    category: "menjelaskan-tentang-unit-dan-after-sales-services",
    title: "Customer Apps dan Program Loyalty",
    steps: [
      "Mengajak konsumen mengunduh dan mendaftar Customer Apps menggunakan referral code sesuai standar.",
      "Menjelaskan fitur sesuai kebutuhan konsumen, terutama Riwayat Servis, Tracking Document, dan Scan Oli.",
      "Menjelaskan manfaat poin loyalty yang dapat ditukarkan dengan voucher diskon servis atau suku cadang.",
    ],
  },
  {
    id: "14-informasi-digital-dan-komunitas-honda",
    category: "menjelaskan-tentang-unit-dan-after-sales-services",
    title: "Informasi Digital dan Komunitas Honda",
    steps: [
      "Menginformasikan website dan media sosial Main Dealer (MD).",
      "Memperkenalkan kegiatan komunitas Honda melalui website Astra Honda atau Customer Apps.",
    ],
  },
  {
    id: "15-informasi-tambahan",
    category: "menjelaskan-tentang-unit-dan-after-sales-services",
    title: "Informasi Tambahan",
    steps: [
      "Mengirimkan Honda Information Package (HIP) dalam format PDF melalui WhatsApp apabila konsumen membutuhkan informasi lebih detail",
    ],
  },
  {
    id: "16-penawaran-aksesoris-dan-apparel",
    category: "menanyakan-tentang-aksesoris-dan-apparel",
    title: "Penawaran Aksesoris dan Apparel",
    steps: [
      "Menawarkan aksesoris dan apparel sesuai kebutuhan konsumen.",
      "Memperkenalkan katalog digital aksesoris dan apparel melalui Customer Apps, website Astra Honda, atau VE MD.",
      "Menjelaskan ketentuan garansi terkait risiko hilangnya garansi akibat modifikasi atau penggunaan part custom.",
      "Memberikan informasi tambahan melalui PDF Honda Information Package (HIP) via WhatsApp jika diperlukan.",
    ],
  },
  {
    id: "17-persiapan-riding-test",
    category: "mencoba-riding-test",
    title: "Persiapan Riding Test",
    steps: [
      "Meminta konsumen menunjukkan SIM C.",
      "Menawarkan riding gear yang disediakan dealer.",
    ],
  },
  {
    id: "18-pendataan-konsumen",
    category: "mencoba-riding-test",
    title: "Pendataan Konsumen",
    steps: [
      "Mendaftarkan konsumen sebagai prospek di NMS/NMS Mobile jika belum terdaftar.",
      "Meminta konsumen menandatangani surat persetujuan penggunaan data pribadi melalui aplikasi atau formulir manual.",
    ],
  },
  {
    id: "19-pelaksanaan-dan-pencatatan-riding-test",
    category: "mencoba-riding-test",
    title: "Pelaksanaan dan Pencatatan Riding Test",
    steps: [
      "Mendampingi konsumen selama proses riding test.",
      "Memperbarui status \"Melakukan Riding Test\" pada kolom keterangan hasil follow-up di NMS/NMS Mobile setelah konsumen melakukan riding test.",
    ],
  },
  {
    id: "20-evaluasi-riding-test",
    category: "mencoba-riding-test",
    title: "Evaluasi Riding Test",
    steps: [
      "Menanyakan pengalaman dan feedback konsumen setelah melakukan riding test.",
    ],
  },
  {
    id: "21-menyambut-dan-mengidentifikasi-konsumen",
    category: "menuju-dealing-table",
    title: "Menyambut dan Mengidentifikasi Konsumen",
    steps: [
      "Menyambut konsumen dan menanyakan nama jika belum diperkenalkan oleh greeter.",
      "Menanyakan pengalaman konsumen membeli motor di dealer tersebut.",
      "Mengucapkan terima kasih kepada konsumen yang pernah membeli motor Honda.",
    ],
  },
  {
    id: "22-menggali-kebutuhan-konsumen",
    category: "menuju-dealing-table",
    title: "Menggali Kebutuhan Konsumen",
    steps: [
      "Menanyakan kebutuhan dan unit motor yang diminati konsumen.",
      "Memperkenalkan produk EV kepada konsumen reguler untuk meningkatkan pengetahuan dan kesadaran terhadap motor listrik Honda.",
      "Menjelaskan fasilitas Honda Care untuk motor EV.",
    ],
  },
  {
    id: "23-menjelaskan-program-dan-benefit-honda",
    category: "menuju-dealing-table",
    title: "Menjelaskan Program dan Benefit Honda",
    steps: [
      "Menginformasikan program Repeat Order (RO) jika tersedia.",
      "Menjelaskan program loyalty Honda dan manfaatnya, termasuk merchandise eksklusif bagi konsumen baru jika tersedia.",
    ],
  },
  {
    id: "24-memberikan-pelayanan-khusus-tier-champion",
    category: "menuju-dealing-table",
    title: "Memberikan Pelayanan Khusus Tier Champion",
    steps: [
      "Menawarkan minuman berwarna kepada konsumen tier Champion.",
      "Mempersilakan konsumen tier Champion menikmati minuman di area yang disediakan jika dealer telah menyediakan minuman berwarna untuk seluruh konsumen.",
    ],
  },
  {
    id: "25-menjelaskan-ketersediaan-unit",
    category: "melakukan-negosiasi",
    title: "Menjelaskan Ketersediaan Unit",
    steps: [
      "Mengecek dan menjelaskan ketersediaan unit melalui NMS Mobile.",
      "Menginformasikan estimasi waktu inden berdasarkan informasi terbaru dari AHM jika unit tidak tersedia.",
    ],
  },
  {
    id: "26-menjelaskan-harga-dan-program-penjualan",
    category: "melakukan-negosiasi",
    title: "Menjelaskan Harga dan Program Penjualan",
    steps: [
      "Menjelaskan harga, program penjualan, nominal diskon, dan persyaratan dokumen berdasarkan NMS/NMS Mobile.",
      "Memberikan pelayanan yang sama kepada konsumen yang membeli secara tunai maupun kredit.",
    ],
  },
  {
    id: "27-mengajukan-tambahan-diskon",
    category: "melakukan-negosiasi",
    title: "Mengajukan Tambahan Diskon",
    steps: [
      "Mengajukan permintaan tambahan diskon kepada Kepala Cabang (Kacab) melalui sistem NMS jika diperlukan.",
    ],
  },
  {
    id: "28-mencatat-dan-menindaklanjuti-prospek",
    category: "melakukan-negosiasi",
    title: "Mencatat dan Menindaklanjuti Prospek",
    steps: [
      "Mencatat konsumen yang belum melakukan pembelian sebagai leads/prospect di NMS.",
      "Menentukan tanggal next follow-up untuk menghubungi kembali konsumen.",
    ],
  },
  {
    id: "29-konfirmasi-dan-administrasi-pembelian",
    category: "memutuskan-pembelian",
    title: "Konfirmasi dan Administrasi Pembelian",
    steps: [
      "Meminta konsumen menandatangani SPK secara manual atau digital.",
      "Menjelaskan pengumpulan dan pelindungan data pribadi sesuai Honda People Playbook.",
      "Menyiapkan dokumen administrasi dan mengarahkan konsumen ke kasir atau pembayaran melalui Virtual Account (khusus dealer piloting).",
    ],
  },
  {
    id: "30-pengajuan-kredit-jika-kredit",
    category: "memutuskan-pembelian",
    title: "Pengajuan Kredit (Jika Kredit)",
    steps: [
      "Menawarkan pilihan perusahaan pembiayaan (Fincoy) dan menjelaskan persyaratan dokumen.",
      "Menginput data pengajuan kredit melalui NMS/NMS Mobile.",
      "Menginformasikan hasil persetujuan atau penolakan kredit berdasarkan status NMS melalui telepon/SMS.",
    ],
  },
  {
    id: "31-proses-inden-jika-unit-tidak-tersedia",
    category: "memutuskan-pembelian",
    title: "Proses Inden (Jika Unit Tidak Tersedia)",
    steps: [
      "Menjelaskan prosedur inden, program penjualan, booking fee, dan ketentuan refund.",
      "Menginput inden melalui NMS dan mengajukan prioritas kepada BM jika ada permintaan khusus.",
      "Menginformasikan estimasi kedatangan unit (ETA) berdasarkan NMS/NMS Mobile.",
      "Menghubungi konsumen untuk memberikan pembaruan status kedatangan unit.",
      "Menjelaskan fasilitas prioritas pengiriman dan undangan acara eksklusif bagi konsumen tier Champion.",
    ],
  },
  {
    id: "32-aktivasi-dan-edukasi-aplikasi-honda",
    category: "memutuskan-pembelian",
    title: "Aktivasi dan Edukasi Aplikasi Honda",
    steps: [
      "Membantu konsumen mengunduh dan mendaftar Customer Apps menggunakan referral code FLP.",
      "Menjelaskan fitur KPB Digital, Tracking Order, dan Loyalty (Hepigo Points & XP).",
      "Membantu konsumen menyiapkan akun Google, mengunduh RoadSync, serta mengirimkan tutorial sinkronisasi motor melalui WhatsApp.",
    ],
  },
  {
    id: "33-informasi-dokumen-kendaraan",
    category: "memutuskan-pembelian",
    title: "Informasi Dokumen Kendaraan",
    steps: [
      "Menginformasikan estimasi penyelesaian STNK dan BPKB.",
      "Memantau status dokumen melalui NMS serta menginformasikan keterlambatan jika terjadi.",
      "Mengarahkan konsumen untuk memantau perkembangan pesanan melalui fitur Tracking Order di Customer Apps.",
    ],
  },
  {
    id: "34-konfirmasi-pengiriman-unit",
    category: "memutuskan-pembelian",
    title: "Konfirmasi Pengiriman Unit",
    steps: [
      "Menanyakan waktu pengiriman yang diinginkan konsumen.",
      "Menjelaskan dan mengonfirmasi rencana pengiriman unit.",
    ],
  },
  {
    id: "35-persiapan-kepulangan-konsumen",
    category: "meninggalkan-showroom",
    title: "Persiapan Kepulangan Konsumen",
    steps: [
      "Melepaskan cover jok khusus konsumen loyalty yang sebelumnya terpasang.",
    ],
  },
  {
    id: "36-mengantar-kepulangan-konsumen",
    category: "meninggalkan-showroom",
    title: "Mengantar Kepulangan Konsumen",
    steps: [
      "Mengantar konsumen saat meninggalkan showroom.",
      "Mengucapkan terima kasih dan Salam Satu Hati sebagai salam penutup.",
    ],
  },
  {
    id: "37-monitoring-leads-dan-prospect",
    category: "follow-up-konsumen",
    title: "Monitoring Leads dan Prospect",
    steps: [
      "Memantau pencapaian prospek dan penjualan harian (Target vs Actual) melalui NMS Mobile.",
      "Mengecek daftar leads/prospect, outstanding prospect, dan jadwal janji temu melalui NMS/NMS Mobile.",
    ],
  },
  {
    id: "38-melakukan-follow-up-konsumen",
    category: "follow-up-konsumen",
    title: "Melakukan Follow Up Konsumen",
    steps: [
      "Menghubungi konsumen melalui SMS, WhatsApp, telepon, atau home visit sesuai jadwal NMS.",
      "Mengundang konsumen untuk mengunjungi showroom atau VE MD.",
      "Memastikan proses follow-up dan pengelolaan data pribadi sesuai Honda FLP Playbook tentang Pelindungan Data Pribadi.",
    ],
  },
  {
    id: "39-membantu-sinkronisasi-roadsync-apps",
    category: "follow-up-konsumen",
    title: "Membantu Sinkronisasi RoadSync Apps",
    steps: [
      "Menghubungi dan membantu konsumen yang belum berhasil melakukan sinkronisasi RoadSync berdasarkan informasi PIC CRM.",
      "Mencatat nomor rangka dan nama perangkat Bluetooth (HONDA BTU xxxx) setelah sinkronisasi berhasil.",
      "Melaporkan kendala sinkronisasi kepada Admin CRM agar Admin STNK dapat membantu saat pengambilan STNK.",
    ],
  },
  {
    id: "40-memperbarui-hasil-follow-up",
    category: "follow-up-konsumen",
    title: "Memperbarui Hasil Follow Up",
    steps: [
      "Mencatat dan memperbarui hasil follow-up leads/prospect melalui NMS/NMS Mobile.",
    ],
  },
];
