import type { Metadata } from 'next';
import Hero from '@/components/blog/Hero';
import BlogGrid from '@/components/blog/BlogGrid';
import Newsletter from '@/components/blog/Newsletter';

export const metadata: Metadata = {
  title: 'Blog - Insights & Innovation',
  description: 'Stay updated with the latest insights on technology, digital transformation, and innovation from the TechFlow Solutions team.',
  openGraph: {
    title: 'TechFlow Solutions Blog - Insights & Innovation',
    description: 'Stay updated with the latest insights on technology, digital transformation, and innovation from the TechFlow Solutions team.',
  },
};

export default function BlogPage() {
  return (
    <div className="pt-16">
      <Hero />
      <BlogGrid />
      <Newsletter />
    </div>
  );
}