'use client';

import { useInView } from 'react-intersection-observer';
import { CheckCircle, Target, Users, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const About = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const values = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'We are committed to delivering excellence and driving meaningful impact for our clients.',
    },
    {
      icon: Users,
      title: 'Collaborative',
      description: 'We believe in the power of teamwork and open communication to achieve the best results.',
    },
    {
      icon: Lightbulb,
      title: 'Innovative',
      description: 'We stay ahead of technology trends to provide cutting-edge solutions for our clients.',
    },
  ];

  const achievements = [
    'ISO 27001 Certified for Information Security',
    'Microsoft Gold Partner Status',
    'AWS Advanced Consulting Partner',
    'Google Cloud Partner',
    'Industry Leader in Digital Transformation',
  ];

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div
            className={`transition-all duration-1000 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6">
              About TechFlow Solutions
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Transforming Businesses Through Technology
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Founded in 2020, TechFlow Solutions has been at the forefront of digital innovation, 
              helping businesses of all sizes leverage technology to achieve their goals. Our team of 
              experienced professionals combines technical expertise with business acumen to deliver 
              solutions that drive real results.
            </p>

            {/* Achievements */}
            <div className="space-y-3 mb-8">
              {achievements.map((achievement, index) => (
                <div
                  key={achievement}
                  className={`flex items-center space-x-3 transition-all duration-700 ${
                    inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${(index + 2) * 200}ms` }}
                >
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{achievement}</span>
                </div>
              ))}
            </div>

            <Button asChild size="lg">
              <Link href="/about">
                Learn More About Us
              </Link>
            </Button>
          </div>

          {/* Values */}
          <div
            className={`transition-all duration-1000 delay-500 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Our Core Values</h3>
              
              <div className="space-y-6">
                {values.map((value, index) => (
                  <div
                    key={value.title}
                    className={`flex items-start space-x-4 transition-all duration-700 ${
                      inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: `${(index + 3) * 200}ms` }}
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <value.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{value.title}</h4>
                      <p className="text-gray-600 text-sm">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;