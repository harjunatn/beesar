import type { Metadata } from 'next';
import Hero from '@/components/contact/Hero';
import ContactForm from '@/components/contact/ContactForm';
import ContactInfo from '@/components/contact/ContactInfo';
import Map from '@/components/contact/Map';

export const metadata: Metadata = {
  title: 'Contact Us - Get in Touch',
  description: 'Ready to transform your business? Contact TechFlow Solutions today. Get expert consultation and custom technology solutions for your needs.',
  openGraph: {
    title: 'Contact TechFlow Solutions - Get in Touch',
    description: 'Ready to transform your business? Contact TechFlow Solutions today. Get expert consultation and custom technology solutions for your needs.',
  },
};

export default function ContactPage() {
  return (
    <div className="pt-16">
      <Hero />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        <ContactForm />
        <div>
          <ContactInfo />
          <Map />
        </div>
      </div>
    </div>
  );
}