export interface Project {
  id: string;
  title: string;
  category: string;
  projectType: 'web-app' | 'web-game';
  description: string;
  fullDescription: string;
  technologies: string[];
  features: string[];
  statusBadge: string;
  statusNote: string;
  githubUrl?: string; // Sediakan URL jika ada, biarkan string kosong jika belum
  demoUrl?: string;   // Sediakan URL jika ada, biarkan string kosong jika belum
  demoLabel?: string; // Label khusus tombol demo (mis. "Mainkan Game")
  imageBanner?: string;
  privacyNote?: string;
  visualHighlights?: string[];
  accentColor?: string;
}

export interface ExperienceItem {
  id: string;
  category: 'work' | 'organization';
  title: string;
  company: string;
  period: string;
  roleType: string;
  responsibilities: string[];
  note?: string;
  highlight?: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  period?: string;
  gpa?: string;
  description: string;
  iconType: 'college' | 'school';
  logo?: string;
  degreeType?: string;
  location?: string;
  highlights?: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: { name: string; tag?: string }[];
}

export interface PortfolioData {
  identity: {
    fullName: string;
    displayName: string;
    headline: string;
    subHeadline: string;
    bio: string;
    location: string;
    availability: string;
    profilePhoto: string; // Path ke foto di public/ atau assets/
    cvPath: string;        // Path ke file CV di public/
  };
  contact: {
    email: string;
    emailDisplay: string;
    phoneWhatsApp: string; // Format internasional tanpa +, cth: 6281234567890
    phoneDisplay: string;
    linkedInUrl: string;
    gitHubUrl: string;
    workingHours: string;
  };
  quickInfo: {
    label: string;
    value: string;
    detail: string;
  }[];
  experiences: ExperienceItem[];
  skills: SkillCategory[];
  projects: Project[];
  education: EducationItem[];
}

export const portfolioData: PortfolioData = {
  identity: {
    fullName: "Adimas Prawit Akbar Setiawan",
    displayName: "Adimas Akbar",
    headline: "IT Support & Web Developer | Fresh Graduate D3 Teknik Informatika",
    subHeadline: "Lulusan D3 Teknik Informatika Politeknik Negeri Cilacap (IPK 3,30)",
    bio: "Lulusan D3 Teknik Informatika Politeknik Negeri Cilacap (IPK 3,30) yang berfokus pada IT Support, instalasi jaringan, dan pengembangan web modern. Berpengalaman magang industri di PT Sketsa Instrumentasi Persada serta aktif merancang aplikasi web dan web game interaktif.",
    location: "Cakung, Jakarta Timur, Indonesia",
    availability: "Siap Berkontribusi & Terbuka untuk Peluang Kerja",
    // Foto profil resmi
    profilePhoto: "/profile.jpg",
    // File CV: Anda dapat meletakkan file CV PDF Anda di folder public/cv-adimas-akbar.pdf
    cvPath: "/cv-adimas-akbar.pdf",
  },

  contact: {
    // Alamat email aktif
    email: "haidimas17@gmail.com",
    emailDisplay: "haidimas17@gmail.com",
    // Format nomor WhatsApp internasional (6289638016637 untuk wa.me)
    phoneWhatsApp: "6289638016637",
    phoneDisplay: "+62 896-3801-6637",
    // Link profil LinkedIn aktif
    linkedInUrl: "https://www.linkedin.com/in/adimas-prawit-akbar-setiawan-51a6aa38a/",
    // Link profil GitHub aktif
    gitHubUrl: "https://github.com/AdimasPrawitAkbarSetiawan",
    workingHours: "Senin – Jumat, 08:00 – 17:00 WIB",
  },

  quickInfo: [
    {
      label: "Pendidikan Terakhir",
      value: "D3 Teknik Informatika",
      detail: "Politeknik Negeri Cilacap • IPK 3,30",
    },
    {
      label: "Bidang Minat",
      value: "Web Dev & IT Support",
      detail: "Web Apps, Web Game & Jaringan",
    },
    {
      label: "Pengalaman Kerja",
      value: "Magang & Operasional",
      detail: "IT Support, Jaringan, Logistik & Live Host",
    },
    {
      label: "Karakter Kerja",
      value: "Adaptif & Bertanggung Jawab",
      detail: "Teliti, Berpikir Analitis, dan Disiplin",
    },
  ],

  experiences: [
    {
      id: "host-etawaku",
      category: "work",
      title: "Freelance Host Live TikTok – Produk Etawaku Platinum",
      company: "PT Ethos Kreatif Indonesia (Cabang Gunung Simping, Cilacap)",
      period: "Februari 2026 – November 2026",
      roleType: "Live Streaming & Digital Marketing",
      highlight: true,
      responsibilities: [
        "Menjadi host dalam sesi live streaming TikTok untuk mempromosikan produk susu kambing Etawaku Platinum.",
        "Menyampaikan keunggulan produk secara komunikatif dan menjawab pertanyaan calon pembeli secara langsung selama sesi live.",
        "Membantu meningkatkan engagement penonton dan mendorong minat pembelian secara aktif.",
        "Mengembangkan kemampuan komunikasi publik, public speaking, dan pemasaran digital melalui media sosial.",
      ],
    },
    {
      id: "pt-sketsa",
      category: "work",
      title: "Magang IT Support & Teknisi Jaringan (Web Developer Intern)",
      company: "PT Sketsa Instrumentasi Persada",
      period: "Agustus 2025 – Desember 2025",
      roleType: "Magang Industri & Proyek Tugas Akhir",
      highlight: true,
      responsibilities: [
        "Mengikuti proyek instalasi jaringan komputer di beberapa kantor klien serta memasang perangkat Wi-Fi sebagai teknisi lapangan.",
        "Membantu menyusun dan mengembangkan website company profile perusahaan menggunakan HTML, CSS, JavaScript, dan Canva.",
        "Mengerjakan Tugas Akhir berupa Sistem Manajemen Pengajuan Proyek (SIMP-PRO) berbasis web menggunakan Laravel, MySQL, dan Tailwind CSS.",
        "Membantu pemasangan access point, crimping & penataan kabel LAN, pemeriksaan koneksi Wi-Fi, serta pemeliharaan berkala perangkat IT dan server.",
        "Membantu pemeriksaan dan perbaikan perangkat komunikasi HT (Handy Talky) serta pengelolaan dokumen dan arsip inventaris kantor.",
      ],
      note: "Pekerjaan dilakukan sebagai bagian dari program magang industri. Proyek tugas akhir SIMP-PRO dikembangkan berdasarkan analisis kebutuhan langsung di lapangan.",
    },
    {
      id: "usaha-efootball",
      category: "work",
      title: "Jasa Menjual, Membeli dan Menukar Akun Game",
      company: "Mikuwuww Store",
      period: "2024 – 2025",
      roleType: "Wirausaha Mandiri Digital",
      responsibilities: [
        "Menjalankan bisnis online independen yang berfokus pada jual-beli akun game eFootball.",
        "Mengelola pertanyaan pelanggan, negosiasi, dan transaksi digital yang aman.",
        "Membangun basis pelanggan tepercaya melalui komunikasi profesional dan layanan yang terbaik.",
        "Menerapkan strategi penetapan harga berdasarkan permintaan pasar dan nilai akun.",
      ],
    },
    {
      id: "dc-cakung",
      category: "work",
      title: "Daily Worker Gudang Shopee",
      company: "DC Cakung, Jakarta Timur",
      period: "Mei 2023 – Juli 2023",
      roleType: "Operasional Logistik",
      responsibilities: [
        "Menyortir dan memindahkan paket sesuai prosedur operasional (SOP) di dalam gudang.",
        "Membantu proses pemuatan paket untuk mendukung kelancaran distribusi harian.",
        "Bekerja sama dengan anggota tim untuk mencapai target operasional harian.",
        "Menjaga lingkungan kerja tetap bersih, tertata, dan aman.",
      ],
    },
    {
      id: "bem-pnc",
      category: "organization",
      title: "Staff Divisi Luar Kampus BEM Politeknik Negeri Cilacap",
      company: "BEM Politeknik Negeri Cilacap",
      period: "2023 – 2024",
      roleType: "Pengurus Organisasi",
      highlight: true,
      responsibilities: [
        "Menjadi pengurus aktif Divisi Luar Kampus yang menjembatani komunikasi dan kerja sama eksternal BEM PNC.",
        "Aktif berpartisipasi dalam berbagai kegiatan dan program kerja BEM PNC sebagai staff maupun koordinator acara.",
        "Berkoordinasi lintas divisi untuk mendukung kelancaran operasional dan teknis pelaksanaan agenda kemahasiswaan.",
      ],
    },
    {
      id: "bem-mor",
      category: "organization",
      title: "Ketua Kegiatan “Miracle of Ramadhan”",
      company: "BEM Politeknik Negeri Cilacap",
      period: "2024",
      roleType: "Kepemimpinan & Koordinator Acara",
      responsibilities: [
        "Memimpin perencanaan konsep, pembagian tugas panitia, dan jadwal pelaksanaan kegiatan tahunan BEM PNC.",
        "Mengkoordinasikan seluruh divisi kepanitiaan agar rangkaian acara berjalan tertib, tepat waktu, dan sesuai target.",
        "Menjaga komunikasi aktif dengan pengurus BEM, pihak kampus, dan peserta selama persiapan hingga evaluasi acara.",
      ],
    },
    {
      id: "bem-pkkmb",
      category: "organization",
      title: "Ketua Divisi Luar Kampus PKKMB PNC 2024 & Kepanitiaan Duta Kampus",
      company: "BEM Politeknik Negeri Cilacap",
      period: "2024",
      roleType: "Kepanitiaan & Logistik Acara",
      responsibilities: [
        "Memimpin Divisi Luar Kampus pada kegiatan Pengenalan Kehidupan Kampus bagi Mahasiswa Baru (PKKMB) PNC 2024.",
        "Berperan sebagai Anggota Divisi Perlengkapan (Perkab) pada kegiatan “Duta Kampus PNC 2024”.",
        "Terbiasa bekerja cepat di lapangan, mengatur kebutuhan teknis acara, serta berkolaborasi dalam tim besar.",
      ],
    },
  ],

  skills: [
    {
      title: "Web Development",
      description: "Kemampuan analisis sistem, pemrograman web, pengujian aplikasi, dan pengembangan web game interaktif pada proyek nyata.",
      skills: [
        { name: "HTML" },
        { name: "CSS" },
        { name: "JavaScript" },
        { name: "PHP" },
        { name: "Laravel" },
        { name: "MySQL" },
        { name: "React" },
        { name: "Tailwind CSS" },
        { name: "Analisis Sistem (UML, Flowchart, ERD)" },
        { name: "Black Box Testing & Skenario Uji" },
      ],
    },
    {
      title: "IT Support & Networking",
      description: "Dukungan operasional perangkat keras, instalasi jaringan kantor, pemeliharaan sistem, dan penanganan kendala teknis.",
      skills: [
        { name: "Troubleshooting Komputer & Jaringan" },
        { name: "Crimping & Penataan Kabel LAN" },
        { name: "Pemasangan Access Point & Wi-Fi" },
        { name: "Instalasi Jaringan Kantor" },
        { name: "Pemeliharaan Perangkat IT & Server" },
        { name: "Dokumentasi Teknis" },
      ],
    },
    {
      title: "Tools & Administrasi",
      description: "Alat bantu kerja produktivitas, deployment web, manajemen versi kode sumber, serta aplikasi perkantoran sehari-hari.",
      skills: [
        { name: "Microsoft Office (Word & Excel)" },
        { name: "Git & GitHub" },
        { name: "Vercel" },
        { name: "Visual Studio Code" },
        { name: "Canva" },
        { name: "Laragon" },
      ],
    },
    {
      title: "Soft Skills",
      description: "Karakter kerja dan kemampuan interpersonal yang mendukung kolaborasi dalam lingkungan kerja profesional.",
      skills: [
        { name: "Ketelitian & Kecermatan" },
        { name: "Integritas & Tanggung Jawab" },
        { name: "Komunikasi Interpersonal" },
        { name: "Berpikir Analitis" },
        { name: "Manajemen Waktu" },
        { name: "Pemecahan Masalah (Problem Solving)" },
        { name: "Kerja Sama Tim" },
      ],
    },
    {
      title: "Marketing & Komunikasi",
      description: "Pengalaman komunikasi publik, negosiasi, dan presentasi produk yang diperoleh dari berbagai kegiatan praktis.",
      skills: [
        { name: "Public Speaking" },
        { name: "Digital Marketing" },
        { name: "Komunikasi Pelanggan" },
        { name: "Presentasi Produk" },
        { name: "Interaksi Audiens Live" },
        { name: "Negosiasi Transaksi" },
      ],
    },
    {
      title: "Bahasa",
      description: "Kemampuan komunikasi lisan dan tulisan untuk kebutuhan kolaborasi kerja maupun dokumentasi teknis.",
      skills: [
        { name: "Bahasa Indonesia (Aktif)" },
        { name: "Bahasa Inggris (Dasar & Teknis)" },
      ],
    },
  ],

  projects: [
    {
      id: "simp-pro",
      title: "SIMP-PRO – Sistem Manajemen Pengajuan Proyek",
      category: "Web Application / Proyek Tugas Akhir",
      projectType: "web-app",
      description: "Aplikasi berbasis website yang dikembangkan untuk membantu pengelolaan pengajuan dan persetujuan proyek, kebutuhan material, informasi kontrak, dan pemantauan progres proyek.",
      fullDescription: "SIMP-PRO dirancang mulai dari analisis kebutuhan dan alur pengajuan proyek untuk 5 peran pengguna menggunakan Use Case, Flowchart, Activity Diagram, dan rancangan database 11 tabel (ERD). Sistem dibangun menggunakan Laravel, MySQL, dan Tailwind CSS untuk mengotomasi alur persetujuan bertahap, notifikasi WhatsApp, pengelolaan material & kontrak, dokumentasi progres, hingga ekspor laporan PDF siap cetak beserta pengujian Black Box Testing.",
      technologies: ["Laravel", "PHP", "MySQL", "Blade", "Tailwind CSS", "UML & ERD"],
      features: [
        "Analisis kebutuhan & perancangan sistem 5 peran pengguna (Use Case, Flowchart, Activity Diagram, & ERD 11 tabel).",
        "Alur pengajuan proyek dan verifikasi persetujuan bertahap (disetujui, ditolak, revisi) oleh pimpinan.",
        "Integrasi notifikasi WhatsApp untuk pembaruan status pengajuan proyek.",
        "Pengelolaan rincian kebutuhan material, anggaran, kontrak kerja, dan progres pengerjaan proyek.",
        "Ekspor laporan progres proyek dalam format PDF siap cetak.",
        "Pengujian menyeluruh berbasis Black Box Testing dan dokumentasi teknis lengkap.",
      ],
      statusBadge: "Proyek Tugas Akhir D3",
      statusNote: "Dikembangkan sebagai proyek tugas akhir akademik D3 Teknik Informatika berdasarkan observasi langsung proses bisnis perusahaan selama magang di PT Sketsa Instrumentasi Persada. Tampilan dashboard tidak dipublikasikan demi menjaga privasi data internal perusahaan.",
      // Isi URL jika sudah diunggah ke GitHub atau Hosting:
      githubUrl: "",
      demoUrl: "",
      privacyNote: "Dashboard Internal • Privasi Perusahaan",
      visualHighlights: ["5 Peran Pengguna", "11 Tabel ERD", "Notifikasi WA & PDF"],
      accentColor: "from-blue-600 to-indigo-600",
    },
    {
      id: "company-profile-sketsa",
      title: "Company Profile Website – PT Sketsa Instrumentasi Persada",
      category: "Company Website / Magang Industri",
      projectType: "web-app",
      description: "Pengembangan website company profile untuk memperkenalkan identitas profil perusahaan, lini layanan instrumentasi, dan kontak bisnis secara digital.",
      fullDescription: "Website ini dikembangkan dengan arsitektur web modern yang bersih dan responsif untuk memperkuat kehadiran digital perusahaan. Berisi informasi profil badan usaha, katalog layanan teknis, galeri proyek, serta integrasi tombol kontak langsung untuk calon klien.",
      technologies: ["HTML", "CSS", "JavaScript", "Canva (Asset Design)"],
      features: [
        "Tampilan landing page responsif dan ramah perangkat mobile.",
        "Halaman ikhtisar visi, misi, dan sejarah profil perusahaan.",
        "Bagian showcase layanan teknis instrumentasi dan solusi industri.",
        "Integrasi tautan kontak bisnis langsung ke WhatsApp dan email perusahaan.",
        "Aset visual dan banner grafis yang diselaraskan dengan identitas jenama.",
      ],
      statusBadge: "Prototipe Magang Industri",
      statusNote: "Dikerjakan selama masa magang di PT Sketsa Instrumentasi Persada. Berstatus prototipe/pengembangan internal perusahaan dan belum dideploy secara publik.",
      // Isi URL jika sudah diunggah ke GitHub atau Hosting:
      githubUrl: "",
      demoUrl: "",
      privacyNote: "Prototipe Internal • Magang Industri",
      visualHighlights: ["Responsive Landing Page", "Katalog Layanan", "Kontak Bisnis"],
      accentColor: "from-cyan-600 to-blue-600",
    },
    {
      id: "tebak-favoritku",
      title: "Tebak Favoritku",
      category: "Web Game Interaktif",
      projectType: "web-game",
      description: "Game kuis interaktif Party Edition dari Mikuwuww Games untuk menebak berbagai hal favorit secara seru, dapat langsung dimainkan melalui browser di mobile maupun desktop.",
      fullDescription: "Tebak Favoritku: Party Edition adalah proyek web game interaktif (bagian dari Mikuwuww Games) yang dirancang untuk menghadirkan pengalaman bermain kuis tebak-tebakan preferensi secara seru bersama teman maupun pasangan. Dibangun dengan antarmuka ceria, responsif, dan ringan agar dapat dimainkan langsung di browser tanpa instalasi tambahan, serta dideploy secara publik di Vercel.",
      technologies: ["JavaScript", "HTML & CSS", "Interactive UI", "Vercel"],
      features: [
        "Permainan kuis tebak favorit interaktif (Party Edition) langsung di browser.",
        "Desain antarmuka ceria, ringan, dan responsif untuk smartphone maupun desktop.",
        "Alur permainan interaktif untuk menguji seberapa kenal pemain terhadap preferensi favorit.",
        "Tersedia secara publik melalui deployment di Vercel dengan akses cepat.",
      ],
      statusBadge: "Live di Vercel",
      statusNote: "Proyek web game mandiri (Mikuwuww Games) yang sudah dipublikasikan secara online melalui Vercel dan dapat langsung dimainkan melalui tombol Mainkan Game.",
      githubUrl: "",
      demoUrl: "https://tebakfavoritku.vercel.app/",
      demoLabel: "Mainkan Game",
      imageBanner: "/projects/tebak-favoritku.jpg",
      accentColor: "from-pink-500 via-rose-500 to-orange-400",
    },
    {
      id: "love-ladders-truth-or-dare",
      title: "Love Ladders: Truth or Dare",
      category: "Web Game Interaktif",
      projectType: "web-game",
      description: "Game papan ular tangga bertema romantis dari Mikuwuww Games yang dipadukan dengan tantangan Truth or Dare interaktif, langsung dimainkan dari browser.",
      fullDescription: "Love Ladders: Truth or Dare merupakan proyek web game interaktif (bagian dari Mikuwuww Games) yang menggabungkan keseruan permainan papan ular tangga klasik dengan tantangan Truth or Dare. Dirancang dengan ilustrasi visual bertema romantis, alur giliran yang jelas, serta antarmuka responsif di berbagai perangkat dan telah dideploy secara publik di Vercel.",
      technologies: ["JavaScript", "HTML & CSS", "Game Logic", "Vercel"],
      features: [
        "Perpaduan mekanisme permainan papan ular tangga dengan tantangan Truth or Dare.",
        "Gameplay berbasis browser yang langsung dapat dimainkan tanpa perlu unduh aplikasi.",
        "Tampilan visual pastel tematik dan responsif untuk layar smartphone maupun desktop.",
        "Dideploy secara publik di Vercel sehingga mudah dibagikan dan diakses kapan saja.",
      ],
      statusBadge: "Live di Vercel",
      statusNote: "Proyek web game mandiri (Mikuwuww Games) yang sudah dipublikasikan secara online melalui Vercel dan dapat langsung dimainkan melalui tombol Mainkan Game.",
      githubUrl: "",
      demoUrl: "https://love-ladders-truth-or-dare.vercel.app/",
      demoLabel: "Mainkan Game",
      imageBanner: "/projects/love-ladders.jpg",
      accentColor: "from-rose-500 to-pink-500",
    },
  ],

  education: [
    {
      id: "pnc",
      institution: "Politeknik Negeri Cilacap",
      program: "D3 Teknik Informatika",
      period: "2023 – 2026",
      gpa: "IPK 3,30 / 4,00",
      degreeType: "Pendidikan Tinggi Vokasi",
      location: "Cilacap, Jawa Tengah",
      description: "Mempelajari pengembangan aplikasi berbasis web, analisis & perancangan sistem, basis data, pengujian perangkat lunak, serta jaringan komputer. Menyelesaikan Tugas Akhir berjudul SIMP-PRO: Sistem Manajemen Pengajuan Proyek pada PT Sketsa Instrumentasi Persada.",
      iconType: "college",
      logo: "/logo-pnc.png",
      highlights: [
        "IPK 3,30 / 4,00 — Lulusan D3 Teknik Informatika",
        "Pengembangan Web, Basis Data & Analisis Sistem (Laravel, MySQL, UML/ERD)",
        "Tugas Akhir Berbasis Website: SIMP-PRO (PT Sketsa Instrumentasi Persada)",
      ],
    },
    {
      id: "smk",
      institution: "SMK Dinamika Pembangunan 1 Jakarta",
      program: "Teknik Instalasi Tenaga Listrik",
      period: "2020 – 2023",
      degreeType: "Pendidikan Menengah Kejuruan",
      location: "Jakarta Timur, DKI Jakarta",
      description: "Mempelajari instalasi listrik, kelistrikan dasar, serta penerapan keselamatan kerja. Memiliki pengalaman praktik dalam pemasangan dan pemeliharaan instalasi listrik dasar.",
      iconType: "school",
      logo: "/logo-smk-dp1.png",
      highlights: [
        "Instalasi Tenaga & Penerangan Bangunan",
        "Perakitan Panel Kontrol & Distribusi Listrik",
        "Standar Prosedur Keselamatan Kerja (K3)",
      ],
    },
  ],
};
