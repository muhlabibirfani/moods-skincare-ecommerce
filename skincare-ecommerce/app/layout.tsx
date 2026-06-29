import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Analytics } from '@/components/Analytics';
import { ChatWidgetClient } from '@/components/ChatWidgetClient';
import '@/styles/globals.css';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Moods - Premium Skincare Indonesia',
  description: 'Clean beauty skincare products dengan bahan alami untuk kulit Indonesia',
  openGraph: {
    title: 'Moods - Premium Skincare Indonesia',
    description: 'Clean beauty skincare products dengan bahan alami untuk kulit Indonesia',
    url: '/',
    siteName: 'Moods',
    locale: 'id_ID',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${playfairDisplay.variable} ${inter.variable}`}>
      <body className="bg-background">
        <Analytics />
        <Navbar />
        {children}
        <Footer />
        <ChatWidgetClient />
      </body>
    </html>
  );
}
