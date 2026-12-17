'use client';

import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GitHubIcon, LinkedInIcon } from './social-icons';

export function ContactForm() {
  return (
    <div className="glass-panel p-8">
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="block text-sm font-medium mb-2">Name</label>
          <input type="text" className="w-full p-3 rounded-lg glass-panel focus:ring-2 focus:ring-[#3b82f6] outline-none" placeholder="Your name" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <input type="email" className="w-full p-3 rounded-lg glass-panel focus:ring-2 focus:ring-[#3b82f6] outline-none" placeholder="Your email" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Message</label>
          <textarea rows={4} className="w-full p-3 rounded-lg glass-panel focus:ring-2 focus:ring-[#3b82f6] outline-none" placeholder="Your message"></textarea>
        </div>
        <Button className="w-full bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] hover:from-[#2563eb] hover:to-[#0891b2]">
          Send Message
        </Button>
      </form>
    </div>
  );
}

export function ContactInfo({ email, whatsapp }: { email: string; whatsapp?: string }) {
  return (
    <div className="glass-panel p-8">
      <h3 className="text-2xl font-bold mb-6 text-[#0f172a]">Let's Work Together</h3>
      <p className="text-[#475569] mb-8">
        Have a project in mind? I'm always open to discussing new opportunities, 
        creative ideas, or just saying hello!
      </p>
      <div className="space-y-4">
        <a href={`mailto:${email}`} className="flex items-center gap-4 p-4 bg-white rounded-lg hover:bg-[#e0f2fe] transition-colors shadow-sm">
          <div className="h-10 w-10 rounded-full bg-[#3b82f6]/20 text-[#3b82f6] flex items-center justify-center">
            <Mail className="h-6 w-6" />
          </div>
          <span className="text-[#475569]">{email}</span>
        </a>
        {whatsapp && (
          <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-white rounded-lg hover:bg-[#25D366] hover:text-white transition-colors shadow-sm">
            <div className="h-10 w-10 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
            </div>
            <span className="text-[#475569] hover:text-white">{whatsapp}</span>
          </a>
        )}
        <div className="flex gap-4">
          <a href="#" className="bg-white p-3 rounded-lg hover:bg-[#3b82f6] hover:text-white transition-colors shadow-sm flex items-center justify-center">
            <GitHubIcon className="h-6 w-6" />
          </a>
          <a href="#" className="bg-white p-3 rounded-lg hover:bg-[#3b82f6] hover:text-white transition-colors shadow-sm flex items-center justify-center">
            <LinkedInIcon className="h-6 w-6" />
          </a>
        </div>
      </div>
    </div>
  );
}
