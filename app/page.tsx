'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Mail, ArrowUpRight, Download, Briefcase, GraduationCap, Award, Code, Database, Layout, Smartphone, Cpu, CheckCircle, BookOpen, Zap } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { FadeIn, FadeInUp, SlideInLeft, SlideInRight, Float, ZoomIn } from '@/components/ui/motion';
import { GitHubIcon, LinkedInIcon, TwitterIcon } from '@/components/social-icons';

const profile = {
  name: 'Vickry Kamaluddin',
  title: 'Frontend Developer',
  email: 'vickrykamaluddin2119@gmail.com',
  portfolio: 'https://vickry-portfolio.vercel.app/',
  github: 'https://github.com/Vickry19',
  linkedin: 'https://www.linkedin.com/in/vickry-kamaluddin-283612261',
  phone: '0895610484439',
  whatsapp: '62895610484439',
  summary: 'Mahasiswa Informatika di Universitas Nusa Mandiri dengan fokus pada pengembangan perangkat lunak dan teknologi web menggunakan HTML, CSS, JavaScript, PHP, Laravel, dan MySQL, serta pengembangan aplikasi mobile dengan Flutter.'
};

const experience = [
  {
    role: 'Developer Intern',
    company: 'PT Enamdua Teknologi',
    period: 'September 2023 – Juni 2024',
    description: 'Mengembangkan dan memelihara aplikasi web menggunakan teknologi modern sesuai kebutuhan proyek perusahaan. Berkolaborasi dengan tim developer dalam proses perancangan, pengembangan, pengujian, dan deployment aplikasi.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'MySQL', 'Git'],
    icon: <Cpu className="h-6 w-6" />
  },
  {
    role: 'Laravel Developer',
    company: 'Website Resep Makanan',
    period: '2026',
    description: 'Merancang dan membangun website resep makanan menggunakan Laravel, MySQL, dan Tailwind CSS dengan fitur pencarian, kategori resep, dan manajemen konten (CRUD).',
    tech: ['Laravel', 'MySQL', 'Tailwind CSS'],
    icon: <Layout className="h-6 w-6" />
  },
  {
    role: 'Flutter Developer',
    company: 'Aplikasi Pemesanan Makanan',
    period: 'Semester 3 | 2026',
    description: 'Mengembangkan aplikasi mobile pemesanan makanan menggunakan Flutter dengan arsitektur widget yang terstruktur dan mengintegrasikan dengan database.',
    tech: ['Flutter', 'Dart', 'Database'],
    icon: <Smartphone className="h-6 w-6" />
  }
];

const education = [
  {
    degree: 'S1 Informatika',
    school: 'Universitas Nusa Mandiri',
    period: 'Ekspektasi Lulus 2028',
    details: 'Fokus pada Software Engineering dan Web Development. Aktif dalam penelitian dan kompetisi teknologi. Mengikuti Program Kreativitas Mahasiswa (PKM).',
    icon: <GraduationCap className="h-8 w-8" />
  }
];

const achievements = [
  {
    title: 'Finalis IEEE YESIST12 2026',
    organization: 'Youth Endeavours for Social Innovation Using Sustainable Technology',
    project: 'NutriScan: AI-Powered Food Recognition',
    date: '2026',
    icon: <Award className="h-8 w-8" />
  },
  {
    title: 'Finalis TSDN 2023',
    organization: 'Turnamen Sains Data Nasional',
    category: 'Kategori Pelajar - Tim Golden Gang',
    date: '2023',
    icon: <Database className="h-8 w-8" />
  }
];

const certificates = [
  { title: 'Sertifikat Kompetensi Jaringan', organization: 'BNSP', date: 'Mei 2024', level: 'Level II', category: 'networking' },
  { title: 'Flutter Intermediate', organization: 'Dicoding Academy', date: 'Mei 2026', category: 'mobile' },
  { title: 'Machine Learning Flutter', organization: 'Dicoding Academy', date: 'April 2026', category: 'mobile' },
  { title: 'AI Multi-platform App', organization: 'IDCamp 2025', date: 'Mei 2026', level: 'Mahir/Expert', category: 'ai' },
  { title: 'HCIA-Datacom', organization: 'Huawei ICT Academy', date: 'Juli 2026', category: 'networking' },
  { title: 'Overview of AI', organization: 'Huawei ICT Academy', date: 'Oktober 2025', category: 'ai' },
  { title: 'Full-Stack Web Development', organization: 'HIMSI UNIMANDIRI', date: '-', category: 'web' },
  { title: 'Python Dasar', organization: 'Codepolitan', date: 'Januari 2023', category: 'programming' },
  { title: 'Introduction to HTML', organization: 'Sololearn', date: 'Januari 2023', category: 'web' },
  { title: 'Introduction to CSS', organization: 'Sololearn', date: 'Januari 2023', category: 'web' }
];

const projects = [
  {
    title: 'Website Resep Makanan',
    description: 'Website lengkap dengan sistem manajemen resep menggunakan Laravel dan MySQL',
    short: 'E-commerce resep makanan dengan dashboard admin',
    tech: ['Laravel', 'MySQL', 'Tailwind CSS'],
    icon: <Layout className="h-12 w-12" />
  },
  {
    title: 'Aplikasi Pemesanan Makanan',
    description: 'Aplikasi mobile Flutter untuk pemesanan makanan dengan alur lengkap',
    short: 'Mobile food ordering app dengan Flutter',
    tech: ['Flutter', 'Dart', 'Database'],
    icon: <Smartphone className="h-12 w-12" />
  },
  {
    title: 'Portfolio Website',
    description: 'Website portofolio responsif dengan dashboard admin untuk mengelola konten',
    short: 'Personal portfolio dengan dynamic content management',
    tech: ['Next.js', 'Tailwind CSS', 'Supabase'],
    icon: <Layout className="h-12 w-12" />
  }
];

const skills = [
  {
    category: 'Programming',
    items: ['PHP', 'JavaScript', 'Dart', 'Laravel', 'Flutter', 'HTML5', 'CSS3'],
    icon: <Code className="h-6 w-6" />
  },
  {
    category: 'Database & Tools',
    items: ['MySQL', 'XAMPP', 'Git & GitHub', 'VS Code', 'Postman', 'Figma'],
    icon: <Database className="h-6 w-6" />
  },
  {
    category: 'Soft Skills',
    items: ['Problem Solving', 'Team Collaboration', 'Critical Thinking', 'Communication', 'Time Management'],
    icon: <Zap className="h-6 w-6" />
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] via-[#e0f2fe] to-[#f0f9ff] text-[#0f172a]">
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel px-6 py-4 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] bg-clip-text text-transparent">
            Vickry
          </Link>
          <div className="hidden md:flex gap-8">
            <Link href="#about" className="hover:text-[#3b82f6] transition-colors">About</Link>
            <Link href="#experience" className="hover:text-[#3b82f6] transition-colors">Experience</Link>
            <Link href="#projects" className="hover:text-[#3b82f6] transition-colors">Projects</Link>
            <Link href="#certificates" className="hover:text-[#3b82f6] transition-colors">Certifications</Link>
            <Link href="#contact" className="hover:text-[#3b82f6] transition-colors">Contact</Link>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <FadeIn delay={0.1}>
                <div className="inline-block px-4 py-2 rounded-full bg-blue-100 text-[#3b82f6] text-sm font-medium mb-4">
                  Frontend Developer
                </div>
              </FadeIn>
              <FadeIn delay={0.2}>
                <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                  Hi, I'm <span className="bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] bg-clip-text text-transparent">Vickry</span>
                </h1>
              </FadeIn>
              <FadeIn delay={0.3}>
                <p className="text-2xl text-[#0f172a] mb-4 font-medium">{profile.title}</p>
              </FadeIn>
              <FadeIn delay={0.4}>
                <p className="text-lg text-[#475569] max-w-xl">{profile.summary}</p>
              </FadeIn>
              <FadeIn delay={0.5}>
                <div className="flex gap-4 flex-wrap">
                  <a
                    href="/cv.pdf"
                    download="Vickry-Kamaluddin-CV.pdf"
                    className="inline-flex h-11 items-center justify-center rounded-lg px-8 text-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] focus-visible:ring-offset-2 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] shadow-lg shadow-blue-200 hover:from-[#2563eb] hover:to-[#0891b2]"
                  >
                    <Download className="mr-2 h-5 w-5" /> Download CV
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex h-11 items-center justify-center rounded-lg border border-[#3b82f6] px-8 text-lg font-medium text-[#3b82f6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] focus-visible:ring-offset-2 hover:bg-[#3b82f6] hover:text-white"
                  >
                    Contact Me
                  </a>
                </div>
              </FadeIn>
              <FadeIn delay={0.6}>
                <div className="flex gap-4">
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:bg-[#3b82f6] hover:text-white transition-all">
                    <GitHubIcon className="h-6 w-6" />
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:bg-[#3b82f6] hover:text-white transition-all">
                    <LinkedInIcon className="h-6 w-6" />
                  </a>
                  <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:bg-[#25D366] hover:text-white transition-all">
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </a>
                </div>
              </FadeIn>
            </div>
            <div className="flex-1">
              <Float delay={0.5} speed={4}>
                <ZoomIn delay={0.3}>
                  <div className="relative">
                    <div className="absolute -inset-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-full blur-3xl opacity-20 animate-pulse"></div>
                    <div className="glass-panel p-8 relative z-10">
                      <div className="aspect-square rounded-xl overflow-hidden shadow-lg">
                        <div className="w-full h-full bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-9xl mb-4">👨🏻‍💻</div>
                            <p className="text-[#475569] font-medium text-lg">{profile.name}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </ZoomIn>
              </Float>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold mb-16 text-center text-[#0f172a]">About Me</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <SlideInLeft delay={0.2}>
              <Card className="glass-panel p-8 shadow-md">
                <h3 className="text-2xl font-bold mb-4 text-[#3b82f6]">Who Am I?</h3>
                <p className="text-[#475569] mb-6 leading-relaxed">
                  Mahasiswa Informatika di Universitas Nusa Mandiri dengan fokus pada pengembangan perangkat lunak dan teknologi web. Berpengalaman membangun proyek web dan mobile end-to-end, mulai dari front-end, back-end, hingga integrasi database.
                </p>
                <p className="text-[#475569] leading-relaxed">
                  Aktif dalam kompetisi teknologi tingkat nasional dan internasional (IEEE YESIST12, TSDN), serta terus mengembangkan kompetensi melalui pelatihan bersertifikat di bidang web development, jaringan komputer, dan kecerdasan buatan.
                </p>
              </Card>
            </SlideInLeft>
            <SlideInRight delay={0.3}>
              <div className="space-y-4">
                {[
                  { icon: <Code className="h-5 w-5" />, label: 'Full-Stack Development' },
                  { icon: <Smartphone className="h-5 w-5" />, label: 'Mobile App Development' },
                  { icon: <Database className="h-5 w-5" />, label: 'Database Design' },
                  { icon: <Zap className="h-5 w-5" />, label: 'Problem Solving' },
                  { icon: <CheckCircle className="h-5 w-5" />, label: 'Team Collaboration' },
                  { icon: <Award className="h-5 w-5" />, label: 'Technical Certification' }
                ].map((item, i) => (
                  <FadeIn key={i} delay={i * 0.1}>
                    <Card className="glass-card p-4 flex items-center gap-4 hover:bg-blue-50 transition-colors">
                      <div className="h-10 w-10 rounded-lg bg-[#3b82f6]/20 text-[#3b82f6] flex items-center justify-center">
                        {item.icon}
                      </div>
                      <span className="text-lg font-medium">{item.label}</span>
                    </Card>
                  </FadeIn>
                ))}
              </div>
            </SlideInRight>
          </div>
        </div>
      </section>

      <section id="experience" className="py-20 px-6 bg-[#e0f2fe]">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold mb-16 text-center text-[#0f172a]">Experience</h2>
          </FadeIn>
          <div className="space-y-6">
            {experience.map((exp, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card className="glass-card p-6 hover:scale-[1.02] transition-transform hover:shadow-xl">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-[#3b82f6]">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-[#475569]">
                        <Briefcase className="h-5 w-5" />
                        <span className="text-xl font-medium">{exp.company}</span>
                      </div>
                    </div>
                    <span className="text-sm text-[#475569] bg-[#e0f2fe] px-4 py-2 rounded-lg mt-2 md:mt-0 font-medium">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[#475569] mb-6">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((tech, j) => (
                      <span key={j} className="px-3 py-1 rounded-full bg-white text-[#475569] text-sm border border-[#cbd5e1] hover:bg-[#3b82f6] hover:text-white transition-colors cursor-default">
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold mb-16 text-center text-[#0f172a]">Education</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-8">
            {education.map((edu, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card className="glass-card p-8 hover:shadow-xl transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center flex-shrink-0 shadow-lg">
                      {edu.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2 text-[#0f172a]">{edu.degree}</h3>
                      <div className="flex items-center gap-2 text-[#3b82f6] mb-4">
                        <GraduationCap className="h-5 w-5" />
                        <span className="text-xl font-medium">{edu.school}</span>
                      </div>
                      <span className="text-sm text-[#475569] bg-[#e0f2fe] px-4 py-1 rounded-lg mb-4 inline-block font-medium">
                        {edu.period}
                      </span>
                      <p className="text-[#475569] leading-relaxed">{edu.details}</p>
                    </div>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="achievements" className="py-20 px-6 bg-[#e0f2fe]">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold mb-16 text-center text-[#0f172a]">Achievements</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card className="glass-card p-8 hover:shadow-xl transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-[#10b981] to-[#06b6d4] flex items-center justify-center flex-shrink-0 shadow-lg">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-[#0f172a]">{item.title}</h3>
                      <p className="text-[#3b82f6] font-medium mb-2">{item.organization}</p>
                      {item.category && <p className="text-[#475569] text-sm mb-2">{item.category}</p>}
                      {item.project && <p className="text-[#475569] text-sm mb-2">Project: {item.project}</p>}
                      <p className="text-[#475569] text-sm">Date: {item.date}</p>
                    </div>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="certificates" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold mb-16 text-center text-[#0f172a]">Certifications</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <Card className="glass-card p-6 hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${
                      cert.category === 'mobile' ? 'bg-blue-100 text-blue-600' :
                      cert.category === 'ai' ? 'bg-purple-100 text-purple-600' :
                      cert.category === 'networking' ? 'bg-green-100 text-green-600' :
                      cert.category === 'web' ? 'bg-orange-100 text-orange-600' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {cert.category === 'mobile' && <Smartphone className="h-6 w-6" />}
                      {cert.category === 'ai' && <Cpu className="h-6 w-6" />}
                      {cert.category === 'networking' && <Zap className="h-6 w-6" />}
                      {cert.category === 'web' && <Layout className="h-6 w-6" />}
                      {cert.category === 'programming' && <Code className="h-6 w-6" />}
                    </div>
                    {cert.level && <span className="text-xs font-bold text-[#10b981] bg-[#e0f2fe] px-2 py-1 rounded">{cert.level}</span>}
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-[#0f172a]">{cert.title}</h3>
                  <p className="text-[#3b82f6] text-sm mb-2">{cert.organization}</p>
                  <p className="text-[#475569] text-sm">{cert.date}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-6 bg-[#e0f2fe]">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold mb-16 text-center text-[#0f172a]">Featured Projects</h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card className="glass-card overflow-hidden hover:shadow-xl transition-all hover:-translate-y-2">
                  <div className="h-48 overflow-hidden bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <div className="text-[#3b82f6]">{project.icon}</div>
                  </div>
                  <div className="p-6">
                    <div className="flex gap-2 mb-3 flex-wrap">
                      {project.tech.map((tech, j) => (
                        <span key={j} className="px-2 py-1 rounded text-xs text-[#3b82f6] bg-[#e0f2fe]">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-[#0f172a]">{project.title}</h3>
                    <p className="text-[#475569] mb-4">{project.short}</p>
                    <div className="flex gap-4">
                      <a href="#" className="flex items-center gap-2 text-[#475569] hover:text-[#3b82f6] transition-colors">
                        <GitHubIcon className="h-4 w-4" /> Code
                      </a>
                      <a href="#" className="flex items-center gap-2 text-[#475569] hover:text-[#3b82f6] transition-colors">
                        <ArrowUpRight className="h-4 w-4" /> Live Demo
                      </a>
                    </div>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold mb-16 text-center text-[#0f172a]">My Skills</h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skill, i) => (
              <FadeIn key={i} delay={i * 0.2}>
                <Card className="glass-panel p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-10 w-10 rounded-lg bg-[#3b82f6]/20 text-[#3b82f6] flex items-center justify-center">
                      {skill.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-[#0f172a]">{skill.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {skill.items.map((tech, j) => (
                      <span key={j} className="px-3 py-1 rounded-full bg-[#e0f2fe] text-[#0f172a] text-sm hover:bg-[#3b82f6] hover:text-white transition-colors cursor-default">
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-6 bg-[#e0f2fe]">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold mb-16 text-center text-[#0f172a]">Get In Touch</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-12">
            <SlideInLeft delay={0.2}>
              <Card className="glass-panel p-8 shadow-md">
                <h3 className="text-2xl font-bold mb-6 text-[#0f172a]">Let's Work Together</h3>
                <p className="text-[#475569] mb-8">
                  Have a project in mind? I'm always open to discussing new opportunities, creative ideas, or just saying hello!
                </p>
                <div className="space-y-4">
                  <a href={`mailto:${profile.email}`} className="flex items-center gap-4 p-4 bg-white rounded-lg hover:bg-[#e0f2fe] transition-colors shadow-sm">
                    <div className="h-10 w-10 rounded-full bg-[#3b82f6]/20 text-[#3b82f6] flex items-center justify-center">
                      <Mail className="h-6 w-6" />
                    </div>
                    <span className="text-[#475569]">{profile.email}</span>
                  </a>
                  <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-white rounded-lg hover:bg-[#25D366] hover:text-white transition-colors shadow-sm">
                    <div className="h-10 w-10 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center">
                      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                    </div>
                    <span className="text-[#475569]">{profile.phone}</span>
                  </a>
                  <div className="flex gap-4">
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="bg-white p-3 rounded-lg hover:bg-[#3b82f6] hover:text-white transition-colors shadow-sm flex items-center justify-center">
                      <GitHubIcon className="h-6 w-6" />
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="bg-white p-3 rounded-lg hover:bg-[#3b82f6] hover:text-white transition-colors shadow-sm flex items-center justify-center">
                      <LinkedInIcon className="h-6 w-6" />
                    </a>
                  </div>
                </div>
              </Card>
            </SlideInLeft>
            <SlideInRight delay={0.3}>
              <Card className="glass-panel p-8 shadow-md">
                <h3 className="text-2xl font-bold mb-6 text-[#0f172a]">Contact Info</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-[#e0f2fe] rounded-lg">
                    <div className="h-10 w-10 rounded-full bg-[#3b82f6]/20 text-[#3b82f6] flex items-center justify-center">
                      <Layout className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-[#475569]">Portfolio</p>
                      <a href={profile.portfolio} target="_blank" rel="noopener noreferrer" className="font-medium text-[#3b82f6] hover:underline">
                        {profile.portfolio}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-[#e0f2fe] rounded-lg">
                    <div className="h-10 w-10 rounded-full bg-[#3b82f6]/20 text-[#3b82f6] flex items-center justify-center">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-[#475569]">Email</p>
                      <p className="font-medium text-[#0f172a]">{profile.email}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </SlideInRight>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-[#cbd5e1] bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <p className="text-[#475569]">© 2024 Vickry Kamaluddin. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="text-[#475569] hover:text-[#3b82f6] transition-colors">Privacy</a>
            <a href="#" className="text-[#475569] hover:text-[#3b82f6] transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
