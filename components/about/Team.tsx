'use client';

import { useInView } from 'react-intersection-observer';
import { Linkedin, Twitter } from 'lucide-react';

const Team = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const leaders = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Serial entrepreneur with 15+ years in tech. Previously led digital transformation at Fortune 500 companies.',
      linkedin: '#',
      twitter: '#',
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Former Google engineer with expertise in AI/ML and cloud architecture. PhD in Computer Science from MIT.',
      linkedin: '#',
      twitter: '#',
    },
    {
      name: 'Emily Rodriguez',
      role: 'VP of Operations',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Operations expert with MBA from Stanford. Specializes in scaling technology organizations and process optimization.',
      linkedin: '#',
      twitter: '#',
    },
    {
      name: 'David Park',
      role: 'Head of Design',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Award-winning designer with 12+ years creating user-centered digital experiences for global brands.',
      linkedin: '#',
      twitter: '#',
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
            Leadership Team
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            Meet the experienced leaders who drive our vision and guide our team toward delivering exceptional results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((leader, index) => (
            <div
              key={leader.name}
              className={`bg-white rounded-xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-500 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <img
                src={leader.image}
                alt={leader.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-900 mb-1">{leader.name}</h3>
              <p className="text-blue-600 font-medium mb-3">{leader.role}</p>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{leader.bio}</p>
              <div className="flex justify-center space-x-3">
                <a
                  href={leader.linkedin}
                  className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={leader.twitter}
                  className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
                >
                  <Twitter className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;