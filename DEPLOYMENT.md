# GitHub & Vercel Deployment Guide

## Langkah 1: Buat GitHub Repository
1. Buka https://github.com/new
2. Repository name: `vickry-portfolio`
3. Public
4. Check "Add a README file"
5. Klik "Create repository"

## Langkah 2: Push Code ke GitHub

Setelah repo dibuat, jalankan perintah berikut di folder project Anda:

```bash
# Inisialisasi git (jika belum)
git init

# Tambahkan remote
git remote add origin https://github.com/USERNAME/vickry-portfolio.git

# Tambahkan semua file
git add .

# Commit
git commit -m "Initial commit: Vickry Portfolio with admin certificates"

# Push ke GitHub
git branch -M main
git push -u origin main
```

## Langkah 3: Deploy ke Vercel

1. Buka https://vercel.com/new
2. Sign up/Login dengan GitHub
3. Import Project → Pilih repo `vickry-portfolio`
4. Environment Variables yang perlu ditambahkan di Vercel:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

CMS menggunakan public anon key bersama Row Level Security. Jangan menambahkan atau mengekspos `service_role` key untuk fitur ini.

5. Klik "Deploy"

## Env Variables untuk Supabase

1. Buka https://supabase.com → Create project
2. Setelah project created, buka Project Settings → API
3. Copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - anon public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Selesai!

Setelah deploy, Anda bisa akses:
- Website: https://vickry-portfolio.vercel.app (atau nama serupa)
- Admin: https://vickry-portfolio.vercel.app/admin/login

## Setup Admin CMS

Sebelum menggunakan dashboard:

1. Buka Supabase Dashboard → SQL Editor, lalu jalankan isi file `supabase/migrations/20261217000000_portfolio_content.sql`.
2. Pastikan akun Supabase Auth dengan email `vickrykamaluddin2119@gmail.com` sudah tersedia. Hanya akun ini yang diizinkan mengubah konten.
3. Untuk login email dan password, pastikan provider Email aktif di Supabase Auth dan akun admin sudah dikonfirmasi.
4. Login melalui `https://vickry-portfolio.vercel.app/admin/login`. Tombol Google memerlukan provider Google dan URL redirect Supabase dikonfigurasi terlebih dahulu; gunakan login email jika belum mengaturnya.
5. Kelola profil, pengalaman, pendidikan, pencapaian, skills, proyek, dan CV di `/admin`; kelola sertifikat di `/admin/certificates`.

Perubahan yang disimpan langsung tampil di website. Migration mengisi data awal dari homepage saat ini dan tidak menimpa konten yang sudah tersimpan.
