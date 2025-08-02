'use client';

import { useInView } from 'react-intersection-observer';
import { Shield, Users, Lightbulb, Award, Clock, Globe } from 'lucide-react';

const Values = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const values = [
    {
      icon: Shield,
      title: 'Integrity',
      description: 'We build trust through transparency, honesty, and ethical business practices in every interaction.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We constantly explore new technologies and methodologies to deliver cutting-edge solutions.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We believe in the power of teamwork, both within our organization and with our clients.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for perfection in everything we do, delivering quality that exceeds expectations.',
    },
    {
      icon: Clock,
      title: 'Reliability',
      description: 'We deliver on our promises, on time and within budget, building lasting partnerships.',
    },
    {
      icon: Globe,
      title: 'Impact',
      description: 'We measure our success by the positive impact we create for our clients and communities.',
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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Core Values
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            These principles guide our decisions, shape our culture, and define how we work with our clients and each other.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={value.title}
              className={`text-center p-6 rounded-xl bg-gray-50 hover:bg-blue-50 transition-all duration-500 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <value.icon className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;