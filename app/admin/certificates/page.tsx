'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/browser-client';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, Download, Trash2, Plus, Search, X, GraduationCap, Calendar, CheckCircle, AlertCircle, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface Certificate {
  id: string;
  title: string;
  description?: string;
  issuing_organization: string;
  issue_date: string;
  expiry_date?: string;
  credential_id?: string;
  credential_url?: string;
  file_url: string;
  thumbnail_url?: string;
  is_verified: boolean;
  order: number;
  created_at: string;
}

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: 'Curriculum Vitae - Vickry Kamaluddin',
    description: 'Professional CV with education, skills, and experience',
    issuing_organization: 'Self',
    issue_date: new Date().toISOString().split('T')[0],
    expiry_date: '',
    credential_id: '',
    credential_url: '',
    file_url: '/cv.pdf',
  });

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('certificates')
      .select('*')
      .order('order', { ascending: true })
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching certificates:', error);
    } else {
      setCertificates(data || []);
    }
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText('C:\\Users\\vickry19\\Documents\\portfolio-app\\public\\cv.pdf');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    try {
      const supabase = createClient();
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `certificates/${fileName}`;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('public')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('public')
        .getPublicUrl(filePath);

      setFormData({ ...formData, file_url: publicUrl });

      if (formData.title && formData.issuing_organization && formData.issue_date) {
        await saveCertificate();
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  const saveCertificate = async () => {
    if (!formData.title || !formData.issuing_organization || !formData.issue_date || !formData.file_url) {
      alert('Please fill in all required fields');
      return;
    }

    setUploading(true);

    try {
      const supabase = createClient();
      
      const newCertificate = {
        title: formData.title,
        description: formData.description || null,
        issuing_organization: formData.issuing_organization,
        issue_date: formData.issue_date,
        expiry_date: formData.expiry_date || null,
        credential_id: formData.credential_id || null,
        credential_url: formData.credential_url || null,
        file_url: formData.file_url,
        thumbnail_url: null,
        is_verified: false,
        order: certificates.length,
      };

      const { data, error } = await supabase
        .from('certificates')
        .insert([newCertificate])
        .select();

      if (error) throw error;

      setFormData({
        title: 'Curriculum Vitae - Vickry Kamaluddin',
        description: 'Professional CV with education, skills, and experience',
        issuing_organization: 'Self',
        issue_date: new Date().toISOString().split('T')[0],
        expiry_date: '',
        credential_id: '',
        credential_url: '',
        file_url: '/cv.pdf',
      });

      setIsModalOpen(false);
      fetchCertificates();
    } catch (error) {
      console.error('Error saving certificate:', error);
      alert('Failed to save certificate');
    } finally {
      setUploading(false);
    }
  };

  const deleteCertificate = async (id: string) => {
    const supabase = createClient();
    const { error } = await supabase.from('certificates').delete().eq('id', id);

    if (error) {
      console.error('Error deleting certificate:', error);
      alert('Failed to delete certificate');
    } else {
      setCertificates(prev => prev.filter(cert => cert.id !== id));
      setDeleteConfirmId(null);
    }
  };

  const filteredCertificates = certificates.filter(cert =>
    cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cert.issuing_organization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen pt-24 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
              <GraduationCap className="h-10 w-10 text-[#a78bfa]" />
              Certificates
            </h1>
            <p className="text-[#b0b0b0]">Manage your professional certifications</p>
          </div>
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-gradient-to-r from-[#a78bfa] to-[#3b82f6] hover:from-[#8b5cf6] hover:to-[#2563eb] flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            Add Certificate
          </Button>
        </div>

        <Card className="glass-panel p-6 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#b0b0b0]" />
            <input
              type="text"
              placeholder="Search certificates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-4 pl-12 rounded-lg glass-panel focus:ring-2 focus:ring-[#a78bfa] outline-none"
            />
          </div>
        </Card>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-[#a78bfa]"></div>
          </div>
        ) : filteredCertificates.length === 0 ? (
          <div className="text-center py-20 glass-panel rounded-2xl">
            <FileText className="h-20 w-20 text-[#b0b0b0] mx-auto mb-4 opacity-50" />
            <h3 className="text-2xl font-bold mb-2">No certificates yet</h3>
            <p className="text-[#b0b0b0] mb-6">Upload your first professional certificate to showcase your achievements</p>
            <Button
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-r from-[#a78bfa] to-[#3b82f6] hover:from-[#8b5cf6] hover:to-[#2563eb]"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Your First Certificate
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredCertificates.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="glass-card p-6 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      {deleteConfirmId === cert.id ? (
                        <div className="flex gap-2">
                          <Button
                            onClick={() => deleteCertificate(cert.id)}
                            variant="destructive"
                            size="sm"
                            className="bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white"
                          >
                            Yes
                          </Button>
                          <Button
                            onClick={() => setDeleteConfirmId(null)}
                            variant="secondary"
                            size="sm"
                          >
                            No
                          </Button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setDeleteConfirmId(cert.id)}
                          className="p-2 rounded-lg hover:bg-red-500/20 text-[#b0b0b0] hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      )}
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-[#a78bfa] to-[#3b82f6] flex items-center justify-center flex-shrink-0">
                        <FileText className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-xl font-bold line-clamp-1">{cert.title}</h3>
                          {cert.is_verified && <CheckCircle className="h-5 w-5 text-green-400" />}
                        </div>
                        <p className="text-[#a78bfa] text-sm mb-3">{cert.issuing_organization}</p>
                        <div className="space-y-2">
                          {cert.description && (
                            <p className="text-[#b0b0b0] text-sm line-clamp-2">{cert.description}</p>
                          )}
                          <div className="flex items-center gap-2 text-xs text-[#b0b0b0]">
                            <Calendar className="h-4 w-4" />
                            <span>Issued: {formatDate(cert.issue_date)}</span>
                          </div>
                          {cert.expiry_date && (
                            <div className="flex items-center gap-2 text-xs text-[#b0b0b0]">
                              <AlertCircle className="h-4 w-4" />
                              <span>Expires: {formatDate(cert.expiry_date)}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-[#2a2a2a]">
                      <a
                        href={cert.credential_url || cert.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full p-3 rounded-lg bg-[#1a1a24] hover:bg-[#2a2a34] transition-colors text-sm font-medium"
                      >
                        <Download className="h-4 w-4" />
                        View Certificate
                      </a>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </motion.div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative glass-panel p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl"
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 hover:bg-[#a78bfa]/10 rounded-lg transition-colors"
            >
              <X className="h-6 w-6 text-[#b0b0b0]" />
            </button>

            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Plus className="h-6 w-6 text-[#a78bfa]" />
              Add New Certificate
            </h2>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium">Certificate Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-3 rounded-lg glass-panel focus:ring-2 focus:ring-[#a78bfa] outline-none"
                  placeholder="e.g., AWS Certified Developer"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full p-3 rounded-lg glass-panel focus:ring-2 focus:ring-[#a78bfa] outline-none"
                  placeholder="Brief description of the certification"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium">Issuing Organization *</label>
                  <input
                    type="text"
                    value={formData.issuing_organization}
                    onChange={(e) => setFormData({ ...formData, issuing_organization: e.target.value })}
                    className="w-full p-3 rounded-lg glass-panel focus:ring-2 focus:ring-[#a78bfa] outline-none"
                    placeholder="e.g., AWS, Google, Coursera"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium">Issue Date *</label>
                  <input
                    type="date"
                    value={formData.issue_date}
                    onChange={(e) => setFormData({ ...formData, issue_date: e.target.value })}
                    className="w-full p-3 rounded-lg glass-panel focus:ring-2 focus:ring-[#a78bfa] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium">Expiry Date</label>
                  <input
                    type="date"
                    value={formData.expiry_date}
                    onChange={(e) => setFormData({ ...formData, expiry_date: e.target.value })}
                    className="w-full p-3 rounded-lg glass-panel focus:ring-2 focus:ring-[#a78bfa] outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium">Credential ID</label>
                  <input
                    type="text"
                    value={formData.credential_id}
                    onChange={(e) => setFormData({ ...formData, credential_id: e.target.value })}
                    className="w-full p-3 rounded-lg glass-panel focus:ring-2 focus:ring-[#a78bfa] outline-none"
                    placeholder="e.g., ABC123XYZ"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium">Credential URL</label>
                <input
                  type="url"
                  value={formData.credential_url}
                  onChange={(e) => setFormData({ ...formData, credential_url: e.target.value })}
                  className="w-full p-3 rounded-lg glass-panel focus:ring-2 focus:ring-[#a78bfa] outline-none"
                  placeholder="https://..."
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium">Certificate File *</label>
                <div 
                  onClick={copyToClipboard}
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer ${copied ? 'border-green-500 bg-green-500/10' : 'border-[#2a2a2a] hover:border-[#a78bfa] hover:bg-[#a78bfa]/5'}`}
                >
                  <Upload className="h-12 w-12 text-[#b0b0b0] mx-auto mb-4" />
                  <p className="text-sm text-[#b0b0b0] mb-2">{copied ? 'Copied! Paste your file path here' : 'Drag & drop or click to upload'}</p>
                  <p className="text-xs text-[#b0b0b0] mb-4">PDF, JPG, or PNG (max 10MB)</p>
                  <label className="inline-block cursor-pointer">
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    <span className="px-6 py-2 bg-gradient-to-r from-[#a78bfa] to-[#3b82f6] hover:from-[#8b5cf6] hover:to-[#2563eb] rounded-lg transition-colors">
                      Choose File
                    </span>
                  </label>
                </div>
                {copied && (
                  <div className="flex items-center justify-center gap-2 text-green-400 text-sm mt-2">
                    <Copy className="h-4 w-4" />
                    <span>Path copied to clipboard</span>
                  </div>
                )}
                {formData.file_url && (
                  <div className="flex items-center gap-2 text-green-400 text-sm mt-2">
                    <CheckCircle className="h-4 w-4" />
                    File: {formData.file_url}
                  </div>
                )}
              </div>

              <Button
                onClick={saveCertificate}
                disabled={uploading || !formData.title || !formData.issuing_organization || !formData.issue_date || !formData.file_url}
                className="w-full bg-gradient-to-r from-[#a78bfa] to-[#3b82f6] hover:from-[#8b5cf6] hover:to-[#2563eb] py-4 text-lg"
              >
                {uploading ? 'Saving...' : 'Add Certificate'}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
