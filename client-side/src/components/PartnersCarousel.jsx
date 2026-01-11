import React, { useState, useEffect, useRef } from 'react';
import './PartnersCarousel.css';
import PartnerLogo from '/assets/images/Partner.png';

function PartnersCarousel() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  
  // Partner logos using local image
  const partners = [
    { 
      id: 1, 
      logo: PartnerLogo, 
      name: "Partner 1" 
    },
    { 
      id: 2, 
      logo: PartnerLogo, 
      name: "Partner 2" 
    },
    { 
      id: 3, 
      logo: PartnerLogo, 
      name: "Partner 3" 
    },
    { 
      id: 4, 
      logo: PartnerLogo, 
      name: "Partner 4" 
    },
    { 
      id: 5, 
      logo: PartnerLogo, 
      name: "Partner 5" 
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
    <section ref={sectionRef} className="py-16 bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Our Trusted Partners
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We collaborate with industry leaders to provide you with the best electrical solutions and services.
          </p>
        </div>
        
        {/* Partners logo carousel */}
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="logo-carousel">
            <div className="logo-slide">
              {/* First set of logos */}
              {partners.map((partner) => (
                <div key={partner.id} className="logo-item">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="partner-logo"
                  />
                </div>
              ))}
              
              {/* Duplicate set of logos to create seamless loop */}
              {partners.map((partner) => (
                <div key={`duplicate-${partner.id}`} className="logo-item">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="partner-logo"
                  />
                </div>
              ))}
              
              {/* Second duplicate set for extra safety */}
              {partners.map((partner) => (
                <div key={`duplicate2-${partner.id}`} className="logo-item">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="partner-logo"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PartnersCarousel;
