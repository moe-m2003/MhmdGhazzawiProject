import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../Button';
import ServicesImage1 from "/assets/images/Service1.jpg";
import ServicesImage2 from "/assets/images/Service2.jpg";
import ServicesImage3 from "/assets/images/Service3.jpg";

function OtherServices({ activeServiceId }) {
  const navigate = useNavigate();
  
  const servicesData = [
    {
      id: 'consumption-tracking-and-analytics',
      title: "Consumption Tracking and Analytics",
      description: "Monitor your electricity usage in real-time with detailed analytics and insights. Identify consumption patterns and optimize your energy usage efficiently.",
      image: ServicesImage1
    },
    {
      id: 'payment-and-subscription-management',
      title: "Payment and Subscription Management",
      description: "Manage all your electricity payments and subscriptions in one place. Set up automatic payments, receive notifications, and track your payment history.",
      image: ServicesImage2
    },
    {
      id: 'problem-reporting-and-maintenance',
      title: "Problem Reporting and Maintenance",
      description: "Report electricity issues and schedule maintenance directly through the app. Get real-time updates on repairs and maintenance schedules.",
      image: ServicesImage3
    }
  ];

  // Handle service navigation
  const handleServiceChange = (serviceRoute) => {
    navigate(`/services/${serviceRoute}`);
  };

  return (
    <section className="py-16 bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Explore Other Services</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {servicesData
              .filter(service => service.id !== activeServiceId)
              .map(service => (
                <div 
                  key={service.id} 
                  className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-transform hover:transform hover:scale-105"
                  onClick={() => handleServiceChange(service.id)}
                >
                  <div className="h-48 relative overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    <h3 className="absolute bottom-4 left-4 right-4 text-white text-xl font-bold">{service.title}</h3>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <Button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleServiceChange(service.id);
                      }}
                      variant="secondary"
                      className="w-full justify-center hover:cursor-pointer"
                    >
                      Learn More
                    </Button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default OtherServices;
