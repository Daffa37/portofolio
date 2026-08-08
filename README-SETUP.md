# Portofolio — Daffa Firzatullah

Website portofolio: **Laravel 11 + React + Vite + TypeScript + Tailwind CSS + Supabase**.
Tema: colorful & playful, dengan sentuhan "developer" (terminal hero, timeline gaya `git log`, badge skill gaya `import`).

Semua section interaktif: navbar dengan scroll-spy & menu mobile, hero dengan efek mengetik,
counter animasi, filter skill & project, card project bisa diklik untuk membuka modal detail,
form kontak yang menyimpan pesan ke Supabase, dan tombol back-to-top.

---

## 1. Cara memasang ke project Laravel kamu yang sudah ada

Project Laravel kamu di `C:\xampp\htdocs\portofolio` sudah lengkap (vendor, node_modules, dll —
terlihat di screenshot). Kamu **tidak perlu install ulang Laravel**, cukup timpa/tambah file berikut:

1. **Salin folder & file dari ZIP ini ke folder project Laravel kamu**, timpa jika diminta:
   - `resources/js/` → ganti seluruh isi folder ini dengan yang ada di ZIP
   - `resources/css/app.css` → tambahkan/timpa
   - `resources/views/welcome.blade.php` → timpa
   - `routes/web.php` → gabungkan/timpa (route `/` mengarah ke `welcome`)
   - `vite.config.ts` → **hapus** `vite.config.js` lama, pakai yang baru (`.ts`)
   - `tailwind.config.js`, `postcss.config.js`, `tsconfig.json` → timpa/tambah di root project

2. **Hapus file lama yang sudah tidak dipakai** (kalau ada): `resources/js/app.jsx`,
   `resources/js/Navbar.jsx` versi lama, dll — supaya tidak bentrok dengan versi TypeScript.

3. **Install dependency npm tambahan** (dari folder project, via terminal VS Code kamu):

   ```bash
   npm install @supabase/supabase-js lucide-react
   npm install -D typescript @types/react @types/react-dom tailwindcss postcss autoprefixer
   laravel-vite-plugin
   ```

   (Beberapa mungkin sudah terpasang — npm akan skip otomatis.)

4. **Tambahkan variabel Supabase ke file `.env`** kamu (lihat `.env.additions` di ZIP ini):

   ```env
   VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=isi-dengan-anon-public-key-supabase-kamu
   ```

   Ambil dari Supabase Dashboard → Project Settings → API.

5. **Jalankan SQL schema** di Supabase: buka **SQL Editor** di dashboard Supabase kamu,
   copy-paste isi file `supabase/schema.sql`, lalu **Run**. Ini akan membuat tabel `projects`
   (sudah terisi 2 project kamu) dan tabel `messages` (untuk form kontak).

6. **Jalankan project**:

   ```bash
   php artisan serve
   npm run dev
   ```

   Buka `http://localhost:8000`.

---

## 2. Struktur folder yang ditambahkan

```
resources/
  css/
    app.css                  # Tailwind + font + animasi custom
  js/
    main.tsx                 # entry point React
    App.tsx                  # menyusun semua section
    vite-env.d.ts
    components/
      Navbar.tsx
      Hero.tsx
      About.tsx
      Skills.tsx
      Projects.tsx
      ProjectModal.tsx
      Timeline.tsx
      Contact.tsx
      Footer.tsx
    hooks/
      useTypewriter.ts
      useReveal.ts
      useScrollSpy.ts
      useCountUp.ts
    lib/
      supabaseClient.ts
    data/
      portfolio.ts            # data asli kamu (bio, skill, project, timeline)
    types/
      index.ts
  views/
    welcome.blade.php
routes/
  web.php
supabase/
  schema.sql
vite.config.ts
tailwind.config.js
postcss.config.js
tsconfig.json
.env.additions
```

---

## 3. Cara mengedit konten

- **Bio, email, link sosial** → edit `resources/js/data/portfolio.ts` bagian `profile`.
- **Skill** → edit array `skills` di file yang sama.
- **Project** → dua cara:
  1. Edit langsung di tabel `projects` lewat Supabase Table Editor (paling gampang, tidak perlu deploy ulang).
  2. Atau edit `fallbackProjects` di `portfolio.ts` (dipakai kalau Supabase belum diisi/terkoneksi).
- **Timeline pendidikan/pengalaman** → edit array `timeline` di `portfolio.ts`.
- **Foto profil** → saat ini pakai avatar generator sebagai placeholder. Ganti `src` gambar
  di `About.tsx` dengan foto asli kamu (taruh di `public/images/profile.jpg` lalu ganti path-nya).

## 4. Catatan fitur

- **Tanpa Supabase pun website tetap jalan** — semua section pakai data fallback dari `portfolio.ts`,
  dan form kontak otomatis membuka email client kamu sebagai pengganti.
- Form kontak menyimpan pesan ke tabel `messages` di Supabase begitu env var sudah diisi.
- Semua card project bisa diklik → membuka modal detail dengan tombol Demo/Source Code.
- Skill & project punya filter kategori yang bisa diklik.
