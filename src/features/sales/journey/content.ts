export const journeyStages = [
  {
    id: "grooming",
    title: "Standar Grooming",
    image: "/sales-journey/grooming.webp",
    description: "Standar penampilan untuk memastikan Sales People selalu rapi, bersih, segar, dan profesional sesuai ketentuan Astra Motor Honda.",
    tasks: []
  },
  {
    id: "persiapan",
    title: "Persiapan",
    image: "/sales-journey/persiapan.webp",
    description: "Memastikan penampilan diri, kondisi showroom, fasilitas konsumen, dan perangkat kerja dalam keadaan siap sebelum memulai aktivitas penjualan.",
    tasks: [
      "Periksa penampilan dan kelengkapan atribut kerja.",
      "Pastikan area showroom bersih, rapi, dan nyaman.",
      "Periksa kondisi motor display dan fasilitas konsumen.",
      "Siapkan brosur, pricelist, informasi program, dan perangkat kerja.",
      "Lakukan briefing singkat sebelum memulai aktivitas.",
    ]
  },
  {
    id: "follow-up",
    title: "Follow-up Prospek",
    image: "/sales-journey/follow-up.webp",
    description: "Melakukan komunikasi dengan calon konsumen untuk memahami kebutuhan, memberikan informasi produk, dan menjaga peluang penjualan.",
    tasks: [
      "Pelajari informasi prospek yang akan dihubungi.",
      "Hubungi prospek melalui saluran komunikasi yang sesuai.",
      "Tanyakan kebutuhan dan preferensi calon konsumen.",
      "Sampaikan informasi produk dan program yang relevan.",
      "Catat hasil komunikasi dan rencana tindak lanjut.",
    ]
  },
  {
    id: "layanan-konsumen",
    title: "Layanan Konsumen",
    image: "/sales-journey/layanan-konsumen.webp",
    description: "Memberikan pengalaman pelayanan yang ramah, informatif, dan sesuai kebutuhan konsumen selama proses pembelian.",
    tasks: [
      "Sambut konsumen dengan ramah dan sopan.",
      "Gali kebutuhan serta tujuan kedatangan konsumen.",
      "Jelaskan pilihan produk dan manfaatnya secara akurat.",
      "Berikan penjelasan mengenai program pembelian yang berlaku.",
      "Bantu konsumen menentukan pilihan yang sesuai.",
    ]
  },
  {
    id: "penjualan-cdb",
    title: "Penjualan & CDB",
    image: "/sales-journey/penjualan-cdb.webp",
    description: "Mendampingi proses transaksi dan memastikan informasi konsumen serta dokumen penjualan dicatat secara akurat.",
    tasks: [
      "Konfirmasi kembali pilihan unit dan skema pembelian.",
      "Periksa kelengkapan dokumen transaksi.",
      "Pastikan data pada SPK sesuai dokumen pendukung.",
      "Ikuti panduan resmi pengisian CDB.",
      "Periksa kembali ketepatan data sebelum finalisasi.",
    ]
  },
  {
    id: "after-sales",
    title: "After Sales",
    image: "/sales-journey/after-sales.webp",
    description: "Menjaga kualitas hubungan dengan konsumen setelah pembelian melalui pemberian informasi dan pelayanan lanjutan.",
    tasks: [
      "Pastikan konsumen memahami informasi penyerahan unit.",
      "Sampaikan informasi perawatan dan servis berkala.",
      "Jelaskan manfaat layanan purnajual yang berlaku.",
      "Tanggapi kebutuhan dan pertanyaan konsumen.",
      "Jaga komunikasi secara profesional sesuai ketentuan.",
    ]
  },
  {
    id: "repeat-order",
    title: "Repeat Order",
    image: "/sales-journey/repeat-order.webp",
    description: "Membangun hubungan jangka panjang dengan konsumen serta memberikan informasi produk dan layanan yang relevan.",
    tasks: [
      "Pertahankan hubungan baik dengan konsumen.",
      "Pahami kebutuhan kendaraan yang mungkin berubah.",
      "Sampaikan informasi produk atau program yang relevan.",
      "Tanggapi pertanyaan terkait pembelian berikutnya.",
      "Dukung peluang repeat order dan referral secara profesional.",
    ],
  },
];

export const groomingStandards = [
  {
    title: "Standar Penampilan Pria",
    description: "Memastikan seluruh Sales People pria memiliki penampilan yang rapi, bersih, segar, dan profesional sesuai standar grooming Astra Motor Honda.",
    steps: [
      "Pastikan rambut tersisir rapi, tidak menutupi mata, telinga, maupun kerah baju. Penggunaan gel rambut diperbolehkan.",
      "Pastikan wajah bersih, segar, dan tidak terlihat kusam. Kumis atau jenggot diperbolehkan dengan panjang maksimal 1 cm dan tetap rapi.",
      "Gunakan aksesoris maksimal 5 titik, meliputi jam tangan, sabuk, kacamata, cincin, dan kawat gigi.",
      "Kenakan atribut wajib berupa lanyard Honda merah, ID Card FLP, dan Pin One HEART di dada sebelah kiri.",
      "Gunakan wewangian dan deodoran untuk menjaga kesegaran serta kebersihan diri.",
    ]
  },
  {
    title: "Standar Penampilan Wanita",
    description: "Memastikan seluruh Sales People wanita memiliki penampilan yang rapi, bersih, segar, dan profesional, termasuk penggunaan riasan, aksesoris, serta hijab sesuai ketentuan Astra Motor Honda.",
    steps: [
      "Pastikan rambut diikat rapi dengan model ekor kuda. Jika memiliki poni, gunakan jepit agar tidak mengganggu pandangan.",
      "Gunakan riasan wajah yang sesuai dengan warna kulit, terlihat natural, dan tidak berlebihan.",
      "Gunakan aksesoris maksimal 7 titik, meliputi jam tangan, cincin, kacamata, gelang/kalung, kawat gigi, dan anting/bros.",
      "Kenakan atribut wajib berupa lanyard Honda merah, ID Card FLP, dan Pin One HEART di dada sebelah kiri.",
      "Gunakan wewangian dan deodoran untuk menjaga kesegaran serta kebersihan diri.",
      "Khusus pengguna hijab, gunakan jilbab dan manset dengan warna senada, yaitu hitam, merah, putih, atau abu-abu.",
    ]
  },
  {
    title: "Standar Penampilan Wanita Hamil",
    description: "Memastikan Sales People wanita hamil tetap menggunakan seragam kerja yang rapi, nyaman, dan sesuai ketentuan penampilan Astra Motor Honda.",
    steps: [
      "Gunakan seragam hamil dengan kerah merah pada hari Senin.",
      "Gunakan seragam hamil dengan kerah putih pada hari Selasa.",
      "Gunakan seragam yang menyesuaikan ketentuan pada hari Rabu hingga Minggu.",
      "Gunakan bawahan sesuai standar seragam wanita non-hamil.",
      "Gunakan sepatu flat shoes hitam (Senin–Selasa), sneakers hitam / putih / warna senada pakaian (Rabu–Minggu).",
      "Pastikan penampilan tetap rapi dan menggunakan atribut wajib sesuai ketentuan.",
    ]
  },
  {
    title: "Standar Penampilan Trainee",
    description: "Memastikan Sales People baru atau trainee menggunakan pakaian kerja yang rapi, sopan, dan profesional selama masa pelatihan sebelum menggunakan seragam reguler.",
    steps: [
      "Gunakan kemeja putih polos berlengan panjang sebagai atasan wajib.",
      "Untuk pria, gunakan celana bahan berwarna hitam.",
      "Untuk wanita, gunakan celana atau rok bahan berwarna hitam. Khusus pengguna hijab wajib menggunakan celana panjang.",
      "Untuk pria, gunakan sepatu pantofel hitam atau sneakers hitam.",
      "Untuk wanita, gunakan sepatu pantofel hitam dengan heels 5 cm atau sneakers hitam.",
      "Pastikan seluruh pakaian bersih, rapi, dan sesuai standar penampilan kerja.",
    ]
  },
  {
    title: "Standar Penampilan Saat Event",
    description: "Memastikan Sales People menggunakan pakaian yang sesuai dengan kegiatan atau event perusahaan, tetap rapi, profesional, dan mencerminkan identitas Honda.",
    steps: [
      "Gunakan polo shirt, kaos dealer, atau official apparel Honda sesuai ketentuan event.",
      "Official apparel yang diperbolehkan meliputi polo shirt, kaos, kemeja, jaket, dan rompi.",
      "Gunakan bawahan berupa jeans biru atau hitam yang tidak sobek, atau celana chino berwarna khaki.",
      "Gunakan sneakers berwarna hitam, putih, atau warna yang senada dengan pakaian.",
      "Pastikan kombinasi pakaian tetap rapi, sopan, nyaman, dan sesuai dengan identitas Honda.",
    ],
  },
];
