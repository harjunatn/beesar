import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import BlogPost from '@/components/blog/BlogPost';

// Mock function to get blog post by slug
// In real app, this would fetch from Strapi
const blogPosts = [
    {
      id: 1,
      title: 'The Future of AI in Business: Trends to Watch in 2024',
      content: `
        <p>Artificial Intelligence is no longer a futuristic concept—it's reshaping how businesses operate today. As we move through 2024, several key trends are emerging that every business leader should understand.</p>
        
        <h2>The Current State of AI in Business</h2>
        <p>Today's businesses are leveraging AI across various functions, from customer service chatbots to predictive analytics. The technology has matured significantly, with more accessible tools and platforms making AI implementation feasible for companies of all sizes.</p>
        
        <h2>Key Trends to Watch</h2>
        <h3>1. Democratization of AI</h3>
        <p>AI tools are becoming increasingly user-friendly, allowing non-technical staff to leverage powerful capabilities without extensive programming knowledge.</p>
        
        <h3>2. Ethical AI and Governance</h3>
        <p>Companies are focusing more on responsible AI implementation, ensuring fairness, transparency, and accountability in their AI systems.</p>
        
        <h3>3. AI-Powered Automation</h3>
        <p>Intelligent automation is extending beyond simple rule-based processes to complex decision-making scenarios.</p>
        
        <h2>Preparing for the Future</h2>
        <p>To stay competitive, businesses should start by identifying key areas where AI can provide value, investing in employee training, and establishing governance frameworks for AI implementation.</p>
      `,
      excerpt: 'Explore how artificial intelligence is reshaping business operations and what trends leaders should prepare for in the coming year.',
      image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=1200',
      category: 'AI & ML',
      author: 'Sarah Johnson',
      publishedAt: '2024-01-15',
      readTime: '8 min read',
      slug: 'future-of-ai-in-business-2024',
      tags: ['Artificial Intelligence', 'Business Strategy', 'Technology Trends', 'Digital Transformation'],
    },
    // Add more mock posts as needed
  ];

async function getBlogPost(slug: string) {

  return blogPosts.find(post => post.slug === slug);
}

export async function generateStaticParams() {
  return blogPosts.map(post => ({
    slug: post.slug,
  }));
}

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await getBlogPost(params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getBlogPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="pt-16">
      <BlogPost post={post} />
    </div>
  );
}