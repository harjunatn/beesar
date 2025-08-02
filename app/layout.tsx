import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Beesar - Digital Innovation Company',
    template: '%s | Beesar'
  },
  description: 'Leading digital innovation company providing cutting-edge technology solutions for modern businesses. Transform your business with our expert team.',
  keywords: ['digital solutions', 'technology', 'innovation', 'business transformation', 'software development'],
  authors: [{ name: 'Beesar' }],
  creator: 'Beesar',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.beesar.id/',
    siteName: 'Beesar',
    title: 'Beesar - Digital Innovation Company',
    description: 'Leading digital innovation company providing cutting-edge technology solutions for modern businesses.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Beesar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Beesar - Digital Innovation Company',
    description: 'Leading digital innovation company providing cutting-edge technology solutions for modern businesses.',
    creator: '@techflowsolutions',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}