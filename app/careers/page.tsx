import type { Metadata } from 'next';
import Hero from '@/components/careers/Hero';
import OpenRoles from '@/components/careers/OpenRoles';
import Benefits from '@/components/careers/Benefits';
import Culture from '@/components/careers/Culture';
import Process from '@/components/careers/Process';

export const metadata: Metadata = {
  title: 'Careers - Join Our Team',
  description: 'Join TechFlow Solutions and help shape the future of technology. Explore open positions, learn about our culture, and discover why we\'re a great place to work.',
  openGraph: {
    title: 'Careers at TechFlow Solutions - Join Our Team',
    description: 'Join TechFlow Solutions and help shape the future of technology. Explore open positions, learn about our culture, and discover why we\'re a great place to work.',
  },
};

export default function CareersPage() {
  return (
    <div className="pt-16">
      <Hero />
      <Culture />
      <Benefits />
      <OpenRoles />
      <Process />
    </div>
  );
}