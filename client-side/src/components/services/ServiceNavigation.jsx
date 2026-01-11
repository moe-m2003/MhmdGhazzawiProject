import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaChartLine, FaCreditCard, FaTools } from 'react-icons/fa';

function ServiceNavigation({ activeServiceId }) {
  const navigate = useNavigate();
  
  const servicesData = [
    {
      id: 'consumption-tracking-and-analytics',
      title: "Consumption Tracking and Analytics",
      icon: (isActive) => <FaChartLine className={`text-2xl ${isActive ? 'text-white' : 'text-blue-500'}`} />
    },
    {
      id: 'payment-and-subscription-management',
      title: "Payment and Subscription Management",
      icon: (isActive) => <FaCreditCard className={`text-2xl ${isActive ? 'text-white' : 'text-blue-500'}`} />
    },
    {
      id: 'problem-reporting-and-maintenance',
      title: "Problem Reporting and Maintenance",
      icon: (isActive) => <FaTools className={`text-2xl ${isActive ? 'text-white' : 'text-blue-500'}`} />
    }
  ];

  // Handle service navigation
  const handleServiceChange = (serviceRoute) => {
    navigate(`/services/${serviceRoute}`);
  };

  return (
    <section className="py-8 bg-gray-50 border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-4">
          {servicesData.map(service => {
            const isActive = activeServiceId === service.id;
            return (
              <button
                key={service.id}
                onClick={() => handleServiceChange(service.id)}
                className={`px-6 py-3 rounded-full transition-all hover:cursor-pointer ${
                  isActive 
                    ? 'bg-blue-500 text-white shadow-md' 
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center">
                  <div className="mr-2">
                    {service.icon(isActive)}
                  </div>
                  <span className="font-medium">{service.title}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServiceNavigation;
