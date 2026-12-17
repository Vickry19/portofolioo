'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/browser-client';
import { ADMIN_EMAIL } from '@/lib/admin-access';
import type { User } from '@supabase/supabase-js';
import { usePathname, useRouter } from 'next/navigation';
import { GraduationCap, LayoutDashboard, LogOut, Menu, X } from 'lucide-react';
import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const supabase = createClient();
    
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    };

    getUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!loading && !user && pathname !== '/admin/login') router.replace('/admin/login');
  }, [loading, pathname, router, user]);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/');
  };

  if (pathname === '/admin/login') {
    return children;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f0f9ff] text-[#0f172a] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-[#3b82f6]"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  if (user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f0f9ff] px-6 text-[#0f172a]">
        <div className="max-w-md rounded-xl border border-red-200 bg-white p-8 text-center shadow-lg">
          <h1 className="text-2xl font-bold">Akses admin dibatasi</h1>
          <p className="mt-3 text-[#475569]">
            Akun {ADMIN_EMAIL} yang memiliki izin untuk mengelola konten portofolio.
          </p>
          <button
            onClick={handleSignOut}
            className="mt-6 rounded-lg bg-[#3b82f6] px-5 py-3 font-medium text-white hover:bg-[#2563eb]"
          >
            Keluar dari akun ini
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f0f9ff] text-[#0f172a]">
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel px-6 py-4 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] bg-clip-text text-transparent hidden md:block">
              Admin
            </h1>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover:bg-[#3b82f6]/10 rounded-lg"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
          
          <div className={`md:flex items-center gap-4 ${isMobileMenuOpen ? 'absolute top-full left-0 right-0 bg-[#f0f9ff] border-b border-[#cbd5e1] p-4 md:static md:absolute md:top-auto md:left-auto md:right-auto md:p-0 md:bg-transparent md:border-none flex flex-col gap-2' : 'hidden md:flex'}`}>
            <div className="flex flex-col md:flex-row gap-1 md:gap-4">
              <Link 
                href="/admin" 
                className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-[#3b82f6]/10 text-[#3b82f6] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <LayoutDashboard className="h-5 w-5" />
                Dashboard
              </Link>
              <Link 
                href="/admin/certificates" 
                className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-[#3b82f6]/10 text-[#3b82f6] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <GraduationCap className="h-5 w-5" />
                Certificates
              </Link>
            </div>
            <div className="md:border-l md:pl-4 md:border-[#cbd5e1] flex items-center gap-4 mt-2 md:mt-0">
              <span className="text-sm text-[#475569] hidden md:block">{user.email}</span>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-[#cbd5e1] hover:bg-[#3b82f6] hover:text-white hover:border-[#3b82f6] transition-colors text-[#3b82f6]"
              >
                <LogOut className="h-5 w-5" />
                <span className="hidden md:block">Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="pt-24 px-6 max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
}
