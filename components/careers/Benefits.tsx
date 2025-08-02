'use client';

import { useInView } from 'react-intersection-observer';
import { 
  Heart, 
  Plane, 
  GraduationCap, 
  Home, 
  Coffee, 
  Shield,
  DollarSign,
  Clock
} from 'lucide-react';

const Benefits = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const benefits = [
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Comprehensive health, dental, and vision insurance. Plus wellness programs and mental health support.',
    },
    {
      icon: Plane,
      title: 'Unlimited PTO',
      description: 'Take the time you need to recharge. We believe in work-life balance and trust our team.',
    },
    {
      icon: GraduationCap,
      title: 'Learning & Development',
      description: 'Annual learning budget for courses, conferences, and certifications. Grow your skills continuously.',
    },
    {
      icon: Home,
      title: 'Remote Flexibility',
      description: 'Work from anywhere with flexible hours. We focus on results, not where you work from.',
    },
    {
      icon: DollarSign,
      title: 'Competitive Salary',
      description: 'Fair compensation with equity options and performance bonuses. We reward great work.',
    },
    {
      icon: Shield,
      title: 'Retirement Planning',
      description: '401(k) matching up to 6% to help you plan for the future and build long-term wealth.',
    },
    {
      icon: Coffee,
      title: 'Office Perks',
      description: 'Modern offices with free meals, snacks, and beverages. Plus team events and social activities.',
    },
    {
      icon: Clock,
      title: 'Parental Leave',
      description: 'Generous parental leave policies for new parents. We support families at every stage.',
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Work With Us?
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            We believe that great people deserve great benefits. Here is what we offer to help you thrive both personally and professionally.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-500 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <benefit.icon className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;