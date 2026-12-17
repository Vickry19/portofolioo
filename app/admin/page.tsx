'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/browser-client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CollectionField, ContentListEditor } from '@/components/admin/content-list-editor';
import {
  DEFAULT_PORTFOLIO_CONTENT,
  EducationItem,
  ExperienceItem,
  AchievementItem,
  ProjectItem,
  PortfolioContent,
  ProfileContent,
  SkillItem,
  isPortfolioContent,
} from '@/lib/portfolio-content';

type SectionId = 'profile' | 'experience' | 'education' | 'achievements' | 'skills' | 'projects';
type ProfileTextKey = 'name' | 'title' | 'email' | 'portfolio' | 'github' | 'linkedin' | 'phone' | 'whatsapp' | 'summary' | 'cvUrl';
type ProfileListKey = 'aboutParagraphs' | 'highlights';

const sections: Array<{ id: SectionId; label: string }> = [
  { id: 'profile', label: 'Profil & Kontak' },
  { id: 'experience', label: 'Pengalaman' },
  { id: 'education', label: 'Pendidikan' },
  { id: 'achievements', label: 'Pencapaian' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Proyek' },
];

const experienceFields: CollectionField<ExperienceItem>[] = [
  { name: 'role', label: 'Posisi', getValue: (item) => item.role, setValue: (item, value) => ({ ...item, role: value }) },
  { name: 'company', label: 'Perusahaan / Proyek', getValue: (item) => item.company, setValue: (item, value) => ({ ...item, company: value }) },
  { name: 'period', label: 'Periode', getValue: (item) => item.period, setValue: (item, value) => ({ ...item, period: value }) },
  { name: 'description', label: 'Deskripsi', multiline: true, getValue: (item) => item.description, setValue: (item, value) => ({ ...item, description: value }) },
  { name: 'tech', label: 'Teknologi (satu per baris)', multiline: true, getValue: (item) => item.tech.join('\n'), setValue: (item, value) => ({ ...item, tech: splitLines(value) }) },
];

const educationFields: CollectionField<EducationItem>[] = [
  { name: 'degree', label: 'Gelar', getValue: (item) => item.degree, setValue: (item, value) => ({ ...item, degree: value }) },
  { name: 'school', label: 'Institusi', getValue: (item) => item.school, setValue: (item, value) => ({ ...item, school: value }) },
  { name: 'period', label: 'Periode', getValue: (item) => item.period, setValue: (item, value) => ({ ...item, period: value }) },
  { name: 'details', label: 'Detail', multiline: true, getValue: (item) => item.details, setValue: (item, value) => ({ ...item, details: value }) },
];

const achievementFields: CollectionField<AchievementItem>[] = [
  { name: 'title', label: 'Nama pencapaian', getValue: (item) => item.title, setValue: (item, value) => ({ ...item, title: value }) },
  { name: 'organization', label: 'Organisasi', getValue: (item) => item.organization, setValue: (item, value) => ({ ...item, organization: value }) },
  { name: 'date', label: 'Tahun / tanggal', getValue: (item) => item.date, setValue: (item, value) => ({ ...item, date: value }) },
  { name: 'category', label: 'Kategori / keterangan', getValue: (item) => item.category, setValue: (item, value) => ({ ...item, category: value }) },
  { name: 'project', label: 'Proyek terkait', getValue: (item) => item.project, setValue: (item, value) => ({ ...item, project: value }) },
];

const skillFields: CollectionField<SkillItem>[] = [
  { name: 'category', label: 'Kategori', getValue: (item) => item.category, setValue: (item, value) => ({ ...item, category: value }) },
  { name: 'items', label: 'Skills (satu per baris)', multiline: true, getValue: (item) => item.items.join('\n'), setValue: (item, value) => ({ ...item, items: splitLines(value) }) },
];

const projectFields: CollectionField<ProjectItem>[] = [
  { name: 'title', label: 'Nama proyek', getValue: (item) => item.title, setValue: (item, value) => ({ ...item, title: value }) },
  { name: 'short', label: 'Ringkasan', getValue: (item) => item.short, setValue: (item, value) => ({ ...item, short: value }) },
  { name: 'description', label: 'Deskripsi lengkap', multiline: true, getValue: (item) => item.description, setValue: (item, value) => ({ ...item, description: value }) },
  { name: 'tech', label: 'Teknologi (satu per baris)', multiline: true, getValue: (item) => item.tech.join('\n'), setValue: (item, value) => ({ ...item, tech: splitLines(value) }) },
  { name: 'githubUrl', label: 'URL GitHub', getValue: (item) => item.githubUrl, setValue: (item, value) => ({ ...item, githubUrl: value }) },
  { name: 'liveUrl', label: 'URL demo', getValue: (item) => item.liveUrl, setValue: (item, value) => ({ ...item, liveUrl: value }) },
];

const profileFields: Array<{ key: ProfileTextKey; label: string; type?: string }> = [
  { key: 'name', label: 'Nama' },
  { key: 'title', label: 'Jabatan / profesi' },
  { key: 'email', label: 'Email', type: 'email' },
  { key: 'phone', label: 'Nomor telepon' },
  { key: 'whatsapp', label: 'Nomor WhatsApp internasional' },
  { key: 'portfolio', label: 'URL portofolio', type: 'url' },
  { key: 'github', label: 'URL GitHub', type: 'url' },
  { key: 'linkedin', label: 'URL LinkedIn', type: 'url' },
];

function splitLines(value: string) {
  return value.split('\n').map((line) => line.trim()).filter(Boolean);
}

function createExperience(): ExperienceItem {
  return { role: '', company: '', period: '', description: '', tech: [], icon: 'cpu' };
}

function createEducation(): EducationItem {
  return { degree: '', school: '', period: '', details: '', icon: 'graduation' };
}

function createAchievement(): AchievementItem {
  return { title: '', organization: '', project: '', category: '', date: '', icon: 'award' };
}

function createSkill(): SkillItem {
  return { category: '', items: [], icon: 'code' };
}

function createProject(): ProjectItem {
  return { title: '', description: '', short: '', tech: [], githubUrl: '', liveUrl: '', icon: 'layout' };
}

export default function AdminDashboardPage() {
  const [content, setContent] = useState<PortfolioContent>(DEFAULT_PORTFOLIO_CONTENT);
  const [activeSection, setActiveSection] = useState<SectionId>('profile');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingCv, setUploadingCv] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  useEffect(() => {
    let active = true;

    const loadContent = async () => {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from('portfolio_content')
          .select('content')
          .eq('id', 'main')
          .maybeSingle();

        if (error) throw error;
        if (!data || !isPortfolioContent(data.content)) {
          throw new Error('Konten awal belum tersedia. Jalankan SQL migration Supabase terlebih dahulu.');
        }

        if (active) {
          setContent(data.content);
          setMessage(null);
        }
      } catch (error) {
        console.error('Gagal memuat konten portofolio:', error);
        if (active) {
          setMessage({
            type: 'error',
            text: error instanceof Error ? error.message : 'Gagal memuat konten portofolio.',
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadContent();
    return () => {
      active = false;
    };
  }, []);

  const updateProfileField = (key: ProfileTextKey, value: string) => {
    setContent((current) => ({ ...current, profile: { ...current.profile, [key]: value } }));
    setMessage(null);
  };

  const updateProfileList = (key: ProfileListKey, value: string) => {
    setContent((current) => ({
      ...current,
      profile: { ...current.profile, [key]: splitLines(value) },
    }));
    setMessage(null);
  };

  const saveContent = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('portfolio_content')
        .upsert({ id: 'main', content, updated_at: new Date().toISOString() });

      if (error) throw error;
      setMessage({ type: 'success', text: 'Perubahan berhasil disimpan dan langsung tampil di website.' });
    } catch (error) {
      console.error('Gagal menyimpan konten portofolio:', error);
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Gagal menyimpan konten portofolio.',
      });
    } finally {
      setSaving(false);
    }
  };

  const uploadCv = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setMessage({ type: 'error', text: 'Ukuran CV maksimal 10 MB.' });
      return;
    }

    setUploadingCv(true);
    setMessage(null);
    try {
      const supabase = createClient();
      const extension = file.name.split('.').pop()?.replace(/[^a-zA-Z0-9]/g, '') || 'pdf';
      const path = `cv/${crypto.randomUUID()}.${extension}`;
      const { error } = await supabase.storage.from('public').upload(path, file, {
        contentType: file.type || undefined,
      });
      if (error) throw error;

      const { data } = supabase.storage.from('public').getPublicUrl(path);
      updateProfileField('cvUrl', data.publicUrl);
      setMessage({ type: 'success', text: 'CV terunggah. Tekan Simpan Perubahan agar tautan baru dipublikasikan.' });
    } catch (error) {
      console.error('Gagal mengunggah CV:', error);
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Gagal mengunggah CV.',
      });
    } finally {
      setUploadingCv(false);
    }
  };

  const updateCollection = <K extends 'experience' | 'education' | 'achievements' | 'projects' | 'skills',>(
    key: K,
    items: PortfolioContent[K],
  ) => {
    setContent((current) => ({ ...current, [key]: items }));
    setMessage(null);
  };

  const renderProfile = (profile: ProfileContent) => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Profil & Kontak</h2>
        <p className="mt-1 text-sm text-[#64748b]">Atur informasi yang tampil di bagian hero, about, dan kontak.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {profileFields.map((field) => (
          <label key={field.key} className="space-y-1 text-sm">
            <span className="font-medium">{field.label}</span>
            <input
              type={field.type ?? 'text'}
              value={profile[field.key]}
              onChange={(event) => updateProfileField(field.key, event.target.value)}
              className="w-full rounded-lg border border-[#cbd5e1] bg-white p-3 text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
            />
          </label>
        ))}
        <label className="space-y-1 text-sm md:col-span-2">
          <span className="font-medium">Ringkasan hero</span>
          <textarea
            value={profile.summary}
            onChange={(event) => updateProfileField('summary', event.target.value)}
            rows={3}
            className="w-full rounded-lg border border-[#cbd5e1] bg-white p-3 text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
          />
        </label>
        <label className="space-y-1 text-sm md:col-span-2">
          <span className="font-medium">Tentang Saya (satu paragraf per baris)</span>
          <textarea
            value={profile.aboutParagraphs.join('\n')}
            onChange={(event) => updateProfileList('aboutParagraphs', event.target.value)}
            rows={5}
            className="w-full rounded-lg border border-[#cbd5e1] bg-white p-3 text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
          />
        </label>
        <label className="space-y-1 text-sm md:col-span-2">
          <span className="font-medium">Keahlian utama (satu per baris)</span>
          <textarea
            value={profile.highlights.join('\n')}
            onChange={(event) => updateProfileList('highlights', event.target.value)}
            rows={4}
            className="w-full rounded-lg border border-[#cbd5e1] bg-white p-3 text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
          />
        </label>
        <label className="space-y-1 text-sm md:col-span-2">
          <span className="font-medium">URL CV</span>
          <input
            type="text"
            value={profile.cvUrl}
            onChange={(event) => updateProfileField('cvUrl', event.target.value)}
            className="w-full rounded-lg border border-[#cbd5e1] bg-white p-3 text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
          />
        </label>
        <label className="space-y-2 text-sm md:col-span-2">
          <span className="font-medium">Unggah CV (PDF, JPG, atau PNG; maksimal 10 MB)</span>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            disabled={uploadingCv}
            onChange={uploadCv}
            className="block w-full rounded-lg border border-[#cbd5e1] bg-white p-3 text-[#0f172a] file:mr-4 file:rounded-md file:border-0 file:bg-[#3b82f6] file:px-4 file:py-2 file:text-white"
          />
        </label>
      </div>
    </div>
  );

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'profile':
        return renderProfile(content.profile);
      case 'experience':
        return (
          <ContentListEditor
            title="Pengalaman"
            items={content.experience}
            fields={experienceFields}
            createItem={createExperience}
            itemLabel={(item) => item.role || 'Pengalaman baru'}
            onChange={(items) => updateCollection('experience', items)}
          />
        );
      case 'education':
        return (
          <ContentListEditor
            title="Pendidikan"
            items={content.education}
            fields={educationFields}
            createItem={createEducation}
            itemLabel={(item) => item.degree || 'Pendidikan baru'}
            onChange={(items) => updateCollection('education', items)}
          />
        );
      case 'achievements':
        return (
          <ContentListEditor
            title="Pencapaian"
            items={content.achievements}
            fields={achievementFields}
            createItem={createAchievement}
            itemLabel={(item) => item.title || 'Pencapaian baru'}
            onChange={(items) => updateCollection('achievements', items)}
          />
        );
      case 'skills':
        return (
          <ContentListEditor
            title="Skills"
            items={content.skills}
            fields={skillFields}
            createItem={createSkill}
            itemLabel={(item) => item.category || 'Kategori baru'}
            onChange={(items) => updateCollection('skills', items)}
          />
        );
      case 'projects':
        return (
          <ContentListEditor
            title="Proyek"
            items={content.projects}
            fields={projectFields}
            createItem={createProject}
            itemLabel={(item) => item.title || 'Proyek baru'}
            onChange={(items) => updateCollection('projects', items)}
          />
        );
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-t-2 border-[#3b82f6]" />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#3b82f6]">Portfolio CMS</p>
          <h1 className="mt-2 text-4xl font-bold">Kelola Konten</h1>
          <p className="mt-2 text-[#64748b]">Perubahan akan langsung ditampilkan di website publik setelah disimpan.</p>
        </div>
        <Link
          href="/admin/certificates"
          className="inline-flex h-10 items-center justify-center rounded-lg border border-[#3b82f6] px-4 font-medium text-[#3b82f6] hover:bg-[#3b82f6] hover:text-white"
        >
          Kelola Sertifikat
        </Link>
      </header>

      {message && (
        <div
          role="status"
          className={`rounded-lg border p-4 text-sm ${
            message.type === 'error'
              ? 'border-red-300 bg-red-50 text-red-800'
              : 'border-green-300 bg-green-50 text-green-800'
          }`}
        >
          {message.text}
        </div>
      )}

      <Card className="space-y-6 p-5 md:p-8">
        <nav className="flex flex-wrap gap-2 border-b border-[#e2e8f0] pb-4" aria-label="Bagian konten">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => setActiveSection(section.id)}
              aria-current={activeSection === section.id ? 'page' : undefined}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeSection === section.id
                  ? 'bg-[#3b82f6] text-white'
                  : 'bg-[#f1f5f9] text-[#334155] hover:bg-[#dbeafe]'
              }`}
            >
              {section.label}
            </button>
          ))}
        </nav>

        <form onSubmit={saveContent} className="space-y-8">
          {renderActiveSection()}
          <div className="flex justify-end border-t border-[#e2e8f0] pt-5">
            <Button type="submit" disabled={saving || uploadingCv} className="min-w-40">
              {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
