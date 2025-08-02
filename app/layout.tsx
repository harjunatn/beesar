import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'TechFlow Solutions - Digital Innovation Company',
    template: '%s | TechFlow Solutions'
  },
  description: 'Leading digital innovation company providing cutting-edge technology solutions for modern businesses. Transform your business with our expert team.',
  keywords: ['digital solutions', 'technology', 'innovation', 'business transformation', 'software development'],
  authors: [{ name: 'TechFlow Solutions' }],
  creator: 'TechFlow Solutions',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://techflow-solutions.com',
    siteName: 'TechFlow Solutions',
    title: 'TechFlow Solutions - Digital Innovation Company',
    description: 'Leading digital innovation company providing cutting-edge technology solutions for modern businesses.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'TechFlow Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TechFlow Solutions - Digital Innovation Company',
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