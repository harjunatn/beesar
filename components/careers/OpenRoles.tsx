'use client';

import { useInView } from 'react-intersection-observer';
import { MapPin, Clock, DollarSign, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const OpenRoles = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const openPositions = [
    {
      title: 'Senior Software Engineer',
      department: 'Engineering',
      location: 'San Francisco, CA / Remote',
      type: 'Full-time',
      salary: '$120k - $180k',
      description: 'Lead development of scalable web applications using modern technologies. Work with cross-functional teams to deliver high-quality software solutions.',
      requirements: ['5+ years experience', 'React/Node.js', 'Cloud platforms', 'Agile methodology'],
      posted: '2 days ago',
    },
    {
      title: 'AI/ML Engineer',
      department: 'Data Science',
      location: 'New York, NY / Remote',
      type: 'Full-time',
      salary: '$130k - $200k',
      description: 'Develop and implement machine learning models and AI solutions. Collaborate with data scientists and engineers to deploy ML systems at scale.',
      requirements: ['3+ years ML experience', 'Python/TensorFlow', 'MLOps', 'Statistics background'],
      posted: '1 week ago',
    },
    {
      title: 'DevOps Engineer',
      department: 'Infrastructure',
      location: 'Austin, TX / Remote',
      type: 'Full-time',
      salary: '$110k - $160k',
      description: 'Design and maintain CI/CD pipelines, manage cloud infrastructure, and ensure system reliability and security across all environments.',
      requirements: ['4+ years DevOps', 'AWS/Azure', 'Kubernetes', 'Infrastructure as Code'],
      posted: '3 days ago',
    },
    {
      title: 'UX/UI Designer',
      department: 'Design',
      location: 'Los Angeles, CA / Remote',
      type: 'Full-time',
      salary: '$90k - $130k',
      description: 'Create intuitive and beautiful user experiences for web and mobile applications. Collaborate closely with product and engineering teams.',
      requirements: ['3+ years UX/UI', 'Figma/Sketch', 'User research', 'Design systems'],
      posted: '5 days ago',
    },
    {
      title: 'Product Manager',
      department: 'Product',
      location: 'Seattle, WA / Remote',
      type: 'Full-time',
      salary: '$100k - $150k',
      description: 'Drive product strategy and execution. Work with engineering, design, and business stakeholders to build products that customers love.',
      requirements: ['3+ years PM experience', 'Technical background', 'Analytics', 'Agile/Scrum'],
      posted: '1 week ago',
    },
    {
      title: 'Business Development Manager',
      department: 'Sales',
      location: 'Chicago, IL / Remote',
      type: 'Full-time',
      salary: '$80k - $120k + commission',
      description: 'Identify and develop new business opportunities. Build relationships with potential clients and drive revenue growth.',
      requirements: ['2+ years B2B sales', 'Tech industry experience', 'CRM tools', 'Strong communication'],
      posted: '4 days ago',
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Open Positions</h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            Join our team and help build the future of technology. We're always looking for talented individuals who share our passion for innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {openPositions.map((position, index) => (
            <Card
              key={position.title}
              className={`hover:shadow-xl transition-all duration-500 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary">{position.department}</Badge>
                  <span className="text-sm text-gray-500">{position.posted}</span>
                </div>
                <CardTitle className="text-xl">{position.title}</CardTitle>
                <CardDescription>{position.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span>{position.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span>{position.type}</span>
                  </div>
                  <div className="flex items-center space-x-2 sm:col-span-2">
                    <DollarSign className="h-4 w-4 text-gray-400" />
                    <span>{position.salary}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Requirements:</h4>
                  <div className="flex flex-wrap gap-2">
                    {position.requirements.map((req) => (
                      <Badge key={req} variant="outline" className="text-xs">
                        {req}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button className="w-full group">
                  Apply Now
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div
          className={`text-center mt-16 transition-all duration-1000 delay-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-gray-600 mb-4">Don't see a role that fits? We're always interested in hearing from talented individuals.</p>
          <Button variant="outline" size="lg">
            Send Us Your Resume
          </Button>
        </div>
      </div>
    </section>
  );
};

export default OpenRoles;