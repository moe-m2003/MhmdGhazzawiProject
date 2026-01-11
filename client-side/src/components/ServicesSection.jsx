import React, { useState, useEffect, useRef } from 'react'
import Button from './Button'
import ServicesImage1 from "/assets/images/Service1.jpg"
import ServicesImage2 from "/assets/images/Service2.jpg"
import ServicesImage3 from "/assets/images/Service3.jpg"

function ServicesSection() {
  const [activeCard, setActiveCard] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  
  const services = [
    {
      id: 'consumption-tracking-and-analytics',
      title: "Consumption Tracking and Analytics",
      description: "Monitor your electricity usage in real-time with detailed analytics and insights. Identify consumption patterns and optimize your energy usage efficiently.",
      image: [ServicesImage1],
      features: ["Real-time monitoring", "Usage history", "Cost analysis", "Consumption patterns"],
      link: "/services/consumption-tracking-and-analytics"
    },
    {
      id: 'payment-and-subscription-management',
      title: "Payment and Subscription Management",
      description: "Manage all your electricity payments and subscriptions in one place. Set up automatic payments, receive notifications, and track your payment history.",
      image: [ServicesImage2],
      features: ["Secure payments", "Subscription management", "Payment history", "Billing alerts"],
      link: "/services/payment-and-subscription-management"
    },
    {
      id: 'problem-reporting-and-maintenance',
      title: "Problem Reporting and Maintenance",
      description: "Report electricity issues and schedule maintenance directly through the app. Get real-time updates on repairs and maintenance schedules.",
      image: [ServicesImage3],
      features: ["Issue reporting", "Maintenance scheduling", "Status tracking", "Service history"],
      link: "/services/problem-reporting-and-maintenance"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-24 lg:py-28 bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start mb-16 lg:mb-20">
          {/* Left side - Heading */}
          <div className={`lg:w-1/2 mb-8 lg:mb-0 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Comprehensive Electrical Services
            </h2>
          </div>
          
          {/* Right side - Description */}
          <div className={`lg:w-1/3 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="text-gray-600">
              Our platform offers a complete suite of tools to manage your electricity needs. From tracking consumption to managing payments and reporting issues, we've got you covered.
            </p>
          </div>
        </div>
        
        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className={`bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-500 hover:shadow-2xl transform hover:-translate-y-2 group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
              onMouseEnter={() => setActiveCard(service.id)}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <h3 className="absolute bottom-4 left-4 right-4 text-white text-xl font-bold">{service.title}</h3>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-4">{service.description}</p>
                
                {/* Features list */}
                <ul className="mb-6 space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 mr-2 text-blue-500 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button 
                  to={`/services/${service.id}`}
                  variant="secondary"
                  className="w-full justify-center transition-colors hover:bg-blue-500 "
                >
                  Learn More
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
