create extension if not exists pgcrypto;

create table if not exists public.portfolio_content (
  id text primary key default 'main' check (id = 'main'),
  content jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  issuing_organization text not null,
  issue_date date,
  expiry_date date,
  credential_id text,
  credential_url text,
  file_url text,
  thumbnail_url text,
  is_verified boolean not null default false,
  "order" integer not null default 0,
  category text,
  level text,
  created_at timestamptz not null default now()
);

alter table public.certificates
  add column if not exists description text,
  add column if not exists issuing_organization text,
  add column if not exists issue_date date,
  add column if not exists expiry_date date,
  add column if not exists credential_id text,
  add column if not exists credential_url text,
  add column if not exists file_url text,
  add column if not exists thumbnail_url text,
  add column if not exists is_verified boolean not null default false,
  add column if not exists "order" integer not null default 0,
  add column if not exists category text,
  add column if not exists level text,
  add column if not exists created_at timestamptz not null default now();

alter table public.certificates
  alter column id set default gen_random_uuid(),
  alter column issue_date drop not null,
  alter column file_url drop not null;

insert into public.portfolio_content (id, content)
values (
  'main',
  '{
    "profile": {
      "name": "Vickry Kamaluddin",
      "title": "Frontend Developer",
      "email": "vickrykamaluddin2119@gmail.com",
      "portfolio": "https://vickry-portfolio.vercel.app/",
      "github": "https://github.com/Vickry19",
      "linkedin": "https://www.linkedin.com/in/vickry-kamaluddin-283612261",
      "phone": "0895610484439",
      "whatsapp": "62895610484439",
      "summary": "Mahasiswa Informatika di Universitas Nusa Mandiri dengan fokus pada pengembangan perangkat lunak dan teknologi web menggunakan HTML, CSS, JavaScript, PHP, Laravel, dan MySQL, serta pengembangan aplikasi mobile dengan Flutter.",
      "aboutParagraphs": [
        "Mahasiswa Informatika di Universitas Nusa Mandiri dengan fokus pada pengembangan perangkat lunak dan teknologi web. Berpengalaman membangun proyek web dan mobile end-to-end, mulai dari front-end, back-end, hingga integrasi database.",
        "Aktif dalam kompetisi teknologi tingkat nasional dan internasional (IEEE YESIST12, TSDN), serta terus mengembangkan kompetensi melalui pelatihan bersertifikat di bidang web development, jaringan komputer, dan kecerdasan buatan."
      ],
      "highlights": [
        "Full-Stack Development",
        "Mobile App Development",
        "Database Design",
        "Problem Solving",
        "Team Collaboration",
        "Technical Certification"
      ],
      "cvUrl": "/cv.pdf"
    },
    "experience": [
      {
        "role": "Developer Intern",
        "company": "PT Enamdua Teknologi",
        "period": "September 2023 – Juni 2024",
        "description": "Mengembangkan dan memelihara aplikasi web menggunakan teknologi modern sesuai kebutuhan proyek perusahaan. Berkolaborasi dengan tim developer dalam proses perancangan, pengembangan, pengujian, dan deployment aplikasi.",
        "tech": ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "MySQL", "Git"],
        "icon": "cpu"
      },
      {
        "role": "Laravel Developer",
        "company": "Website Resep Makanan",
        "period": "2026",
        "description": "Merancang dan membangun website resep makanan menggunakan Laravel, MySQL, dan Tailwind CSS dengan fitur pencarian, kategori resep, dan manajemen konten (CRUD).",
        "tech": ["Laravel", "MySQL", "Tailwind CSS"],
        "icon": "layout"
      },
      {
        "role": "Flutter Developer",
        "company": "Aplikasi Pemesanan Makanan",
        "period": "Semester 3 | 2026",
        "description": "Mengembangkan aplikasi mobile pemesanan makanan menggunakan Flutter dengan arsitektur widget yang terstruktur dan mengintegrasikan dengan database.",
        "tech": ["Flutter", "Dart", "Database"],
        "icon": "smartphone"
      }
    ],
    "education": [
      {
        "degree": "S1 Informatika",
        "school": "Universitas Nusa Mandiri",
        "period": "Ekspektasi Lulus 2028",
        "details": "Fokus pada Software Engineering dan Web Development. Aktif dalam penelitian dan kompetisi teknologi. Mengikuti Program Kreativitas Mahasiswa (PKM).",
        "icon": "graduation"
      }
    ],
    "achievements": [
      {
        "title": "Finalis IEEE YESIST12 2026",
        "organization": "Youth Endeavours for Social Innovation Using Sustainable Technology",
        "project": "NutriScan: AI-Powered Food Recognition",
        "category": "",
        "date": "2026",
        "icon": "award"
      },
      {
        "title": "Finalis TSDN 2023",
        "organization": "Turnamen Sains Data Nasional",
        "project": "",
        "category": "Kategori Pelajar - Tim Golden Gang",
        "date": "2023",
        "icon": "database"
      }
    ],
    "projects": [
      {
        "title": "Website Resep Makanan",
        "description": "Website lengkap dengan sistem manajemen resep menggunakan Laravel dan MySQL",
        "short": "E-commerce resep makanan dengan dashboard admin",
        "tech": ["Laravel", "MySQL", "Tailwind CSS"],
        "githubUrl": "",
        "liveUrl": "",
        "icon": "layout"
      },
      {
        "title": "Aplikasi Pemesanan Makanan",
        "description": "Aplikasi mobile Flutter untuk pemesanan makanan dengan alur lengkap",
        "short": "Mobile food ordering app dengan Flutter",
        "tech": ["Flutter", "Dart", "Database"],
        "githubUrl": "",
        "liveUrl": "",
        "icon": "smartphone"
      },
      {
        "title": "Portfolio Website",
        "description": "Website portofolio responsif dengan dashboard admin untuk mengelola konten",
        "short": "Personal portfolio dengan dynamic content management",
        "tech": ["Next.js", "Tailwind CSS", "Supabase"],
        "githubUrl": "",
        "liveUrl": "",
        "icon": "layout"
      }
    ],
    "skills": [
      {
        "category": "Programming",
        "items": ["PHP", "JavaScript", "Dart", "Laravel", "Flutter", "HTML5", "CSS3"],
        "icon": "code"
      },
      {
        "category": "Database & Tools",
        "items": ["MySQL", "XAMPP", "Git & GitHub", "VS Code", "Postman", "Figma"],
        "icon": "database"
      },
      {
        "category": "Soft Skills",
        "items": ["Problem Solving", "Team Collaboration", "Critical Thinking", "Communication", "Time Management"],
        "icon": "zap"
      }
    ]
  }'::jsonb
)
on conflict (id) do nothing;

insert into public.certificates (
  title,
  issuing_organization,
  issue_date,
  category,
  level,
  "order"
)
select seed.title, seed.issuing_organization, seed.issue_date, seed.category, seed.level, seed.position
from (values
  ('Sertifikat Kompetensi Jaringan', 'BNSP', date '2024-05-01', 'networking', 'Level II', 0),
  ('Flutter Intermediate', 'Dicoding Academy', date '2026-05-01', 'mobile', null, 1),
  ('Machine Learning Flutter', 'Dicoding Academy', date '2026-04-01', 'mobile', null, 2),
  ('AI Multi-platform App', 'IDCamp 2025', date '2026-05-01', 'ai', 'Mahir/Expert', 3),
  ('HCIA-Datacom', 'Huawei ICT Academy', date '2026-07-01', 'networking', null, 4),
  ('Overview of AI', 'Huawei ICT Academy', date '2025-10-01', 'ai', null, 5),
  ('Full-Stack Web Development', 'HIMSI UNIMANDIRI', null::date, 'web', null, 6),
  ('Python Dasar', 'Codepolitan', date '2023-01-01', 'programming', null, 7),
  ('Introduction to HTML', 'Sololearn', date '2023-01-01', 'web', null, 8),
  ('Introduction to CSS', 'Sololearn', date '2023-01-01', 'web', null, 9)
) as seed(title, issuing_organization, issue_date, category, level, position)
where not exists (
  select 1
  from public.certificates as existing
  where lower(existing.title) = lower(seed.title)
    and lower(existing.issuing_organization) = lower(seed.issuing_organization)
);

alter table public.portfolio_content enable row level security;
alter table public.certificates enable row level security;

do $$
declare
  existing_policy record;
begin
  for existing_policy in
    select tablename, policyname
    from pg_policies
    where schemaname = 'public'
      and tablename in ('portfolio_content', 'certificates')
  loop
    execute format(
      'drop policy if exists %I on public.%I',
      existing_policy.policyname,
      existing_policy.tablename
    );
  end loop;
end
$$;

create policy "Portfolio content is publicly readable"
  on public.portfolio_content for select to anon, authenticated
  using (true);

create policy "Portfolio admin can insert content"
  on public.portfolio_content for insert to authenticated
  with check (lower(auth.jwt() ->> 'email') = 'vickrykamaluddin2119@gmail.com');

create policy "Portfolio admin can update content"
  on public.portfolio_content for update to authenticated
  using (lower(auth.jwt() ->> 'email') = 'vickrykamaluddin2119@gmail.com')
  with check (lower(auth.jwt() ->> 'email') = 'vickrykamaluddin2119@gmail.com');

create policy "Certificates are publicly readable"
  on public.certificates for select to anon, authenticated
  using (true);

create policy "Portfolio admin can insert certificates"
  on public.certificates for insert to authenticated
  with check (lower(auth.jwt() ->> 'email') = 'vickrykamaluddin2119@gmail.com');

create policy "Portfolio admin can update certificates"
  on public.certificates for update to authenticated
  using (lower(auth.jwt() ->> 'email') = 'vickrykamaluddin2119@gmail.com')
  with check (lower(auth.jwt() ->> 'email') = 'vickrykamaluddin2119@gmail.com');

create policy "Portfolio admin can delete certificates"
  on public.certificates for delete to authenticated
  using (lower(auth.jwt() ->> 'email') = 'vickrykamaluddin2119@gmail.com');

insert into storage.buckets (id, name, public)
values ('public', 'public', true)
on conflict (id) do update set public = true;

drop policy if exists "Portfolio assets are publicly readable" on storage.objects;
drop policy if exists "Portfolio admin can upload assets" on storage.objects;
drop policy if exists "Portfolio admin can update assets" on storage.objects;
drop policy if exists "Portfolio admin can delete assets" on storage.objects;
drop policy if exists "Portfolio assets restrict non-admin inserts" on storage.objects;
drop policy if exists "Portfolio assets restrict non-admin updates" on storage.objects;
drop policy if exists "Portfolio assets restrict non-admin deletes" on storage.objects;

create policy "Portfolio assets are publicly readable"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'public');

create policy "Portfolio admin can upload assets"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'public'
    and lower(auth.jwt() ->> 'email') = 'vickrykamaluddin2119@gmail.com'
  );

create policy "Portfolio admin can update assets"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'public'
    and lower(auth.jwt() ->> 'email') = 'vickrykamaluddin2119@gmail.com'
  )
  with check (
    bucket_id = 'public'
    and lower(auth.jwt() ->> 'email') = 'vickrykamaluddin2119@gmail.com'
  );

create policy "Portfolio admin can delete assets"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'public'
    and lower(auth.jwt() ->> 'email') = 'vickrykamaluddin2119@gmail.com'
  );

create policy "Portfolio assets restrict non-admin inserts"
  on storage.objects as restrictive for insert to authenticated
  with check (
    bucket_id <> 'public'
    or lower(auth.jwt() ->> 'email') = 'vickrykamaluddin2119@gmail.com'
  );

create policy "Portfolio assets restrict non-admin updates"
  on storage.objects as restrictive for update to authenticated
  using (
    bucket_id <> 'public'
    or lower(auth.jwt() ->> 'email') = 'vickrykamaluddin2119@gmail.com'
  )
  with check (
    bucket_id <> 'public'
    or lower(auth.jwt() ->> 'email') = 'vickrykamaluddin2119@gmail.com'
  );

create policy "Portfolio assets restrict non-admin deletes"
  on storage.objects as restrictive for delete to authenticated
  using (
    bucket_id <> 'public'
    or lower(auth.jwt() ->> 'email') = 'vickrykamaluddin2119@gmail.com'
  );

grant select on public.portfolio_content, public.certificates to anon, authenticated;
grant insert, update on public.portfolio_content to authenticated;
grant insert, update, delete on public.certificates to authenticated;
