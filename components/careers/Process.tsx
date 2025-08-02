'use client';

import { useInView } from 'react-intersection-observer';
import { FileText, Users, Video, CheckCircle } from 'lucide-react';

const Process = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const steps = [
    {
      icon: FileText,
      title: 'Application Review',
      description: 'We carefully review your application and resume to understand your background and interests.',
      duration: '1-2 days',
    },
    {
      icon: Users,
      title: 'Initial Interview',
      description: 'A friendly conversation with our HR team to discuss your experience and learn about your goals.',
      duration: '30 minutes',
    },
    {
      icon: Video,
      title: 'Technical Interview',
      description: 'Meet with team members to discuss technical skills and work through relevant challenges.',
      duration: '1-2 hours',
    },
    {
      icon: CheckCircle,
      title: 'Final Decision',
      description: 'We make our decision and get back to you with next steps, including offer details.',
      duration: '2-3 days',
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
            Our Hiring Process
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            We`ve designed a straightforward and transparent hiring process to help you succeed. 
            Here`s what you can expect when you apply.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className={`relative bg-white p-6 rounded-xl shadow-md transition-all duration-500 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Step Number */}
              <div className="absolute -top-4 left-6 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>

              <div className="pt-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <step.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{step.description}</p>
                <div className="text-xs text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded">
                  {step.duration}
                </div>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 -right-4 w-8 h-0.5 bg-gray-200" />
              )}
            </div>
          ))}
        </div>

        <div
          className={`text-center mt-16 p-8 bg-blue-600 rounded-2xl text-white transition-all duration-1000 delay-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-blue-100 mb-6">
            Join our team and help build the future of technology. We`re excited to hear from you!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Browse Open Positions
            </button>
            <button className="border border-blue-400 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Contact HR Team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;