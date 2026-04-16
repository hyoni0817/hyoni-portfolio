import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/shared/ui/Header';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const resolideSerif = localFont({
  src: './fonts/ResolideSerif.otf',
  variable: '--font-resolide-serif',
  display: 'swap',
  preload: true,
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
});

const seoulNamsan = localFont({
  src: [
    { path: './fonts/SeoulNamsanL.ttf', weight: '300', style: 'normal' },
    { path: './fonts/SeoulNamsanM.ttf', weight: '400', style: 'normal' },
    { path: './fonts/SeoulNamsanB.ttf', weight: '700', style: 'normal' },
    { path: './fonts/SeoulNamsanEB.ttf', weight: '800', style: 'normal' },
  ],
  variable: '--font-seoul-namsan',
  display: 'swap',
  preload: true,
  fallback: ['Apple SD Gothic Neo', 'Malgun Gothic', 'sans-serif'],
});

export const metadata: Metadata = {
  title: 'Lee Na Hyun | Portfolio',
  description: '프론트엔드 개발자 이나현의 포트폴리오입니다.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${resolideSerif.variable} ${seoulNamsan.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
      </body>
    </html>
  );
}
