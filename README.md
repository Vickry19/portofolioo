# Portfolio Vickry Kamaluddin

Portfolio pribadi yang dibangun dengan Next.js 16, Tailwind CSS, dan Framer Motion.

## Fitur

- **Tema Clean Blue**: Desain cerah dengan warna biru cyan yang modern
- **Dashboard Admin**: Manajemen sertifikat dengan upload file
- **Animasi Interaktif**: Menggunakan Framer Motion untuk efek smooth
- **Icons**: Menggunakan Lucide React dan custom SVG icons
- **Responsive**: Mobile-first design yang responsif

## Struktur Project

```
portfolio-app/
├── app/
│   ├── admin/
│   │   ├── layout.tsx
│   │   ├── login/page.tsx
│   │   └── certificates/page.tsx
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── motion.tsx
│   │   └── scroll-to-top.tsx
│   ├── contact-section.tsx
│   └── social-icons.tsx
├── lib/
│   ├── supabase/
│   │   ├── schema.ts
│   │   ├── index.ts
│   │   ├── config.ts
│   │   ├── client.ts
│   │   └── browser-client.ts
│   └── utils.ts
└── public/
    ├── cv.pdf
    └── (static assets)
```

## Cara Menggunakan

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Buka browser di `http://localhost:3000`

## Data yang Disesuaikan

- **Nama**: Vickry Kamaluddin
- **Jabatan**: Frontend Developer
- **Educational**: S1 Informatika - Universitas Nusa Mandiri (Lulus 2028)
- **Experience**: Developer Intern PT Enamdua Teknologi, Laravel Developer, Flutter Developer
- **Certifications**: 10 sertifikat termasuk BNSP, Dicoding, IDCamp, Huawei ICT

## Dokumentasi

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)

## License

© 2024 Vickry Kamaluddin. All rights reserved.
