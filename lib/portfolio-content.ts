export type EditableRecord = Record<string, string | string[]>;

export interface ProfileContent extends EditableRecord {
  name: string;
  title: string;
  email: string;
  portfolio: string;
  github: string;
  linkedin: string;
  phone: string;
  whatsapp: string;
  summary: string;
  aboutParagraphs: string[];
  highlights: string[];
  cvUrl: string;
}

export interface ExperienceItem extends EditableRecord {
  role: string;
  company: string;
  period: string;
  description: string;
  tech: string[];
  icon: string;
}

export interface EducationItem extends EditableRecord {
  degree: string;
  school: string;
  period: string;
  details: string;
  icon: string;
}

export interface AchievementItem extends EditableRecord {
  title: string;
  organization: string;
  project: string;
  category: string;
  date: string;
  icon: string;
}

export interface ProjectItem extends EditableRecord {
  title: string;
  description: string;
  short: string;
  tech: string[];
  githubUrl: string;
  liveUrl: string;
  icon: string;
}

export interface SkillItem extends EditableRecord {
  category: string;
  items: string[];
  icon: string;
}

export interface PortfolioContent {
  profile: ProfileContent;
  experience: ExperienceItem[];
  education: EducationItem[];
  achievements: AchievementItem[];
  projects: ProjectItem[];
  skills: SkillItem[];
}

export interface CertificateRecord {
  id: string;
  title: string;
  description: string | null;
  issuing_organization: string;
  issue_date: string | null;
  expiry_date: string | null;
  credential_id: string | null;
  credential_url: string | null;
  file_url: string | null;
  thumbnail_url: string | null;
  is_verified: boolean;
  order: number;
  category: string | null;
  level: string | null;
  created_at: string;
}

export const DEFAULT_PORTFOLIO_CONTENT: PortfolioContent = {
  profile: {
    name: 'Vickry Kamaluddin',
    title: 'Frontend Developer',
    email: 'vickrykamaluddin2119@gmail.com',
    portfolio: 'https://vickry-portfolio.vercel.app/',
    github: 'https://github.com/Vickry19',
    linkedin: 'https://www.linkedin.com/in/vickry-kamaluddin-283612261',
    phone: '0895610484439',
    whatsapp: '62895610484439',
    summary: 'Mahasiswa Informatika di Universitas Nusa Mandiri dengan fokus pada pengembangan perangkat lunak dan teknologi web menggunakan HTML, CSS, JavaScript, PHP, Laravel, dan MySQL, serta pengembangan aplikasi mobile dengan Flutter.',
    aboutParagraphs: [
      'Mahasiswa Informatika di Universitas Nusa Mandiri dengan fokus pada pengembangan perangkat lunak dan teknologi web. Berpengalaman membangun proyek web dan mobile end-to-end, mulai dari front-end, back-end, hingga integrasi database.',
      'Aktif dalam kompetisi teknologi tingkat nasional dan internasional (IEEE YESIST12, TSDN), serta terus mengembangkan kompetensi melalui pelatihan bersertifikat di bidang web development, jaringan komputer, dan kecerdasan buatan.',
    ],
    highlights: [
      'Full-Stack Development',
      'Mobile App Development',
      'Database Design',
      'Problem Solving',
      'Team Collaboration',
      'Technical Certification',
    ],
    cvUrl: '/cv.pdf',
  },
  experience: [
    {
      role: 'Developer Intern',
      company: 'PT Enamdua Teknologi',
      period: 'September 2023 – Juni 2024',
      description: 'Mengembangkan dan memelihara aplikasi web menggunakan teknologi modern sesuai kebutuhan proyek perusahaan. Berkolaborasi dengan tim developer dalam proses perancangan, pengembangan, pengujian, dan deployment aplikasi.',
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'MySQL', 'Git'],
      icon: 'cpu',
    },
    {
      role: 'Laravel Developer',
      company: 'Website Resep Makanan',
      period: '2026',
      description: 'Merancang dan membangun website resep makanan menggunakan Laravel, MySQL, dan Tailwind CSS dengan fitur pencarian, kategori resep, dan manajemen konten (CRUD).',
      tech: ['Laravel', 'MySQL', 'Tailwind CSS'],
      icon: 'layout',
    },
    {
      role: 'Flutter Developer',
      company: 'Aplikasi Pemesanan Makanan',
      period: 'Semester 3 | 2026',
      description: 'Mengembangkan aplikasi mobile pemesanan makanan menggunakan Flutter dengan arsitektur widget yang terstruktur dan mengintegrasikan dengan database.',
      tech: ['Flutter', 'Dart', 'Database'],
      icon: 'smartphone',
    },
  ],
  education: [
    {
      degree: 'S1 Informatika',
      school: 'Universitas Nusa Mandiri',
      period: 'Ekspektasi Lulus 2028',
      details: 'Fokus pada Software Engineering dan Web Development. Aktif dalam penelitian dan kompetisi teknologi. Mengikuti Program Kreativitas Mahasiswa (PKM).',
      icon: 'graduation',
    },
  ],
  achievements: [
    {
      title: 'Finalis IEEE YESIST12 2026',
      organization: 'Youth Endeavours for Social Innovation Using Sustainable Technology',
      project: 'NutriScan: AI-Powered Food Recognition',
      category: '',
      date: '2026',
      icon: 'award',
    },
    {
      title: 'Finalis TSDN 2023',
      organization: 'Turnamen Sains Data Nasional',
      project: '',
      category: 'Kategori Pelajar - Tim Golden Gang',
      date: '2023',
      icon: 'database',
    },
  ],
  projects: [
    {
      title: 'Website Resep Makanan',
      description: 'Website lengkap dengan sistem manajemen resep menggunakan Laravel dan MySQL',
      short: 'E-commerce resep makanan dengan dashboard admin',
      tech: ['Laravel', 'MySQL', 'Tailwind CSS'],
      githubUrl: '',
      liveUrl: '',
      icon: 'layout',
    },
    {
      title: 'Aplikasi Pemesanan Makanan',
      description: 'Aplikasi mobile Flutter untuk pemesanan makanan dengan alur lengkap',
      short: 'Mobile food ordering app dengan Flutter',
      tech: ['Flutter', 'Dart', 'Database'],
      githubUrl: '',
      liveUrl: '',
      icon: 'smartphone',
    },
    {
      title: 'Portfolio Website',
      description: 'Website portofolio responsif dengan dashboard admin untuk mengelola konten',
      short: 'Personal portfolio dengan dynamic content management',
      tech: ['Next.js', 'Tailwind CSS', 'Supabase'],
      githubUrl: '',
      liveUrl: '',
      icon: 'layout',
    },
  ],
  skills: [
    {
      category: 'Programming',
      items: ['PHP', 'JavaScript', 'Dart', 'Laravel', 'Flutter', 'HTML5', 'CSS3'],
      icon: 'code',
    },
    {
      category: 'Database & Tools',
      items: ['MySQL', 'XAMPP', 'Git & GitHub', 'VS Code', 'Postman', 'Figma'],
      icon: 'database',
    },
    {
      category: 'Soft Skills',
      items: ['Problem Solving', 'Team Collaboration', 'Critical Thinking', 'Communication', 'Time Management'],
      icon: 'zap',
    },
  ],
};

export const DEFAULT_CERTIFICATES: CertificateRecord[] = [
  { id: 'legacy-bnsp-networking', title: 'Sertifikat Kompetensi Jaringan', description: null, issuing_organization: 'BNSP', issue_date: '2024-05-01', expiry_date: null, credential_id: null, credential_url: null, file_url: null, thumbnail_url: null, is_verified: false, order: 0, category: 'networking', level: 'Level II', created_at: '' },
  { id: 'legacy-flutter-intermediate', title: 'Flutter Intermediate', description: null, issuing_organization: 'Dicoding Academy', issue_date: '2026-05-01', expiry_date: null, credential_id: null, credential_url: null, file_url: null, thumbnail_url: null, is_verified: false, order: 1, category: 'mobile', level: null, created_at: '' },
  { id: 'legacy-machine-learning-flutter', title: 'Machine Learning Flutter', description: null, issuing_organization: 'Dicoding Academy', issue_date: '2026-04-01', expiry_date: null, credential_id: null, credential_url: null, file_url: null, thumbnail_url: null, is_verified: false, order: 2, category: 'mobile', level: null, created_at: '' },
  { id: 'legacy-ai-multiplatform', title: 'AI Multi-platform App', description: null, issuing_organization: 'IDCamp 2025', issue_date: '2026-05-01', expiry_date: null, credential_id: null, credential_url: null, file_url: null, thumbnail_url: null, is_verified: false, order: 3, category: 'ai', level: 'Mahir/Expert', created_at: '' },
  { id: 'legacy-hcia-datacom', title: 'HCIA-Datacom', description: null, issuing_organization: 'Huawei ICT Academy', issue_date: '2026-07-01', expiry_date: null, credential_id: null, credential_url: null, file_url: null, thumbnail_url: null, is_verified: false, order: 4, category: 'networking', level: null, created_at: '' },
  { id: 'legacy-overview-ai', title: 'Overview of AI', description: null, issuing_organization: 'Huawei ICT Academy', issue_date: '2025-10-01', expiry_date: null, credential_id: null, credential_url: null, file_url: null, thumbnail_url: null, is_verified: false, order: 5, category: 'ai', level: null, created_at: '' },
  { id: 'legacy-full-stack-web', title: 'Full-Stack Web Development', description: null, issuing_organization: 'HIMSI UNIMANDIRI', issue_date: null, expiry_date: null, credential_id: null, credential_url: null, file_url: null, thumbnail_url: null, is_verified: false, order: 6, category: 'web', level: null, created_at: '' },
  { id: 'legacy-python-dasar', title: 'Python Dasar', description: null, issuing_organization: 'Codepolitan', issue_date: '2023-01-01', expiry_date: null, credential_id: null, credential_url: null, file_url: null, thumbnail_url: null, is_verified: false, order: 7, category: 'programming', level: null, created_at: '' },
  { id: 'legacy-intro-html', title: 'Introduction to HTML', description: null, issuing_organization: 'Sololearn', issue_date: '2023-01-01', expiry_date: null, credential_id: null, credential_url: null, file_url: null, thumbnail_url: null, is_verified: false, order: 8, category: 'web', level: null, created_at: '' },
  { id: 'legacy-intro-css', title: 'Introduction to CSS', description: null, issuing_organization: 'Sololearn', issue_date: '2023-01-01', expiry_date: null, credential_id: null, credential_url: null, file_url: null, thumbnail_url: null, is_verified: false, order: 9, category: 'web', level: null, created_at: '' },
];

function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(isString);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function hasStrings(value: unknown, fields: string[]): boolean {
  return isRecord(value) && fields.every((field) => isString(value[field]));
}

function hasRecordFields(value: unknown, fields: string[], arrayFields: string[] = []): boolean {
  if (!isRecord(value) || !hasStrings(value, fields)) return false;
  return arrayFields.every((field) => isStringArray(value[field]));
}

export function isPortfolioContent(value: unknown): value is PortfolioContent {
  if (!isRecord(value) || !hasRecordFields(value.profile, [
    'name', 'title', 'email', 'portfolio', 'github', 'linkedin', 'phone', 'whatsapp', 'summary', 'cvUrl',
  ], ['aboutParagraphs', 'highlights'])) {
    return false;
  }

  const collections = [
    { name: 'experience', strings: ['role', 'company', 'period', 'description', 'icon'], arrays: ['tech'] },
    { name: 'education', strings: ['degree', 'school', 'period', 'details', 'icon'], arrays: [] },
    { name: 'achievements', strings: ['title', 'organization', 'project', 'category', 'date', 'icon'], arrays: [] },
    { name: 'projects', strings: ['title', 'description', 'short', 'githubUrl', 'liveUrl', 'icon'], arrays: ['tech'] },
    { name: 'skills', strings: ['category', 'icon'], arrays: ['items'] },
  ];

  return collections.every(({ name, strings, arrays }) => {
    const records = value[name];
    return Array.isArray(records) && records.every((record) => hasRecordFields(record, strings, arrays));
  });
}

export function isCertificateRecord(value: unknown): value is CertificateRecord {
  return isRecord(value)
    && isString(value.id)
    && isString(value.title)
    && (value.description === null || isString(value.description))
    && isString(value.issuing_organization)
    && (value.issue_date === null || isString(value.issue_date))
    && (value.expiry_date === null || isString(value.expiry_date))
    && (value.credential_id === null || isString(value.credential_id))
    && (value.credential_url === null || isString(value.credential_url))
    && (value.file_url === null || isString(value.file_url))
    && (value.thumbnail_url === null || isString(value.thumbnail_url))
    && typeof value.is_verified === 'boolean'
    && typeof value.order === 'number'
    && (value.category === null || isString(value.category))
    && (value.level === null || isString(value.level))
    && isString(value.created_at);
}
