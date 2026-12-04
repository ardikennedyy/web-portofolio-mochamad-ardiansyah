# Cara Deploy Web Portofolio ke Vercel 🚀

Aplikasi portofolio ini dibangun menggunakan **React + Vite + Tailwind CSS + Framer Motion** dan siap untuk dideploy ke [Vercel](https://vercel.com).

---

## 📋 Fitur Utama Website
1. **Loading Screen Electric Lightning Space** (~4 detik) dengan progress bar 0-100% real-time.
2. **Deep Space Background Canvas** dengan bintang berpijar dan shooting stars (meteor) diagonal.
3. **Pill Floating Glass Navbar** dengan badge chat bubble 2-titik yang bergeser mengikuti active menu dan ScrollSpy.
4. **Hero Section** dengan typewriter role, deskripsi, CTA, sosmed FIND ME, dan Spotify Dark Music Player.
5. **About Section** dengan Spider-Man mask reveal effect (animasi sweep clip-path), Education & Experience scrollable, dan Stat Cards shimmer.
6. **Portfolio Section** dengan tab Projects, Certificates (lightbox modal), Awards (lightbox modal), dan Tech Stack grid.
7. **Contact & Comment Section** dengan form pesan langsung dan form komentar real-time (Support Supabase & LocalStorage fallback).

---

## ⚡ Langkah Deploy ke Vercel (Gratis & Cepat)

### Opsi A: Deploy via GitHub (Direkomendasikan)
1. Commit dan push seluruh kode di repository ini ke **GitHub**:
   ```bash
   git add .
   git commit -m "Build space-themed portfolio"
   git push origin main
   ```
2. Buka [Vercel Dashboard](https://vercel.com/dashboard) dan klik **"Add New..."** > **"Project"**.
3. Hubungkan akun GitHub Anda dan pilih repository **web-portofolio**.
4. Di bagian **Build and Output Settings**:
   - Framework Preset: **Vite**
   - Root Directory: `./` (atau `./mochamad-ardiansyah-portfolio` jika dideploy dari subfolder)
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. (Opsional) Jika menggunakan **Supabase** untuk backend komentar real-time, tambahkan Environment Variables:
   - `VITE_SUPABASE_URL`: `<URL Supabase Anda>`
   - `VITE_SUPABASE_ANON_KEY`: `<Anon Key Supabase Anda>`
6. Klik tombol **"Deploy"**. Dalam hitungan detik, portofolio Anda siap diakses secara publik!

---

### Opsi B: Deploy via Vercel CLI
1. Install Vercel CLI di komputer Anda:
   ```bash
   npm i -g vercel
   ```
2. Jalankan perintah deploy di terminal root folder:
   ```bash
   vercel
   ```
3. Ikuti petunjuk di terminal (pilih default settings), lalu jalankan `vercel --prod` untuk merilis versi produksi.

---

## ⚙️ Mengganti / Mengubah Data Diri
Seluruh data identitas, link sosial media, playlist Spotify, riwayat pendidikan, pengalaman, proyek, sertifikat, dan keahlian tersimpan terpusat di satu file:
`src/data/portfolioConfig.js`

Anda dapat dengan mudah memperbarui atau menambah data proyek/sertifikat baru hanya dengan mengedit file tersebut.
