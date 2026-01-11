import React, { useState, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ServiceNavigation from '../components/services/ServiceNavigation';
import ConsumptionTrackingService from '../components/services/ConsumptionTrackingService';
import PaymentManagementService from '../components/services/PaymentManagementService';
import ProblemReportingService from '../components/services/ProblemReportingService';
import OtherServices from '../components/services/OtherServices';

function Services() {
  const { serviceId } = useParams();
  const location = useLocation();
  const [activeService, setActiveService] = useState(getInitialService());
  const [servicesVisible, setServicesVisible] = useState(false);
  
  // Determine initial service based on URL
  function getInitialService() {
    const path = location.pathname;
    
    if (path.includes('consumption-tracking-and-analytics')) {
      return 'consumption-tracking-and-analytics';
    } else if (path.includes('payment-and-subscription-management')) {
      return 'payment-and-subscription-management';
    } else if (path.includes('problem-reporting-and-maintenance')) {
      return 'problem-reporting-and-maintenance';
    } else {
      // Default to consumption tracking if no specific service is in the URL
      return 'consumption-tracking-and-analytics';
    }
  }
  
  // Update active service when URL changes
  useEffect(() => {
    setActiveService(getInitialService());
    // Scroll to top when changing services
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const servicesSection = document.getElementById('services-section');
      
      if (servicesSection) {
        const position = servicesSection.getBoundingClientRect();
        if (position.top < window.innerHeight * 0.75) {
          setServicesVisible(true);
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on initial load
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Render the appropriate service component based on activeService
  const renderActiveService = () => {
    switch(activeService) {
      case 'consumption-tracking-and-analytics':
        return <ConsumptionTrackingService />;
      case 'payment-and-subscription-management':
        return <PaymentManagementService />;
      case 'problem-reporting-and-maintenance':
        return <ProblemReportingService />;
      default:
        return <ConsumptionTrackingService />;
    }
  };

  return (
    <div id="services-section">
      <PageHeader title="Our Services" />
      
      {/* Services Navigation */}
      <ServiceNavigation activeServiceId={activeService} />
      
      {/* Active Service Content */}
      <div className={`transition-opacity duration-500 ${servicesVisible ? 'opacity-100' : 'opacity-0'}`}>
        {renderActiveService()}
      </div>
      
      {/* Other Services */}
      <OtherServices activeServiceId={activeService} />
    </div>
  );
}

export default Services;
