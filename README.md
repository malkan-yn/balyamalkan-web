# Balya Malkan — Personal Branding & Portfolio (`balyamalkan.my.id`)

Website personal branding & portofolio interaktif untuk **Balya Malkan** — Siswa kelas **XII PPLG 1** SMK Negeri 1 Purwokerto, Programmer Pameran Pembuatan Game Sekolah, anggota forum ketua ekstrakurikuler **GENAKSI**, Divisi Perlengkapan **PMR Wira Unit**, Ketua **Basketball Smecone** periode 2025/2026, serta penggiat pendakian gunung (**Puncak Sindoro 3.153 MDPL**).

## Tech Stack
- **Vite + React + TypeScript (strict)**
- **Tailwind CSS**
- **Framer Motion** & **GSAP + ScrollTrigger** & **Lenis**
- **Output Statis** (`dist/`) siap deploy ke **Vercel** (`vercel.json` SPA fallback disertakan)

---

## 1. Cara Menjalankan Lokal

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

---

## 2. Struktur Data & Foto (`src/data/` & `public/images/`)

Seluruh konten terpisah di `src/data/`:
- `src/data/profile.ts`: Profil, 4 tab spotlight interaktif di Hero, 4 tab bio di About, email, profil Dicoding, link sosial media.
- `src/data/certificates.ts`: Sumber data tunggal sertifikat **Dicoding Indonesia** (`// TODO: ganti` dengan sertifikat resmi milik kamu).
- `src/data/skills.ts`: Bento tech stack (`Web`, `Game`, `Tools`).
- `src/data/projects.ts`: Karya proyek termasuk pengalaman sebagai programmer di pameran pembuatan game sekolah (`// TODO: ganti` judul & link spesifik).
- `src/data/organizations.ts`: Pengalaman seimbang lintas bidang (Pameran Game Sekolah, GENAKSI, PMR Wira Unit, Basket Smecone #14, Pendakian Gunung Sindoro 3.153 MDPL).
- `src/data/gallery.ts`: Arsip foto asli kegiatan di `public/images/organisasi/{genaksi,basket,pmr}/`, `public/images/pendakian/`, dan `public/images/profile/`.
- `src/data/testimonials.ts`: Linimasa per tahun & slot testimoni placeholder (`// TODO: ganti`).
- `src/i18n/translations.ts`: Kamus teks UI Bahasa Indonesia + kerangka `en`.

---

## 3. Konfigurasi Form Kontak (Opsional)

Secara default form kontak menggunakan `mailto:` tanpa backend. Untuk pengiriman form langsung di latar belakang:
1. Salin `.env.example` menjadi `.env`.
2. Isi `VITE_WEB3FORMS_ACCESS_KEY` atau `VITE_FORMSPREE_ENDPOINT`.

---

## 4. Deploy ke Vercel & Custom Domain `balyamalkan.my.id`

1. Push repositori ke GitHub/GitLab.
2. Impor di [Vercel Dashboard](https://vercel.com/new) dengan Build Command `npm run build` dan Output Directory `dist`.
3. Tambahkan domain `balyamalkan.my.id` di **Project Settings &rarr; Domains** dan arahkan DNS sesuai petunjuk Vercel hingga SSL aktif.
