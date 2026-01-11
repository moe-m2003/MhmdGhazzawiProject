import React from 'react';
import { FaExclamationTriangle, FaCalendarAlt, FaTools, FaClipboardCheck } from 'react-icons/fa';
import Button from '../Button';
import ServicesImage3 from "/assets/images/Service3.jpg";

function ProblemReportingService() {
  const service = {
    id: 3,
    title: "Problem Reporting and Maintenance",
    description: "Report electricity issues and schedule maintenance directly through the app. Get real-time updates on repairs and maintenance schedules.",
    image: ServicesImage3,
    icon: <FaTools className="text-blue-500 text-2xl" />,
    features: ["Issue reporting", "Maintenance scheduling", "Status tracking", "Service history"],
    details: {
      overview: "Our Problem Reporting and Maintenance service provides a streamlined way to report electrical issues, schedule maintenance, and track the status of your service requests. This ensures that any problems are addressed promptly and efficiently.",
      benefits: [
        {
          title: "Issue Reporting",
          description: "Quickly report electrical problems through our intuitive interface with photo and description options.",
          icon: <FaExclamationTriangle />
        },
        {
          title: "Maintenance Scheduling",
          description: "Schedule routine maintenance or emergency repairs at your convenience.",
          icon: <FaCalendarAlt />
        },
        {
          title: "Status Tracking",
          description: "Monitor the progress of your service requests in real-time with regular updates.",
          icon: <FaTools />
        },
        {
          title: "Service History",
          description: "Access a complete record of all past maintenance and repairs for your reference.",
          icon: <FaClipboardCheck />
        }
      ],
      howItWorks: "When you report an issue through our platform, it's immediately logged and prioritized based on severity. Our system connects you with qualified technicians who can address your specific problem. You'll receive real-time updates throughout the process, from initial report to resolution."
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Service Header */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h2>
              <div className="h-1 w-20 bg-blue-500 mb-6"></div>
              <p className="text-gray-600 mb-6">
                {service.details.overview}
              </p>
              <div className="flex flex-wrap gap-3 mb-6">
                {service.features.map((feature, i) => (
                  <span key={i} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {feature}
                  </span>
                ))}
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="relative rounded-lg overflow-hidden shadow-xl">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Benefits */}
        <div className="max-w-7xl mx-auto mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Key Benefits</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.details.benefits.map((benefit, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md p-6 transition-transform hover:transform hover:scale-105">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  {benefit.icon}
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h4>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* How It Works */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">How It Works</h3>
          <div className="bg-blue-50 rounded-lg p-8 border border-blue-100">
            <p className="text-gray-700 leading-relaxed">
              {service.details.howItWorks}
            </p>
          </div>
          
          {/* CTA */}
          <div className="mt-12 text-center">
            <Button 
              to="/contact" 
              variant="primary" 
              size="large"
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProblemReportingService;
