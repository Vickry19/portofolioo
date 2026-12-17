'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Award, ArrowUpRight, Briefcase, CheckCircle, Code, Cpu, Database, Download, GraduationCap, Layout, Mail, Smartphone, Zap, type LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { FadeIn, SlideInLeft, SlideInRight, Float, ZoomIn } from '@/components/ui/motion';
import { GitHubIcon, LinkedInIcon } from '@/components/social-icons';
import { createClient } from '@/lib/supabase/browser-client';
import {
  DEFAULT_CERTIFICATES,
  DEFAULT_PORTFOLIO_CONTENT,
  CertificateRecord,
  isCertificateRecord,
  isPortfolioContent,
  PortfolioContent,
} from '@/lib/portfolio-content';

const iconComponents: Record<string, LucideIcon> = {
  award: Award,
  code: Code,
  cpu: Cpu,
  database: Database,
  graduation: GraduationCap,
  layout: Layout,
  smartphone: Smartphone,
  zap: Zap,
};

const highlightIcons = [Code, Smartphone, Database, Zap, CheckCircle, Award];

function renderIcon(name: string, className: string) {
  const Icon = iconComponents[name] ?? Layout;
  return <Icon className={className} />;
}

function formatCertificateDate(date: string | null) {
  if (!date) return '-';
  return new Date(`${date}T12:00:00`).toLocaleDateString('id-ID', {
    month: 'long',
    year: 'numeric',
  });
}

export default function Home() {
  const [content, setContent] = useState<PortfolioContent>(DEFAULT_PORTFOLIO_CONTENT);
  const [certificates, setCertificates] = useState<CertificateRecord[]>(DEFAULT_CERTIFICATES);

  useEffect(() => {
    let active = true;

    const loadPortfolio = async () => {
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        console.error('Supabase public environment variables are missing; showing default portfolio content.');
        return;
      }

      try {
        const supabase = createClient();
        const [contentResult, certificatesResult] = await Promise.all([
          supabase.from('portfolio_content').select('content').eq('id', 'main').maybeSingle(),
          supabase.from('certificates').select('*').order('order', { ascending: true }),
        ]);

        if (contentResult.error) {
          console.error('Could not load portfolio content:', contentResult.error);
        } else if (contentResult.data && isPortfolioContent(contentResult.data.content) && active) {
          setContent(contentResult.data.content);
        } else if (contentResult.data) {
          console.error('Portfolio content from Supabase has an invalid shape.');
        }

        if (certificatesResult.error) {
          console.error('Could not load certificates:', certificatesResult.error);
        } else if (certificatesResult.data?.every(isCertificateRecord) && active) {
          setCertificates(certificatesResult.data);
        } else if (certificatesResult.data) {
          console.error('Certificate data from Supabase has an invalid shape.');
        }
      } catch (error) {
        console.error('Could not connect to Supabase; showing default portfolio content:', error);
      }
    };

    void loadPortfolio();
    return () => {
      active = false;
    };
  }, []);

  const { profile, experience, education, achievements, projects, skills } = content;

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
                  {profile.title}
                </div>
              </FadeIn>
              <FadeIn delay={0.2}>
                <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                  Hi, I'm <span className="bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] bg-clip-text text-transparent">{profile.name.split(' ')[0]}</span>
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
                    href={profile.cvUrl}
                    download={profile.cvUrl.startsWith('/') ? `${profile.name.replace(/\s+/g, '-')}-CV.pdf` : undefined}
                    target={profile.cvUrl.startsWith('http') ? '_blank' : undefined}
                    rel={profile.cvUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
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
                {profile.aboutParagraphs.map((paragraph, index) => (
                  <p key={index} className={`text-[#475569] leading-relaxed ${index < profile.aboutParagraphs.length - 1 ? 'mb-6' : ''}`}>
                    {paragraph}
                  </p>
                ))}
              </Card>
            </SlideInLeft>
            <SlideInRight delay={0.3}>
              <div className="space-y-4">
                {profile.highlights.map((label, i) => {
                  const HighlightIcon = highlightIcons[i % highlightIcons.length];
                  return (
                  <FadeIn key={i} delay={i * 0.1}>
                    <Card className="glass-card p-4 flex items-center gap-4 hover:bg-blue-50 transition-colors">
                      <div className="h-10 w-10 rounded-lg bg-[#3b82f6]/20 text-[#3b82f6] flex items-center justify-center">
                        <HighlightIcon className="h-5 w-5" />
                      </div>
                      <span className="text-lg font-medium">{label}</span>
                    </Card>
                  </FadeIn>
                  );
                })}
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
                      {renderIcon(edu.icon, 'h-8 w-8')}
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
                      {renderIcon(item.icon, 'h-8 w-8')}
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
              <FadeIn key={cert.id} delay={i * 0.05}>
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
                    <div className="flex items-center gap-2">
                      {cert.is_verified && <CheckCircle className="h-4 w-4 text-green-600" aria-label="Terverifikasi" />}
                      {cert.level && <span className="text-xs font-bold text-[#10b981] bg-[#e0f2fe] px-2 py-1 rounded">{cert.level}</span>}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-[#0f172a]">{cert.title}</h3>
                  <p className="text-[#3b82f6] text-sm mb-2">{cert.issuing_organization}</p>
                  <p className="text-[#475569] text-sm">{formatCertificateDate(cert.issue_date)}</p>
                  {(cert.credential_url || cert.file_url) && (
                    <a
                      href={cert.credential_url || cert.file_url || undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block text-sm font-medium text-[#3b82f6] hover:underline"
                    >
                      Lihat sertifikat
                    </a>
                  )}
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
                    <div className="text-[#3b82f6]">{renderIcon(project.icon, 'h-12 w-12')}</div>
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
                    {project.description && <p className="mb-4 text-sm text-[#64748b]">{project.description}</p>}
                    <div className="flex gap-4">
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#475569] hover:text-[#3b82f6] transition-colors">
                          <GitHubIcon className="h-4 w-4" /> Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#475569] hover:text-[#3b82f6] transition-colors">
                          <ArrowUpRight className="h-4 w-4" /> Live Demo
                        </a>
                      )}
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
                      {renderIcon(skill.icon, 'h-6 w-6')}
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
          <p className="text-[#475569]">© 2024 {profile.name}. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="text-[#475569] hover:text-[#3b82f6] transition-colors">Privacy</a>
            <a href="#" className="text-[#475569] hover:text-[#3b82f6] transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
