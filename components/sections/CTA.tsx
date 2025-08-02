'use client';

import { useInView } from 'react-intersection-observer';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const CTA = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section ref={ref} className="py-24 bg-gradient-to-r from-blue-600 to-blue-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-blue-100 mb-12">
            Let's discuss how our technology solutions can help you achieve your business goals. 
            Get in touch with our experts today for a free consultation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              asChild 
              size="lg" 
              variant="secondary" 
              className="group bg-white text-blue-600 hover:bg-gray-100"
            >
              <Link href="/contact">
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            
            <div className="flex items-center space-x-6 text-blue-100">
              <a 
                href="mailto:hello@techflow.com"
                className="flex items-center space-x-2 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>hello@techflow.com</span>
              </a>
              <a 
                href="tel:+15551234567"
                className="flex items-center space-x-2 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;