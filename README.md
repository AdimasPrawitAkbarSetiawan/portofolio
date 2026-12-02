# Portofolio Profesional - Adimas Prawit Akbar Setiawan

Website portofolio profesional untuk personal branding dan melamar pekerjaan di bidang **Junior Web Developer**, **IT Support**, dan **Networking Support**.

Dibangun dengan arsitektur modern, performa tinggi, tampilan dark mode elegan (dengan toggle light mode), tipografi tajam, dan struktur data terpusat (*Single Source of Truth*) yang memudahkan kustomisasi data kapan saja.

---

## 🚀 Fitur Utama Website

1. **Desain Modern & Premium**:
   - Skema warna Dark Navy dengan aksen Electric Blue Gradient.
   - Pilihan tema: **Dark Mode** (utama) & **Light Mode** yang tersimpan di memori browser (*localStorage*).
   - Efek *glassmorphism*, aksen *glow*, dan pola *tech-grid*.
   - Responsive di seluruh ukuran layar (Desktop, Tablet, & Smartphone) dengan navigasi Hamburger Menu.

2. **Struktur Halaman Lengkap**:
   - **Hero Section**: Headline profesional, status ketersediaan kerja, ringkasan profil, dan tombol CTA.
   - **About Me**: Latar belakang D3 Teknik Informatika PNC, pengalaman rekayasa perangkat lunak, IT support, dan karakter kerja (adaptif, bertanggung jawab, teliti).
   - **Experience Timeline**: Rekam jejak sebagai Host Live TikTok Etawaku Platinum, magang di PT Sketsa Instrumentasi Persada, wirausaha Mikuwuww Store (eFootball), Daily Worker DC Cakung, hingga Staff BEM PNC.
   - **Skills Section**: Kategori Web Development, IT Support & Networking, Tools & Administrasi, Soft Skills, serta Marketing & Komunikasi (tanpa persentase manipulatif).
   - **Projects Showcase**: Filter kategori (*Web Application* & *Web Game*) yang menampilkan SIMP-PRO (Tugas Akhir Laravel), Company Profile PT Sketsa (Prototipe Magang), serta 2 proyek web game interaktif live di Vercel (**Tebak Favoritku** & **Love Ladders: Truth or Dare**) lengkap dengan modal detail dan tombol **Mainkan Game**.
   - **Education**: Politeknik Negeri Cilacap (D3 Teknik Informatika) dan SMK (Teknik Instalasi Tenaga Listrik).
   - **Contact Section**: Tombol interaktif Salin Email dengan notifikasi instan, tombol WhatsApp langsung, serta formulir pengiriman pesan langsung via email client.

3. **Struktur Data Terpusat**:
   - Seluruh data identitas, kontak, pengalaman, skill, dan proyek tersimpan di satu file: `src/data/portfolioData.ts`. Anda tidak perlu mengedit kode HTML/JSX satu per satu.

---

## 🛠️ Teknologi yang Digunakan

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: Google Fonts (*Plus Jakarta Sans* & *JetBrains Mono*)

---

## 💻 Panduan Menjalankan Proyek

### 1. Prasyarat
Pastikan komputer Anda sudah terinstal:
- [Node.js](https://nodejs.org/) (versi 20+ atau 22+)
- NPM

### 2. Instalasi Dependensi
Buka terminal pada direktori proyek (`c:\laragon\www\portofolio_adimas`), lalu jalankan:
```bash
npm install
```

### 3. Menjalankan Server Development
Untuk menjalankan website di browser secara lokal:
```bash
npm run dev
```
Setelah server berjalan, buka browser dan akses alamat yang muncul di terminal (biasanya `http://localhost:5173/`).

---

## ⚙️ Panduan Mengedit & Menyesuaikan Data

Seluruh data portofolio diatur melalui file:
📂 **`src/data/portfolioData.ts`**

### A. Cara Mengganti Foto Profil
1. Siapkan foto formal/profesional Anda dalam format `.jpg` atau `.png`.
2. Simpan file foto tersebut ke dalam folder:
   ```text
   public/profile.jpg
   ```
3. Buka file `src/data/portfolioData.ts`, cari baris `profilePhoto` dan ubah nilainya menjadi:
   ```typescript
   profilePhoto: "/profile.jpg",
   ```
*(Jika file foto belum diletakkan, website akan otomatis menampilkan avatar siluet developer futuristik default).*

---

### B. Cara Memasukkan File CV (PDF)
1. Simpan dokumen CV resmi Anda yang sudah berformat PDF ke dalam folder:
   ```text
   public/cv-adimas-akbar.pdf
   ```
2. Tombol **"Download CV"** pada Navbar dan Hero section akan langsung mengunduh file PDF tersebut.

---

### C. Cara Mengganti Nomor WhatsApp & Email
Buka file `src/data/portfolioData.ts`, lalu ubah bagian `contact`:
```typescript
contact: {
  // Ganti dengan email aktif Anda
  email: "adimasakbar.dev@gmail.com",
  emailDisplay: "adimasakbar.dev@gmail.com",

  // Format nomor WhatsApp internasional tanpa tanda '+' dan tanpa spasi (cth: 628xxxxxxxxxx)
  phoneWhatsApp: "6281234567890",
  phoneDisplay: "+62 812-3456-7890",

  // Link media sosial profesional
  linkedInUrl: "https://www.linkedin.com/in/username-anda",
  gitHubUrl: "https://github.com/username-anda",
  workingHours: "Senin – Jumat, 08:00 – 17:00 WIB",
},
```

---

### D. Cara Mengisi Link GitHub & Demo Proyek
Buka `src/data/portfolioData.ts`, cari objek proyek yang ingin diupdate pada array `projects`:
```typescript
{
  id: "simp-pro",
  title: "SIMP-PRO – Sistem Manajemen Pengajuan Proyek",
  // ...
  // Isi link jika sudah diunggah, atau biarkan string kosong "" jika belum:
  githubUrl: "https://github.com/username-anda/simp-pro",
  demoUrl: "https://simp-pro.yourdomain.com",
}
```
> **Catatan:** Tombol GitHub dan Demo hanya akan muncul di website jika tautan telah diisi. Jika dibiarkan `""`, tombol tidak akan tampil sehingga menjaga kejujuran informasi portofolio Anda.

---

### E. Cara Menambah / Mengubah Pengalaman & Keterampilan
- **Pengalaman Kerja**: Tambahkan atau edit item pada array `experiences` di `src/data/portfolioData.ts`.
- **Keterampilan**: Tambahkan atau kurangi nama skill pada array `skills` di `src/data/portfolioData.ts`.

---

## 📦 Build untuk Deployment (Hosting)

Ketika Anda siap untuk mempublikasikan website ini ke platform hosting gratis seperti **Vercel**, **Netlify**, atau **GitHub Pages**:

1. Jalankan perintah kompilasi produksi:
   ```bash
   npm run build
   ```
2. Hasil build akan tersimpan di dalam folder `dist/`.
3. Anda dapat mengunggah folder `dist/` ke penyedia hosting statis pilihan Anda.

---

## 👨‍💻 Hak Cipta & Lisensi
Dibuat untuk **Adimas Prawit Akbar Setiawan** sebagai representasi personal branding profesional di bidang teknologi informasi.
