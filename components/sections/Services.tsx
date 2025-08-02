'use client';

import { useInView } from 'react-intersection-observer';
import { 
  Code2, 
  Cloud, 
  Brain, 
  BarChart3, 
  Shield, 
  Smartphone,
  ArrowRight 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

const Services = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: Code2,
      title: 'Software Development',
      description: 'Custom software solutions built with modern technologies and best practices for scalable, maintainable applications.',
      features: ['Web Applications', 'Mobile Apps', 'API Development', 'System Integration'],
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Comprehensive cloud migration and optimization services to improve scalability, security, and cost-efficiency.',
      features: ['Cloud Migration', 'DevOps', 'Infrastructure as Code', 'Monitoring & Security'],
    },
    {
      icon: Brain,
      title: 'AI & Machine Learning',
      description: 'Intelligent automation and data-driven insights to transform your business processes and decision-making.',
      features: ['Predictive Analytics', 'Process Automation', 'Natural Language Processing', 'Computer Vision'],
    },
    {
      icon: BarChart3,
      title: 'Data Analytics',
      description: 'Turn your data into actionable insights with advanced analytics, visualization, and business intelligence solutions.',
      features: ['Business Intelligence', 'Data Visualization', 'Real-time Analytics', 'Data Warehouse'],
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Comprehensive security solutions to protect your digital assets and ensure compliance with industry standards.',
      features: ['Security Audits', 'Penetration Testing', 'Compliance', 'Incident Response'],
    },
    {
      icon: Smartphone,
      title: 'Digital Transformation',
      description: 'End-to-end digital transformation services to modernize your business processes and customer experiences.',
      features: ['Process Optimization', 'Digital Strategy', 'Change Management', 'Technology Adoption'],
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            We offer comprehensive technology solutions to help your business thrive in the digital age. 
            From development to deployment, we`ve got you covered.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className={`group hover:shadow-xl transition-all duration-500 border-0 shadow-md ${
                inView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                  <service.icon className="h-6 w-6 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <CardTitle className="text-xl font-semibold text-gray-900">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-gray-600">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="ghost" className="group/btn w-full justify-between p-0 h-auto text-blue-600 hover:text-blue-700">
                  Learn More
                  <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-16 transition-all duration-1000 delay-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Button asChild size="lg">
            <Link href="/contact">
              Get Custom Solution
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;