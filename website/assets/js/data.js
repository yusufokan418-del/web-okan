/* =========================================================
   DATA PORTFOLIO — ubah isi file ini untuk memperbarui konten
   ========================================================= */
window.PORTFOLIO = {
  projects: [
    {
      id: "nusantara-analytics",
      title: "Nusantara Analytics",
      category: "web",
      categoryLabel: "Web App",
      year: "2026",
      role: "Lead Front-End Developer",
      client: "Nusantara Data Lab",
      image: "assets/images/project-analytics.jpg",
      tagline: "Dashboard analitik real-time untuk tim operasional ritel.",
      description:
        "Dashboard analitik yang memantau penjualan, stok, dan performa cabang secara real-time dengan visualisasi interaktif.",
      longDescription:
        "Nusantara Analytics menggantikan proses pelaporan manual yang memakan waktu berjam-jam setiap minggu. Saya memimpin pengembangan front-end, mendesain arsitektur komponen, dan mengintegrasikan WebSocket untuk pembaruan data langsung tanpa memuat ulang halaman.",
      features: [
        "Visualisasi data real-time dengan WebSocket",
        "Filter multi-cabang dan rentang waktu",
        "Ekspor laporan ke Excel dan PDF",
        "Mode gelap dan tata letak responsif hingga tablet",
        "Sistem peran admin, manajer, dan staf"
      ],
      tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Chart.js"],
      demo: "#",
      repo: "https://github.com/yusufokan",
      metric: "Waktu laporan turun 87%"
    },
    {
      id: "rumahkita-store",
      title: "Rumahkita Store",
      category: "website",
      categoryLabel: "Website",
      year: "2025",
      role: "Full-Stack Developer",
      client: "Rumahkita Furniture",
      image: "assets/images/project-ecommerce.jpg",
      tagline: "Toko online furnitur minimalis dengan pengalaman belanja yang tenang.",
      description:
        "Website e-commerce custom dengan katalog produk, integrasi pembayaran, dan panel admin untuk mengelola pesanan.",
      longDescription:
        "Rumahkita membutuhkan toko online yang mencerminkan estetika produk mereka: bersih, hangat, dan tidak berisik. Saya membangun storefront dengan Next.js, menghubungkan pembayaran ke Midtrans, dan membuat panel admin untuk stok serta pesanan.",
      features: [
        "Katalog produk dengan pencarian dan filter",
        "Keranjang dan checkout tanpa akun",
        "Integrasi pembayaran Midtrans",
        "Panel admin pesanan dan stok",
        "Skor Lighthouse 98 untuk performa"
      ],
      tech: ["Next.js", "Tailwind CSS", "Sanity CMS", "Midtrans", "Vercel"],
      demo: "#",
      repo: "https://github.com/yusufokan",
      metric: "Konversi naik 34%"
    },
    {
      id: "okanpay",
      title: "OkanPay",
      category: "mobile",
      categoryLabel: "Mobile",
      year: "2025",
      role: "Mobile Developer",
      client: "Okanpay Fintech",
      image: "assets/images/project-fintech.jpg",
      tagline: "Dompet digital untuk pembayaran sehari-hari tanpa ribet.",
      description:
        "Aplikasi dompet digital dengan transfer, top-up, riwayat transaksi, dan autentikasi biometrik.",
      longDescription:
        "OkanPay dirancang untuk pengguna yang baru pertama kali memakai dompet digital. Alur onboarding saya sederhanakan menjadi tiga langkah, dan setiap transaksi penting diberi konfirmasi visual yang jelas. Aplikasi dibangun dengan Flutter agar berjalan mulus di Android maupun iOS.",
      features: [
        "Onboarding tiga langkah",
        "Login biometrik dan PIN transaksi",
        "Transfer antar pengguna dan top-up",
        "Riwayat transaksi dengan filter",
        "Notifikasi push untuk setiap transaksi"
      ],
      tech: ["Flutter", "Firebase", "Midtrans", "REST API"],
      demo: "#",
      repo: "https://github.com/yusufokan",
      metric: "4.8 rating di Play Store"
    },
    {
      id: "jelajah",
      title: "Jelajah.id",
      category: "web",
      categoryLabel: "Web App",
      year: "2024",
      role: "Full-Stack Developer",
      client: "Jelajah Travel",
      image: "assets/images/project-travel.jpg",
      tagline: "Platform pemesanan paket wisata dengan pencarian cerdas.",
      description:
        "Aplikasi pemesanan paket wisata dengan kalender ketersediaan, pembayaran, dan dasbor mitra agen.",
      longDescription:
        "Jelajah.id menghubungkan wisatawan dengan agen lokal. Tantangan utamanya adalah kalender ketersediaan yang harus akurat di banyak zona waktu. Saya membangun API Laravel dengan penguncian transaksi untuk mencegah pemesanan ganda dan menyusun ulang alur pemesanan agar selesai dalam empat langkah.",
      features: [
        "Pencarian destinasi dengan filter harga dan durasi",
        "Kalender ketersediaan real-time",
        "Pembayaran DP dan pelunasan",
        "Dasbor mitra untuk mengelola paket",
        "Ulasan terverifikasi setelah perjalanan"
      ],
      tech: ["Laravel", "MySQL", "Alpine.js", "Leaflet", "Tailwind CSS"],
      demo: "#",
      repo: "https://github.com/yusufokan",
      metric: "1.200+ pemesanan/bulan"
    },
    {
      id: "warung-pos",
      title: "Warung POS",
      category: "website",
      categoryLabel: "Website",
      year: "2024",
      role: "Full-Stack Developer",
      client: "Koperasi UMKM Sejahtera",
      image: "assets/images/project-pos.jpg",
      tagline: "Kasir dan manajemen stok sederhana untuk UMKM.",
      description:
        "Aplikasi kasir berbasis web dengan mode offline, laporan harian, dan manajemen stok untuk warung dan kafe.",
      longDescription:
        "Banyak warung masih mencatat transaksi di buku. Warung POS memberi mereka kasir yang bisa dipakai di ponsel atau tablet, tetap berjalan saat internet mati, lalu menyinkronkan data saat kembali online. Saya fokus pada antarmuka besar dan mudah dipahami untuk pengguna yang belum terbiasa dengan aplikasi.",
      features: [
        "Kasir cepat dengan pencarian produk",
        "Mode offline dan sinkronisasi otomatis",
        "Manajemen stok dengan peringatan minimum",
        "Laporan penjualan harian dan bulanan",
        "Struk digital dan cetak thermal"
      ],
      tech: ["Laravel", "MySQL", "Bootstrap", "PWA", "IndexedDB"],
      demo: "#",
      repo: "https://github.com/yusufokan",
      metric: "Dipakai 40+ warung mitra"
    },
    {
      id: "tanyaai",
      title: "TanyaAI Design System",
      category: "design",
      categoryLabel: "UI/UX",
      year: "2026",
      role: "Product Designer",
      client: "Proyek internal",
      image: "assets/images/project-ai.jpg",
      tagline: "Studi kasus desain antarmuka asisten AI yang terasa manusiawi.",
      description:
        "Case study UI/UX lengkap: riset pengguna, wireframe, prototipe, hingga design system untuk aplikasi asisten AI.",
      longDescription:
        "TanyaAI adalah studi kasus desain yang saya kerjakan untuk mengeksplorasi cara membuat interaksi dengan AI terasa jelas dan dapat dipercaya. Saya melakukan wawancara dengan 8 pengguna, memetakan alur percakapan, lalu membangun design system dengan token warna, tipografi, dan komponen yang konsisten.",
      features: [
        "Riset kualitatif dengan 8 pengguna",
        "Wireframe dan alur percakapan",
        "Prototipe interaktif di Figma",
        "Design system dengan 40+ komponen",
        "Panduan aksesibilitas kontras dan fokus"
      ],
      tech: ["Figma", "Design Tokens", "Prototyping", "User Research"],
      demo: "#",
      repo: "#",
      metric: "Skor SUS 86/100"
    }
  ],

  experience: [
    {
      period: "2023 — Sekarang",
      title: "Senior Front-End Engineer",
      company: "Tokoloka",
      location: "Jakarta",
      description:
        "Memimpin tim front-end untuk platform marketplace dengan 2 juta pengunjung bulanan. Bertanggung jawab atas performa, design system, dan mentoring tiga developer junior.",
      tags: ["React", "TypeScript", "Design System", "Leadership"]
    },
    {
      period: "2021 — 2023",
      title: "Full-Stack Developer",
      company: "Kreasi Digital Studio",
      location: "Jakarta",
      description:
        "Mengembangkan lebih dari 15 proyek klien: e-commerce, company profile, dan dashboard internal. Menangani integrasi pembayaran, API pihak ketiga, serta deployment.",
      tags: ["Laravel", "Vue", "MySQL", "AWS"]
    },
    {
      period: "2019 — 2021",
      title: "Web Developer",
      company: "CV Media Kreatif",
      location: "Depok",
      description:
        "Membangun website bisnis dan landing page yang berfokus pada konversi. Berkolaborasi erat dengan tim desain dan marketing.",
      tags: ["PHP", "JavaScript", "WordPress", "SEO"]
    }
  ],

  education: [
    {
      period: "2015 — 2019",
      title: "S1 Teknik Informatika",
      company: "Universitas Bina Nusantara",
      location: "Jakarta",
      description:
        "Lulus dengan predikat cum laude. Aktif di UKM penalaran dan menjadi asisten dosen mata kuliah pemrograman web.",
      tags: ["Informatika", "Cum Laude", "IPK 3.78"]
    },
    {
      period: "2020",
      title: "Bangkit Academy — Cloud Computing",
      company: "Google, Tokopedia, Gojek",
      location: "Program hybrid",
      description:
        "Program intensif enam bulan dengan fokus cloud computing dan kerja tim lintas disiplin. Lolos seleksi dari ribuan pendaftar.",
      tags: ["Google Cloud", "Team Project", "Distinction"]
    }
  ],

  certificates: [
    {
      title: "Google UX Design Professional",
      issuer: "Coursera · Google",
      year: "2024",
      credential: "UX-2024-YO-0912",
      icon: "palette",
      description: "Riset pengguna, wireframing, prototipe, dan pengujian kegunaan dalam tujuh kursus."
    },
    {
      title: "Meta Front-End Developer",
      issuer: "Coursera · Meta",
      year: "2023",
      credential: "META-FE-2023-4471",
      icon: "code",
      description: "Pengembangan antarmuka dengan React, version control, dan prinsip UX."
    },
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      year: "2023",
      credential: "AWS-CP-2023-88210",
      icon: "server",
      description: "Dasar arsitektur cloud, keamanan, biaya, dan layanan inti AWS."
    },
    {
      title: "Menjadi Web Developer Expert",
      issuer: "Dicoding Indonesia",
      year: "2022",
      credential: "DICODING-WDE-2201",
      icon: "database",
      description: "Aplikasi web progresif, aksesibilitas, dan pengujian otomatis."
    }
  ],

  testimonials: [
    {
      name: "Rina Pratama",
      role: "Founder",
      company: "Rumahkita Furniture",
      initials: "RP",
      rating: 5,
      quote:
        "Yusuf memahami visi brand kami tanpa perlu dijelaskan panjang. Websitenya tidak hanya cantik, tapi penjualan kami benar-benar naik. Komunikasinya rapi dan selalu tepat waktu."
    },
    {
      name: "Andra Wijaya",
      role: "Head of Product",
      company: "Nusantara Data Lab",
      initials: "AW",
      rating: 5,
      quote:
        "Yang membedakan Yusuf adalah cara berpikirnya soal produk. Dia tidak hanya mengeksekusi desain, tapi mengusulkan perbaikan alur yang membuat tim kami jauh lebih efisien."
    },
    {
      name: "Siti Maharani",
      role: "Operations Manager",
      company: "Koperasi UMKM Sejahtera",
      initials: "SM",
      rating: 5,
      quote:
        "Aplikasi kasirnya mudah dipakai bahkan oleh staf kami yang belum terbiasa teknologi. Mode offline-nya menyelamatkan kami saat internet mati. Sangat direkomendasikan."
    },
    {
      name: "Bima Saputra",
      role: "CTO",
      company: "Okanpay Fintech",
      initials: "BS",
      rating: 5,
      quote:
        "Kode yang ditulis Yusuf bersih dan terdokumentasi baik. Handover ke tim internal berjalan mulus, dan dia tetap membantu ketika kami butuh penyesuaian setelah rilis."
    }
  ]
};
