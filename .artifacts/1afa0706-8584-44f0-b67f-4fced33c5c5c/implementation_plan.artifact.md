# Implementation Plan - Space-Themed Single-Page Portfolio

Membangun ulang website portofolio pribadi Mochamad Ardiansyah menjadi aplikasi *Single Page, Multi-Section* interaktif bertema **Luar Angkasa Gelap (Deep Space)** dengan efek **Glassmorphism**, bintang berpijar, meteor melintas, petir *electric lightning* pada loading screen, efek Spider-Man mask reveal pada foto profil, player Spotify, tab portofolio, dan form komentar interaktif (dengan fallback lokal & integrasi Supabase).

---

## User Review Required

> [!IMPORTANT]
> **Data Pengguna & Media:**
> - Data identitas seperti Nama (*Mochamad Ardiansyah*), Role (*UI/UX Designer & Frontend Developer*), Pendidikan, Pengalaman, Proyek (*Becek Coffee Directory & FinPay*), serta Kontak (WA: `085771558893`, Email: `ardiijpg7@gmail.com`, IG: `@ardikennedy_`, GitHub: `ardikennedyy`) akan diambil dari data yang sudah ada di repository.
> - Foto profil akan menggunakan `github-profile.jpg`. Untuk efek Spider-Man mask reveal, kami akan membuat overlay ilustrasi mask/suit Spider-Man secara CSS & SVG/canvas agar transisi sweep clip-path berjalan mulus di atas foto profil Anda.

> [!NOTE]
> **Fitur Komentar & Supabase:**
> - Form komentar dirancang agar dapat terhubung dengan Supabase apabila `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` dikonfigurasi di file `.env`.
> - Jika kredensial Supabase belum diisi, form komentar akan berjalan otomatis menggunakan **LocalStorage** dengan data mock awal yang interaktif sehingga tetap dapat langsung diuji secara instan.

---

## Proposed Changes

Semua file dikembangkan di dalam sub-folder project React + Vite: `mochamad-ardiansyah-portfolio`.

### 1. Data & Configuration Layer

#### [NEW] [portfolioConfig.js](file:///C:/SEMESTER%205/PEMROGRAMAN%20MOBILE/web%20portofolio/mochamad-ardiansyah-portfolio/src/data/portfolioConfig.js)
- File konfigurasi terpusat memuat seluruh data diri:
  - Profile Info (Nama, Title, Bio, Sosial Media, Kontak)
  - Spotify Playlist & Track List
  - Education History (Universitas, SMK)
  - Experience History (Eksplorasi UI/UX, Frontend UI, Panitia/Komunitas)
  - Stats (Projects, Certificates, Awards)
  - Projects, Certificates, Awards, & Tech Stack List
  - Configuration Supabase (URL & Key placeholder)

---

### 2. Styling & Animation Infrastructure

#### [MODIFY] [vite.config.js](file:///C:/SEMESTER%205/PEMROGRAMAN%20MOBILE/web%20portofolio/mochamad-ardiansyah-portfolio/vite.config.js)
- Mengonfigurasi `@tailwindcss/vite` plugin agar Tailwind v4 berjalan optimal.

#### [MODIFY] [src/styles.css](file:///C:/SEMESTER%205/PEMROGRAMAN%20MOBILE/web%20portofolio/mochamad-ardiansyah-portfolio/src/styles.css)
- Menambahkan kustomisasi Tailwind CSS, utility classes glassmorphism (`glass-card`, `glass-pill`, `glow-effect`, `deep-space-glow`), styling scrollbar tipis biru, dan keyframe animasi (lightning canvas, shimmer, spider-man clip-path sweep).

---

### 3. Core Components

#### [NEW] [SpaceBackground.jsx](file:///C:/SEMESTER%205/PEMROGRAMAN%20MOBILE/web%20portofolio/mochamad-ardiansyah-portfolio/src/components/SpaceBackground.jsx)
- Komponen Canvas interaktif ringan yang merender:
  - Ribuan bintang kecil berpijar (*twinkling stars*).
  - Vertical deep blue glow gradient di bagian atas/samping.
  - Shooting stars (meteor/bintang jatuh) diagonal yang melintas secara acak.
  - Mendukung `prefers-reduced-motion`.

#### [NEW] [LoadingScreen.jsx](file:///C:/SEMESTER%205/PEMROGRAMAN%20MOBILE/web%20portofolio/mochamad-ardiansyah-portfolio/src/components/LoadingScreen.jsx)
- Loading screen 4 detik bertema angkasa:
  - Animasi canvas petir biru-putih electric lightning zigzag dari kiri ke tengah.
  - Teks *"Welcome To My"* dan *"Portofolio Website"*.
  - Real-time Progress Bar (0% hingga 100%) dengan label "Loading".
  - Smooth fade-out setelah selesai 100%.

#### [NEW] [Navbar.jsx](file:///C:/SEMESTER%205/PEMROGRAMAN%20MOBILE/web%20portofolio/mochamad-ardiansyah-portfolio/src/components/Navbar.jsx)
- Fixed pill navbar glassmorphism di atas tengah dengan border biru bercahaya.
- Links: Home, About, Portfolio, Contact.
- Floating indicator active pill + chat bubble badge kecil berwarna putih dengan 2 titik di atas tab aktif (menggunakan Framer Motion `layoutId`).
- Integrasi ScrollSpy (deteksi otomatis active section berdasarkan scroll position).

#### [NEW] [HeroSection.jsx](file:///C:/SEMESTER%205/PEMROGRAMAN%20MOBILE/web%20portofolio/mochamad-ardiansyah-portfolio/src/components/HeroSection.jsx)
- Left: Heading *"Turning Ideas Into Reality"* dengan gradasi warna, typewriter effect role *"UI/UX Designer & Frontend Developer"*, deskripsi diri, CTA Buttons (*Projects*, *Contact Me*), & baris *"FIND ME"* sosial media icons.
- Right: Dark Spotify Music Player Card ("Daily Rotation"), cover album, controls (Play, Prev, Next, Save), preview tracks list bernomor lengkap durasi.

#### [NEW] [AboutSection.jsx](file:///C:/SEMESTER%205/PEMROGRAMAN%20MOBILE/web%20portofolio/mochamad-ardiansyah-portfolio/src/components/AboutSection.jsx)
- Header dengan ikon planet/bulan abu-abu.
- Left: Teks "Hi, I'm Mochamad Ardiansyah" gradasi + tombol "View Resume".
- Center: Photo Spider-Man mask reveal effect (animasi sweep clip-path 5 detik melintas secara kontinyu mengganti foto asli menjadi kostum Spider-Man bercahaya).
- Right: Deskripsi diri + tombol "View Projects".
- Sub-components:
  - **Education & Experience list**: Scrollable glass cards dengan logo institusi.
  - **Stat Cards**: 3 Glass cards shimmer diagonal dengan count-up animation (`6 PROJECTS`, `5 CERTIFICATES`, `4 AWARDS`).

#### [NEW] [PortfolioSection.jsx](file:///C:/SEMESTER%205/PEMROGRAMAN%20MOBILE/web%20portofolio/mochamad-ardiansyah-portfolio/src/components/PortfolioSection.jsx)
- Heading "Portofolio" + Tab bar glass (Projects, Certificates, Awards, Tech Stack) dengan animasi tab indicator.
- Grid Content per-Tab:
  - **Projects**: Grid 3 kolom dengan hover glow & lift effect (Becek Coffee, FinPay, Healthcare AI Platform, dll).
  - **Certificates**: Grid 3 kolom thumbnail sertifikat + Lightbox modal saat diklik.
  - **Awards**: Grid 3 kolom piagam penghargaan + Lightbox modal.
  - **Tech Stack**: Grid ikon teknologi (React, Node JS, Tailwind, Supabase, MySQL, Figma, Flutter, Vercel) dengan hover elevation & glow.

#### [NEW] [ContactSection.jsx](file:///C:/SEMESTER%205/PEMROGRAMAN%20MOBILE/web%20portofolio/mochamad-ardiansyah-portfolio/src/components/ContactSection.jsx)
- Grid 2 Glass Card:
  - Card 1: Form "Hubungi Saya" (Nama, Email, Pesan) + Direct Contact Buttons (WhatsApp, Email, IG) & Find Me buttons (LinkedIn, Instagram).
  - Card 2: Form "Komentar" (Nama, Textarea, Avatar Uploader, Tombol Kirim) + Scrollable Real-time Comment List.
- Mengirim komentar ke Supabase (jika env tersedia) atau LocalStorage (fallback lokal instan).

#### [MODIFY] [App.jsx](file:///C:/SEMESTER%205/PEMROGRAMAN%20MOBILE/web%20portofolio/mochamad-ardiansyah-portfolio/src/App.jsx)
- Mengintegrasikan LoadingScreen, SpaceBackground, Navbar, Hero, About, Portfolio, Contact, dan Footer.

---

### 4. Deployment & Documentation

#### [NEW] [VERCEL_DEPLOY.md](file:///C:/SEMESTER%205/PEMROGRAMAN%20MOBILE/web%20portofolio/mochamad-ardiansyah-portfolio/VERCEL_DEPLOY.md)
- Panduan komprehensif langkah demi langkah deploy ke Vercel (GitHub integration / Vercel CLI), konfigurasi environment variable Supabase, serta Meta SEO setup.

---

## Verification Plan

### Automated Tests & Code Quality
- Jalankan build Vite `npm run build` di folder `mochamad-ardiansyah-portfolio` untuk memastikan tidak ada kesalahan TypeScript/JSX maupun CSS build error.

### Manual Verification
1. **Loading Screen**: Pastikan efek petir zigzag canvas & progress bar 0-100% muncul ~4 detik sebelum fade out.
2. **Space Background**: Verifikasi canvas render ribuan bintang dan meteor melintas diagonal.
3. **Navbar & ScrollSpy**: Verifikasi smooth scroll saat menu diklik dan pergeseran ikon chat bubble di atas menu aktif saat scroll.
4. **Hero & Spotify Player**: Pastikan typewriter berkedip dan player Spotify merender daftar lagu.
5. **About & Spider-Man Reveal**: Pastikan animasi clip-path mask sweep pada foto profil berganti menjadi Spider-Man secara halus.
6. **Education & Experience Scrollable**: Verifikasi scrollbar tipis biru pada kolom pendidikan dan pengalaman.
7. **Stat Cards & Portfolio Tabs**: Uji pergantian tab Projects, Certificates, Awards, Tech Stack dan modal Lightbox.
8. **Contact & Komentar**: Uji pengiriman komentar dan pastikan daftar komentar bertambah secara real-time.
