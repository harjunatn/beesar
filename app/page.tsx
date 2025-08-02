import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import About from '@/components/sections/About';
import CTA from '@/components/sections/CTA';
import Stats from '@/components/sections/Stats';

export const metadata: Metadata = {
  title: 'Digital Innovation Solutions for Modern Businesses',
  description: 'Transform your business with TechFlow Solutions. We provide cutting-edge digital transformation, software development, and technology consulting services.',
  openGraph: {
    title: 'Digital Innovation Solutions for Modern Businesses | TechFlow Solutions',
    description: 'Transform your business with TechFlow Solutions. We provide cutting-edge digital transformation, software development, and technology consulting services.',
  },
};

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <Stats />
      <Services />
      <About />
      <CTA />
    </div>
  );
}