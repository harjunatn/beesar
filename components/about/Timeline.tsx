'use client';

import { useInView } from 'react-intersection-observer';
import { CheckCircle } from 'lucide-react';

const Timeline = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const milestones = [
    {
      year: '2020',
      title: 'Company Founded',
      description: 'TechFlow Solutions was established with a vision to democratize advanced technology for businesses of all sizes.',
    },
    {
      year: '2021',
      title: 'First Major Contract',
      description: 'Secured our first enterprise client and delivered a comprehensive digital transformation project.',
    },
    {
      year: '2022',
      title: 'Team Expansion',
      description: 'Grew our team to 25+ professionals and established partnerships with major cloud providers.',
    },
    {
      year: '2023',
      title: 'AI Innovation Lab',
      description: 'Launched our AI Innovation Lab to develop cutting-edge machine learning solutions for clients.',
    },
    {
      year: '2024',
      title: 'Global Recognition',
      description: 'Achieved industry certifications and recognition as a leading technology solutions provider.',
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Journey
          </h2>
          <p className="text-lg text-gray-600">
            From a startup vision to industry leadership - here's how we've grown
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-0.5 top-0 bottom-0 w-0.5 bg-blue-200" />

          {milestones.map((milestone, index) => (
            <div
              key={milestone.year}
              className={`relative flex items-center mb-16 transition-all duration-1000 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Timeline Node */}
              <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10" />

              {/* Content */}
              <div className={`ml-20 md:ml-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'} md:w-1/2`}>
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <div className="text-2xl font-bold text-blue-600 mb-2">{milestone.year}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{milestone.title}</h3>
                  <p className="text-gray-600">{milestone.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;