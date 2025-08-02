import type { Metadata } from 'next';
import Hero from '@/components/about/Hero';
import Mission from '@/components/about/Mission';
import Team from '@/components/about/Team';
import Timeline from '@/components/about/Timeline';
import Values from '@/components/about/Values';

export const metadata: Metadata = {
  title: 'About Us - Our Story & Mission',
  description: 'Learn about TechFlow Solutions - our mission, vision, values, and the expert team driving digital innovation for businesses worldwide.',
  openGraph: {
    title: 'About TechFlow Solutions - Our Story & Mission',
    description: 'Learn about TechFlow Solutions - our mission, vision, values, and the expert team driving digital innovation for businesses worldwide.',
  },
};

export default function AboutPage() {
  return (
    <div className="pt-16">
      <Hero />
      <Mission />
      <Timeline />
      <Values />
      <Team />
    </div>
  );
}