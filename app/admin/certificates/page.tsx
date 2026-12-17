'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Calendar,
  CheckCircle,
  FileText,
  GraduationCap,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/browser-client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { isCertificateRecord, type CertificateRecord } from '@/lib/portfolio-content';

interface CertificateForm {
  title: string;
  description: string;
  issuing_organization: string;
  issue_date: string;
  expiry_date: string;
  credential_id: string;
  credential_url: string;
  file_url: string;
  category: string;
  level: string;
  is_verified: boolean;
}

const emptyForm = (): CertificateForm => ({
  title: '',
  description: '',
  issuing_organization: '',
  issue_date: '',
  expiry_date: '',
  credential_id: '',
  credential_url: '',
  file_url: '',
  category: '',
  level: '',
  is_verified: false,
});

function formatDate(dateString: string | null) {
  if (!dateString) return 'Tanggal tidak dicantumkan';
  return new Date(`${dateString}T12:00:00`).toLocaleDateString('id-ID', {
    month: 'long',
    year: 'numeric',
  });
}

function errorText(error: unknown) {
  return error instanceof Error ? error.message : 'Terjadi kesalahan. Silakan coba lagi.';
}

async function fetchCertificates() {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .order('order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) throw error;
  const records = data ?? [];
  if (!records.every(isCertificateRecord)) {
    throw new Error('Data sertifikat tidak sesuai skema. Jalankan SQL migration terbaru.');
  }
  return records;
}

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [form, setForm] = useState<CertificateForm>(emptyForm);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    fetchCertificates()
      .then((records) => {
        if (active) setCertificates(records);
      })
      .catch((error: unknown) => {
        console.error('Gagal memuat sertifikat:', error);
        if (active) setMessage({ type: 'error', text: errorText(error) });
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const reloadCertificates = async () => {
    try {
      setCertificates(await fetchCertificates());
    } catch (error) {
      console.error('Gagal memuat ulang sertifikat:', error);
      setMessage({ type: 'error', text: errorText(error) });
    }
  };

  const updateForm = <K extends keyof CertificateForm>(key: K, value: CertificateForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const openNewCertificate = () => {
    setEditingId(null);
    setForm(emptyForm());
    setMessage(null);
    setIsModalOpen(true);
  };

  const openEditCertificate = (certificate: CertificateRecord) => {
    setEditingId(certificate.id);
    setForm({
      title: certificate.title,
      description: certificate.description ?? '',
      issuing_organization: certificate.issuing_organization,
      issue_date: certificate.issue_date ?? '',
      expiry_date: certificate.expiry_date ?? '',
      credential_id: certificate.credential_id ?? '',
      credential_url: certificate.credential_url ?? '',
      file_url: certificate.file_url ?? '',
      category: certificate.category ?? '',
      level: certificate.level ?? '',
      is_verified: certificate.is_verified,
    });
    setMessage(null);
    setIsModalOpen(true);
  };

  const uploadFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setMessage({ type: 'error', text: 'Ukuran file maksimal 10 MB.' });
      return;
    }

    const extension = file.name.split('.').pop()?.toLowerCase() ?? '';
    if (!['pdf', 'jpg', 'jpeg', 'png'].includes(extension)) {
      setMessage({ type: 'error', text: 'Format file harus PDF, JPG, atau PNG.' });
      return;
    }

    setUploadingFile(true);
    setMessage(null);
    try {
      const supabase = createClient();
      const path = `certificates/${crypto.randomUUID()}.${extension}`;
      const { error } = await supabase.storage.from('public').upload(path, file, {
        contentType: file.type || undefined,
      });
      if (error) throw error;

      const { data } = supabase.storage.from('public').getPublicUrl(path);
      updateForm('file_url', data.publicUrl);
      setMessage({ type: 'success', text: 'File sertifikat terunggah. Simpan formulir untuk menerbitkannya.' });
    } catch (error) {
      console.error('Gagal mengunggah sertifikat:', error);
      setMessage({ type: 'error', text: errorText(error) });
    } finally {
      setUploadingFile(false);
    }
  };

  const saveCertificate = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.title.trim() || !form.issuing_organization.trim()) {
      setMessage({ type: 'error', text: 'Judul dan organisasi penerbit wajib diisi.' });
      return;
    }

    setSaving(true);
    setMessage(null);

    const payload = {
      title: form.title.trim(),
      description: form.description.trim() || null,
      issuing_organization: form.issuing_organization.trim(),
      issue_date: form.issue_date || null,
      expiry_date: form.expiry_date || null,
      credential_id: form.credential_id.trim() || null,
      credential_url: form.credential_url.trim() || null,
      file_url: form.file_url.trim() || null,
      thumbnail_url: null,
      is_verified: form.is_verified,
      category: form.category.trim() || null,
      level: form.level.trim() || null,
    };

    try {
      const supabase = createClient();
      const result = editingId
        ? await supabase.from('certificates').update(payload).eq('id', editingId)
        : await supabase.from('certificates').insert({ ...payload, order: certificates.length });

      if (result.error) throw result.error;
      setIsModalOpen(false);
      setForm(emptyForm());
      setMessage({ type: 'success', text: 'Sertifikat berhasil disimpan dan tampil di website.' });
      await reloadCertificates();
    } catch (error) {
      console.error('Gagal menyimpan sertifikat:', error);
      setMessage({ type: 'error', text: errorText(error) });
    } finally {
      setSaving(false);
    }
  };

  const deleteCertificate = async (certificate: CertificateRecord) => {
    try {
      const supabase = createClient();
      const { error } = await supabase.from('certificates').delete().eq('id', certificate.id);
      if (error) throw error;

      setCertificates((current) => current.filter((item) => item.id !== certificate.id));
      setDeleteConfirmId(null);
      setMessage({ type: 'success', text: 'Sertifikat berhasil dihapus.' });
    } catch (error) {
      console.error('Gagal menghapus sertifikat:', error);
      setMessage({ type: 'error', text: errorText(error) });
    }
  };

  const moveCertificate = async (certificateId: string, offset: number) => {
    const index = certificates.findIndex((certificate) => certificate.id === certificateId);
    const destination = index + offset;
    if (destination < 0 || destination >= certificates.length) return;

    const reordered = [...certificates];
    [reordered[index], reordered[destination]] = [reordered[destination], reordered[index]];
    const updated = reordered.map((certificate, order) => ({ ...certificate, order }));
    setCertificates(updated);

    try {
      const supabase = createClient();
      const results = await Promise.all(updated.map(({ id, order }) => (
        supabase.from('certificates').update({ order }).eq('id', id)
      )));
      const failed = results.find((result) => result.error);
      if (failed?.error) throw failed.error;
    } catch (error) {
      console.error('Gagal mengurutkan sertifikat:', error);
      setMessage({ type: 'error', text: errorText(error) });
      await reloadCertificates();
    }
  };

  const filteredCertificates = certificates.filter((certificate) => (
    certificate.title.toLowerCase().includes(searchQuery.toLowerCase())
    || certificate.issuing_organization.toLowerCase().includes(searchQuery.toLowerCase())
  ));

  const formFields: Array<{
    key: Exclude<keyof CertificateForm, 'is_verified'>;
    label: string;
    type?: string;
    required?: boolean;
    multiline?: boolean;
  }> = [
    { key: 'title', label: 'Judul sertifikat', required: true },
    { key: 'issuing_organization', label: 'Organisasi penerbit', required: true },
    { key: 'issue_date', label: 'Tanggal terbit', type: 'date' },
    { key: 'expiry_date', label: 'Tanggal kedaluwarsa', type: 'date' },
    { key: 'category', label: 'Kategori (mis. networking, mobile, ai)' },
    { key: 'level', label: 'Level' },
    { key: 'credential_id', label: 'ID kredensial' },
    { key: 'credential_url', label: 'URL kredensial', type: 'url' },
    { key: 'description', label: 'Deskripsi', multiline: true },
  ];

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#3b82f6]">Portfolio CMS</p>
          <h1 className="mt-2 flex items-center gap-3 text-4xl font-bold">
            <GraduationCap className="h-9 w-9" />
            Sertifikat
          </h1>
          <p className="mt-2 text-[#64748b]">Tambah, edit, urutkan, dan hapus sertifikat yang tampil di website.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin" className="inline-flex h-10 items-center rounded-lg border border-[#3b82f6] px-4 font-medium text-[#3b82f6] hover:bg-[#3b82f6] hover:text-white">
            Dashboard
          </Link>
          <Button type="button" onClick={openNewCertificate}>
            <Plus className="mr-2 h-4 w-4" />
            Tambah Sertifikat
          </Button>
        </div>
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

      <Card className="p-5">
        <label className="relative block">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#64748b]" />
          <input
            type="search"
            placeholder="Cari sertifikat..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="w-full rounded-lg border border-[#cbd5e1] p-3 pl-12 text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
          />
        </label>
      </Card>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-t-2 border-[#3b82f6]" />
        </div>
      ) : filteredCertificates.length === 0 ? (
        <Card className="py-16 text-center">
          <FileText className="mx-auto mb-4 h-14 w-14 text-[#94a3b8]" />
          <h2 className="text-2xl font-bold">Belum ada sertifikat</h2>
          <p className="mt-2 text-[#64748b]">Tambah sertifikat pertama untuk ditampilkan pada website.</p>
          <Button type="button" className="mt-6" onClick={openNewCertificate}>
            <Plus className="mr-2 h-4 w-4" />
            Tambah Sertifikat
          </Button>
        </Card>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredCertificates.map((certificate) => {
            const orderIndex = certificates.findIndex((item) => item.id === certificate.id);
            return (
            <Card key={certificate.id} className="space-y-4 p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-[#dbeafe] p-3 text-[#2563eb]">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold">{certificate.title}</h2>
                    <p className="text-sm text-[#3b82f6]">{certificate.issuing_organization}</p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#64748b]">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(certificate.issue_date)}
                    </p>
                  </div>
                </div>
                {certificate.is_verified && <CheckCircle className="h-5 w-5 text-green-600" aria-label="Terverifikasi" />}
              </div>

              {certificate.description && <p className="text-sm text-[#475569]">{certificate.description}</p>}
              <div className="flex flex-wrap gap-2 text-xs">
                {certificate.category && <span className="rounded-full bg-[#eff6ff] px-3 py-1 text-[#1d4ed8]">{certificate.category}</span>}
                {certificate.level && <span className="rounded-full bg-[#ecfdf5] px-3 py-1 text-[#047857]">{certificate.level}</span>}
                {certificate.file_url && <span className="rounded-full bg-[#f1f5f9] px-3 py-1 text-[#475569]">File terlampir</span>}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8f0] pt-4">
                <div className="flex gap-2">
                  <Button type="button" variant="outline" size="icon" aria-label="Pindah ke atas" disabled={orderIndex === 0} onClick={() => void moveCertificate(certificate.id, -1)}>
                    <ArrowUp className="h-4 w-4" />
                  </Button>
                  <Button type="button" variant="outline" size="icon" aria-label="Pindah ke bawah" disabled={orderIndex === certificates.length - 1} onClick={() => void moveCertificate(certificate.id, 1)}>
                    <ArrowDown className="h-4 w-4" />
                  </Button>
                  <Button type="button" variant="outline" onClick={() => openEditCertificate(certificate)}>
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                </div>
                {deleteConfirmId === certificate.id ? (
                  <div className="flex gap-2">
                    <Button type="button" variant="destructive" onClick={() => void deleteCertificate(certificate)}>Hapus</Button>
                    <Button type="button" variant="secondary" onClick={() => setDeleteConfirmId(null)}>Batal</Button>
                  </div>
                ) : (
                  <Button type="button" variant="ghost" onClick={() => setDeleteConfirmId(certificate.id)}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    Hapus
                  </Button>
                )}
              </div>
            </Card>
            );
          })}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-slate-950/60 p-4">
          <button
            type="button"
            aria-label="Tutup formulir"
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0"
          />
          <div className="relative z-10 flex min-h-full items-center justify-center py-4">
            <Card
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-dialog-title"
              className="my-auto max-h-[calc(100vh-2rem)] w-full max-w-3xl overflow-y-auto p-6 text-slate-900 shadow-2xl md:p-8"
              style={{ backgroundColor: '#ffffff' }}
            >
              <div className="mb-6 flex items-center justify-between gap-4">
                <h2 id="certificate-dialog-title" className="text-2xl font-bold">
                  {editingId ? 'Edit Sertifikat' : 'Tambah Sertifikat'}
                </h2>
                <Button type="button" variant="ghost" size="icon" aria-label="Tutup" onClick={() => setIsModalOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <form onSubmit={saveCertificate} className="space-y-5">
                <div className="grid gap-4 md:grid-cols-2">
                  {formFields.map((field) => (
                    <label key={field.key} className={`space-y-1 text-sm ${field.multiline ? 'md:col-span-2' : ''}`}>
                      <span className="font-medium">{field.label}{field.required ? ' *' : ''}</span>
                      {field.multiline ? (
                        <textarea
                          rows={3}
                          value={form[field.key]}
                          onChange={(event) => updateForm(field.key, event.target.value)}
                          className="w-full rounded-lg border border-[#cbd5e1] p-3 text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                        />
                      ) : (
                        <input
                          type={field.type ?? 'text'}
                          required={field.required}
                          value={form[field.key]}
                          onChange={(event) => updateForm(field.key, event.target.value)}
                          className="w-full rounded-lg border border-[#cbd5e1] p-3 text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                        />
                      )}
                    </label>
                  ))}
                </div>

                <label className="flex items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={form.is_verified}
                    onChange={(event) => updateForm('is_verified', event.target.checked)}
                    className="h-4 w-4 accent-[#3b82f6]"
                  />
                  Tandai sebagai sertifikat terverifikasi
                </label>

                <div className="space-y-3 rounded-lg border border-dashed border-[#94a3b8] p-5">
                  <label className="flex items-center gap-2 font-medium">
                    <Upload className="h-5 w-5 text-[#3b82f6]" />
                    File sertifikat (opsional, PDF/JPG/PNG, maksimal 10 MB)
                  </label>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    disabled={uploadingFile}
                    onChange={uploadFile}
                    className="block w-full text-sm file:mr-4 file:rounded-md file:border-0 file:bg-[#3b82f6] file:px-4 file:py-2 file:text-white"
                  />
                  {form.file_url && (
                    <p className="flex items-center gap-2 break-all text-sm text-green-700">
                      <CheckCircle className="h-4 w-4 flex-shrink-0" />
                      File sudah diunggah
                    </p>
                  )}
                  {!form.file_url && !form.credential_url && (
                    <p className="flex items-center gap-2 text-xs text-[#64748b]">
                      <AlertCircle className="h-4 w-4" />
                      Anda dapat mengunggah file atau mengisi URL kredensial.
                    </p>
                  )}
                </div>

                {message && (
                  <p role="status" className={`rounded-lg p-3 text-sm ${message.type === 'error' ? 'bg-red-50 text-red-800' : 'bg-green-50 text-green-800'}`}>
                    {message.text}
                  </p>
                )}

                <div className="flex justify-end gap-3">
                  <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Batal</Button>
                  <Button type="submit" disabled={saving || uploadingFile}>
                    {saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Simpan Sertifikat'}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
