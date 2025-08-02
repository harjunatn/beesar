'use client';

import { useInView } from 'react-intersection-observer';

const Culture = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const cultureImages = [
    {
      src: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Team collaboration',
      caption: 'Collaborative workspaces',
    },
    {
      src: 'https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Team meeting',
      caption: 'Innovation sessions',
    },
    {
      src: 'https://images.pexels.com/photos/3184633/pexels-photo-3184633.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Office environment',
      caption: 'Modern office spaces',
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div
            className={`transition-all duration-1000 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Life at TechFlow
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our culture is built on collaboration, innovation, and respect. We believe that diverse 
              perspectives and inclusive environments lead to better solutions and happier teams.
            </p>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">🚀 Innovation-Driven</h3>
                <p className="text-gray-600">We encourage experimentation and learning from failure. Your ideas matter here.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">🤝 Collaborative Spirit</h3>
                <p className="text-gray-600">We work together across teams and departments to achieve shared goals.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">🌱 Growth Mindset</h3>
                <p className="text-gray-600">Continuous learning and development are core to everything we do.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">⚖️ Work-Life Balance</h3>
                <p className="text-gray-600">We respect your time and support flexible working arrangements.</p>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-1000 delay-500 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="grid grid-cols-2 gap-4">
              {cultureImages.map((image, index) => (
                <div
                  key={image.alt}
                  className={`${index === 0 ? 'col-span-2' : ''} transition-all duration-700`}
                  style={{ transitionDelay: `${(index + 2) * 200}ms` }}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-48 object-cover rounded-lg shadow-md hover:shadow-xl transition-shadow"
                  />
                  <p className="text-sm text-gray-500 mt-2 text-center">{image.caption}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Culture;