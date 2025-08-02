'use client';

import { Clock, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@techflow.com',
      description: 'Send us an email anytime',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      description: 'Mon-Fri from 8am to 6pm',
    },
    {
      icon: MapPin,
      label: 'Office',
      value: '123 Business District\nTech City, TC 12345',
      description: 'Come say hello at our HQ',
    },
    {
      icon: Clock,
      label: 'Business Hours',
      value: 'Monday - Friday\n8:00 AM - 6:00 PM PST',
      description: 'Available for consultations',
    },
  ];

  return (
    <div className="bg-gray-50 p-8 lg:p-12">
      <div className="space-y-8">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h3>
          <p className="text-gray-600">
            Have questions? We're here to help. Reach out through any of these channels.
          </p>
        </div>

        <div className="space-y-6">
          {contactDetails.map((detail) => (
            <div key={detail.label} className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <detail.icon className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{detail.label}</h4>
                <p className="text-gray-800 whitespace-pre-line">{detail.value}</p>
                <p className="text-sm text-gray-500 mt-1">{detail.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 pt-8">
          <h4 className="font-semibold text-gray-900 mb-4">Schedule a Meeting</h4>
          <p className="text-gray-600 mb-4">
            Prefer to talk in person? Schedule a consultation with our team.
          </p>
          <Button className="group">
            <Calendar className="mr-2 h-4 w-4" />
            Book a Call
          </Button>
        </div>

        <div className="bg-blue-50 rounded-lg p-6">
          <h4 className="font-semibold text-gray-900 mb-2">Quick Response Guarantee</h4>
          <p className="text-sm text-gray-600">
            We typically respond to all inquiries within 2-4 hours during business hours. 
            For urgent matters, please call us directly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;