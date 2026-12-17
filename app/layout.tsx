import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/ui/scroll-to-top";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vickry Kamaluddin | Frontend Developer",
  description: "Portfolio Vickry Kamaluddin - Frontend Developer dari Universitas Nusa Mandiri dengan keahlian di Laravel, Flutter, dan Full-Stack Development. Finalis IEEE YESIST12 & TSDN.",
  keywords: ["portfolio", "developer", "frontend", "laravel", "flutter", "web development", "vickry kamaluddin"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
      style={{ scrollBehavior: 'smooth' }}
    >
      <body className="min-h-full flex flex-col bg-[#0f0f13] text-[#ededed]">
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
