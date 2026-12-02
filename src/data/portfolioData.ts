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
  accentColor?: string;
}

export interface ExperienceItem {
  id: string;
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
    headline: "Fresh Graduate in Informatics Engineering | Web Developer | IT Support",
    subHeadline: "Lulusan D3 Teknik Informatika Politeknik Negeri Cilacap",
    bio: "Lulusan D3 Teknik Informatika Politeknik Negeri Cilacap yang memiliki minat besar pada industri dan teknologi, namun tidak menutup diri pada bidang industri lainnya. Berpengalaman dalam organisasi dan turut berperan aktif di berbagai kegiatan positif. Terampil dalam komunikasi, kepemimpinan, percaya diri, jujur serta loyal dan siap berkontribusi untuk pertumbuhan perusahaan.",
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
      detail: "Politeknik Negeri Cilacap",
    },
    {
      label: "Bidang Minat",
      value: "Web Dev & IT Support",
      detail: "Web Apps, Web Game & Jaringan",
    },
    {
      label: "Pengalaman Kerja",
      value: "Magang & Operasional",
      detail: "IT Industry, Logistik & Wirausaha",
    },
    {
      label: "Karakter Kerja",
      value: "Adaptif & Bertanggung Jawab",
      detail: "Teliti, Disiplin, dan Mau Belajar",
    },
  ],

  experiences: [
    {
      id: "host-etawaku",
      title: "Host Live Tiktok Produk Etawaku Platinum",
      company: "PT Ethos Kreatif Indonesia (Cabang Gunung Simping Cilacap)",
      period: "Februari 2026 – Sekarang",
      roleType: "Live Streaming & Digital Marketing",
      highlight: true,
      responsibilities: [
        "Menjadi host dalam sesi live streaming TikTok untuk mempromosikan produk susu kambing Etawaku.",
        "Berinteraksi secara langsung dengan penonton serta menjawab pertanyaan terkait produk.",
        "Membantu meningkatkan engagement dan mendorong minat pembelian selama sesi live.",
        "Mengembangkan kemampuan komunikasi, public speaking, dan pemasaran melalui media sosial.",
      ],
    },
    {
      id: "pt-sketsa",
      title: "Web Developer Intern / IT Support Intern",
      company: "PT Sketsa Instrumentasi Persada",
      period: "18 Agustus 2025 – 15 Desember 2025",
      roleType: "Magang Industri & Proyek Tugas Akhir",
      highlight: true,
      responsibilities: [
        "Mengembangkan website company profile menggunakan HTML, CSS, dan JavaScript.",
        "Mengerjakan tugas akhir berupa Sistem Manajemen Pengajuan Proyek (SIMP-PRO) berbasis website menggunakan Laravel, PHP, dan MySQL.",
        "Membantu pengelolaan dokumen, data administrasi, data inventaris, dan arsip proyek perusahaan.",
        "Membantu pemasangan access point, pemeriksaan koneksi Wi-Fi, penataan kabel jaringan, serta pemeliharaan berkala perangkat dan server.",
        "Membantu pemeriksaan dan perbaikan perangkat komunikasi HT (Handy Talky).",
        "Membuat materi desain company profile menggunakan Canva untuk kebutuhan visual perusahaan.",
        "Mendukung kelancaran kegiatan administrasi dan operasional kantor sehari-hari.",
      ],
      note: "Pekerjaan dilakukan sebagai bagian dari program magang industri. Proyek tugas akhir dikembangkan sebagai proyek akademik berdasarkan observasi langsung di lapangan.",
    },
    {
      id: "usaha-efootball",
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
      title: "Daily Worker",
      company: "DC Cakung, Jakarta Timur",
      period: "Mei 2023 – Juli 2023",
      roleType: "Operasional Logistik",
      responsibilities: [
        "Menyortir paket sesuai dengan prosedur operasional.",
        "Membantu proses pemuatan dan pemindahan paket di dalam gudang.",
        "Bekerja sama dengan anggota tim untuk mencapai target operasional harian.",
        "Menjaga lingkungan kerja tetap bersih, tertata, dan aman.",
      ],
    },
    {
      id: "bem-pnc",
      title: "Staff BEM Politeknik Negeri Cilacap",
      company: "BEM Politeknik Negeri Cilacap",
      period: "2023 – 2024",
      roleType: "Aktivitas Organisasi Mahasiswa",
      responsibilities: [
        "Ketua Kegiatan “MIRACLE OF RAMADHAN” yang merupakan kegiatan tahunan BEM PNC.",
        "Ketua Divisi Luar Kampus pada kegiatan PKKMB PNC 2024.",
        "Anggota Divisi Perkab pada kegiatan “DUTA KAMPUS PNC 2024”.",
      ],
    },
  ],

  skills: [
    {
      title: "Web Development",
      description: "Kemampuan pemrograman web front-end, back-end, dan game web interaktif yang telah dipelajari serta diimplementasikan pada proyek nyata.",
      skills: [
        { name: "HTML" },
        { name: "CSS" },
        { name: "JavaScript" },
        { name: "PHP" },
        { name: "Laravel" },
        { name: "MySQL" },
        { name: "React" },
        { name: "Tailwind CSS" },
        { name: "Bootstrap" },
      ],
    },
    {
      title: "IT Support & Networking",
      description: "Dukungan operasional perangkat keras, jaringan lokal, pemeliharaan sistem, dan penanganan kendala teknis.",
      skills: [
        { name: "Troubleshooting Komputer & Jaringan" },
        { name: "Konfigurasi & Tes Wi-Fi" },
        { name: "Pemasangan Access Point" },
        { name: "Penataan & Pemasangan Kabel LAN" },
        { name: "Pemeliharaan Perangkat IT & Server" },
        { name: "Dasar Pengelolaan Database" },
      ],
    },
    {
      title: "Tools & Administrasi",
      description: "Alat bantu kerja produktivitas, deployment web, manajemen versi kode sumber, serta aplikasi perkantoran sehari-hari.",
      skills: [
        { name: "Git & GitHub" },
        { name: "Vercel" },
        { name: "Visual Studio Code" },
        { name: "Microsoft Word" },
        { name: "Microsoft Excel" },
        { name: "Canva" },
        { name: "Laragon" },
      ],
    },
    {
      title: "Soft Skills",
      description: "Karakter kerja dan kemampuan interpersonal yang mendukung kolaborasi dalam lingkungan kerja profesional.",
      skills: [
        { name: "Komunikasi Interpersonal" },
        { name: "Kerja Sama Tim" },
        { name: "Adaptabilitas Cepat" },
        { name: "Manajemen Waktu" },
        { name: "Pemecahan Masalah (Problem Solving)" },
        { name: "Ketelitian Data" },
        { name: "Disiplin & Tanggung Jawab" },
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
  ],

  projects: [
    {
      id: "simp-pro",
      title: "SIMP-PRO – Sistem Manajemen Pengajuan Proyek",
      category: "Web Application / Proyek Tugas Akhir",
      projectType: "web-app",
      description: "Aplikasi berbasis website yang dikembangkan untuk membantu pengelolaan pengajuan dan persetujuan proyek, kebutuhan material, informasi kontrak, dan pemantauan progres proyek.",
      fullDescription: "SIMP-PRO dirancang untuk mengotomasi alur administrasi proyek mulai dari drafting oleh tim marketing, evaluasi kelayakan anggaran, hingga persetujuan bertingkat oleh pimpinan (owner). Sistem ini mencakup kontrol hak akses pengguna, pencatatan log progres pengerjaan di lapangan, hingga pembuatan laporan berkala dalam format PDF siap cetak.",
      technologies: ["Laravel", "PHP", "MySQL", "Blade", "Tailwind CSS", "JavaScript"],
      features: [
        "Pengajuan konsep dan spesifikasi proyek baru oleh marketing.",
        "Alur verifikasi keputusan persetujuan, penolakan, dan permintaan revisi oleh owner.",
        "Pengelolaan rincian kebutuhan material dan kalkulasi anggaran proyek.",
        "Pencatatan informasi kontrak kerja dan status persetujuan klien.",
        "Dokumentasi tahapan progres dan histori pengerjaan proyek.",
        "Sistem hak akses bertingkat berbasis peran pengguna (Role-Based Access Control).",
        "Ekspor laporan komprehensif progres proyek dalam format dokumen PDF.",
      ],
      statusBadge: "Proyek Tugas Akhir D3",
      statusNote: "Dikembangkan sebagai proyek tugas akhir akademik D3 Teknik Informatika berdasarkan observasi langsung proses bisnis perusahaan selama magang di PT Sketsa Instrumentasi Persada.",
      // Isi URL jika sudah diunggah ke GitHub atau Hosting:
      githubUrl: "",
      demoUrl: "",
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
      accentColor: "from-cyan-600 to-blue-600",
    },
    {
      id: "tebak-favoritku",
      title: "Tebak Favoritku",
      category: "Web Game Interaktif",
      projectType: "web-game",
      description: "Game kuis interaktif berbasis web untuk menebak berbagai hal favorit secara seru dan ringan, dapat langsung dimainkan melalui browser di perangkat mobile maupun desktop.",
      fullDescription: "Tebak Favoritku adalah proyek web game interaktif yang dirancang untuk menghadirkan pengalaman bermain kuis tebak-tebakan preferensi secara seru bersama teman maupun pasangan. Dibangun dengan fokus pada antarmuka yang responsif, navigasi intuitif, serta pengalaman bermain langsung di browser tanpa perlu instalasi aplikasi tambahan.",
      technologies: ["JavaScript", "HTML & CSS", "Interactive UI", "Vercel"],
      features: [
        "Permainan kuis tebak favorit interaktif yang dapat langsung dimainkan di browser.",
        "Desain antarmuka yang ringan, modern, dan responsif untuk mobile maupun desktop.",
        "Alur permainan interaktif untuk menguji seberapa kenal pemain terhadap preferensi favorit.",
        "Tersedia secara publik melalui deployment di Vercel dengan akses cepat.",
      ],
      statusBadge: "Live di Vercel",
      statusNote: "Proyek web game mandiri yang sudah dipublikasikan secara online melalui Vercel dan dapat langsung dicoba melalui tombol Mainkan Game.",
      githubUrl: "",
      demoUrl: "https://tebakfavoritku.vercel.app/",
      demoLabel: "Mainkan Game",
      accentColor: "from-violet-600 to-fuchsia-500",
    },
    {
      id: "love-ladders-truth-or-dare",
      title: "Love Ladders: Truth or Dare",
      category: "Web Game Interaktif",
      projectType: "web-game",
      description: "Game papan ular tangga berbasis web yang dipadukan dengan tantangan Truth or Dare interaktif, dirancang agar seru dimainkan bersama langsung dari browser.",
      fullDescription: "Love Ladders: Truth or Dare merupakan proyek web game yang menggabungkan keseruan permainan papan ular tangga dengan elemen interaktif Truth or Dare. Dirancang dengan tampilan visual yang menarik, alur giliran yang jelas, serta antarmuka responsif agar nyaman dimainkan di berbagai perangkat dan telah dideploy secara publik di Vercel.",
      technologies: ["JavaScript", "HTML & CSS", "Game Logic", "Vercel"],
      features: [
        "Perpaduan mekanisme permainan papan ular tangga dengan tantangan Truth or Dare.",
        "Gameplay berbasis browser yang langsung dapat dimainkan tanpa perlu unduh aplikasi.",
        "Tampilan visual tematik dan responsif untuk layar smartphone maupun desktop.",
        "Dideploy secara publik di Vercel sehingga mudah dibagikan dan diakses kapan saja.",
      ],
      statusBadge: "Live di Vercel",
      statusNote: "Proyek web game mandiri yang sudah dipublikasikan secara online melalui Vercel dan dapat langsung dicoba melalui tombol Mainkan Game.",
      githubUrl: "",
      demoUrl: "https://love-ladders-truth-or-dare.vercel.app/",
      demoLabel: "Mainkan Game",
      accentColor: "from-rose-500 to-pink-500",
    },
  ],

  education: [
    {
      id: "pnc",
      institution: "Politeknik Negeri Cilacap",
      program: "D3 Teknik Informatika",
      period: "2023 – 2026",
      degreeType: "Pendidikan Tinggi Vokasi",
      location: "Cilacap, Jawa Tengah",
      description: "Mempelajari pengembangan aplikasi berbasis web, pemrograman, basis data, dan rekayasa perangkat lunak. Mengembangkan sistem manajemen berbasis Laravel dan MySQL sebagai bagian dari proyek akademik dan Tugas Akhir dengan judul Sistem Manajemen Pengajuan Proyek pada PT SKETSA INSTRUMENTASI PERSADA.",
      iconType: "college",
      logo: "/logo-pnc.png",
      highlights: [
        "Pengembangan Web & Basis Data (PHP, Laravel, MySQL)",
        "Jaringan Komputer & Pemeliharaan Sistem IT",
        "Tugas Akhir Berbasis Website: SIMP-PRO",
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
