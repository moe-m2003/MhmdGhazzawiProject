import React from 'react';
import { FaBolt, FaHistory, FaChartLine, FaLightbulb } from 'react-icons/fa';
import Button from '../Button';
import ServicesImage1 from "/assets/images/Service1.jpg";

function ConsumptionTrackingService() {
  const service = {
    id: 1,
    title: "Consumption Tracking and Analytics",
    description: "Monitor your electricity usage in real-time with detailed analytics and insights. Identify consumption patterns and optimize your energy usage efficiently.",
    image: ServicesImage1,
    icon: <FaChartLine className="text-blue-500 text-2xl" />,
    features: ["Real-time monitoring", "Usage history", "Cost analysis", "Consumption patterns"],
    details: {
      overview: "Our Consumption Tracking and Analytics service provides comprehensive monitoring of your electricity usage, giving you detailed insights into how and when you use power. This service helps you identify inefficiencies, track usage patterns, and make informed decisions to optimize your energy consumption.",
      benefits: [
        {
          title: "Real-Time Monitoring",
          description: "Track your electricity consumption as it happens with minute-by-minute updates.",
          icon: <FaBolt />
        },
        {
          title: "Usage History",
          description: "Access detailed historical data to analyze trends and patterns in your electricity usage.",
          icon: <FaHistory />
        },
        {
          title: "Cost Analysis",
          description: "Understand exactly how your electricity usage translates to costs and identify opportunities for savings.",
          icon: <FaChartLine />
        },
        {
          title: "Consumption Patterns",
          description: "Discover peak usage times and adjust your habits to optimize energy efficiency.",
          icon: <FaLightbulb />
        }
      ],
      howItWorks: "Our system connects directly to your electrical meter and collects data in real-time. This data is processed through our advanced analytics platform, which identifies patterns and provides actionable insights. You can access this information through our user-friendly dashboard on both web and mobile applications."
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

export default ConsumptionTrackingService;
