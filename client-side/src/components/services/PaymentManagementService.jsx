import React from 'react';
import { FaShieldAlt, FaCreditCard, FaHistory, FaBell } from 'react-icons/fa';
import Button from '../Button';
import ServicesImage2 from "/assets/images/Service2.jpg";

function PaymentManagementService() {
  const service = {
    id: 2,
    title: "Payment and Subscription Management",
    description: "Manage all your electricity payments and subscriptions in one place. Set up automatic payments, receive notifications, and track your payment history.",
    image: ServicesImage2,
    icon: <FaCreditCard className="text-blue-500 text-2xl" />,
    features: ["Secure payments", "Subscription management", "Payment history", "Billing alerts"],
    details: {
      overview: "Our Payment and Subscription Management service simplifies how you handle your electricity bills. With secure payment processing, automated billing, and comprehensive payment history tracking, you'll never miss a payment or lose track of your expenses again.",
      benefits: [
        {
          title: "Secure Payments",
          description: "Process payments securely through our encrypted platform with multiple payment method options.",
          icon: <FaShieldAlt />
        },
        {
          title: "Subscription Management",
          description: "Easily manage your electricity subscription plans and adjust as your needs change.",
          icon: <FaCreditCard />
        },
        {
          title: "Payment History",
          description: "Access a complete record of all your past payments with detailed breakdowns.",
          icon: <FaHistory />
        },
        {
          title: "Billing Alerts",
          description: "Receive timely notifications about upcoming bills, payment confirmations, and unusual charges.",
          icon: <FaBell />
        }
      ],
      howItWorks: "Our payment system integrates directly with electricity providers to ensure accurate billing. You can set up automatic payments or pay manually through our secure platform. All transaction data is encrypted and stored securely, and you'll receive notifications for all account activities."
    }
  };

  return (
    <section className="py-16 bg-gray-50">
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

export default PaymentManagementService;
