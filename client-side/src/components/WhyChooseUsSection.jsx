import React, { useState, useEffect, useRef } from 'react'
import WhyChooseUsSectionImage from "/assets/images/WhyUsSection.jpg"

function WhyChooseUsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(null);
  const sectionRef = useRef(null);
  
  const benefits = [
    {
      id: 1,
      title: "Expertise and Quality",
      description: "Our team of electrical experts brings years of experience and knowledge to deliver high-quality solutions tailored to your specific needs.",
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 15V18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 6V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M15 12H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6 12H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      id: 2,
      title: "Avoiding Costly Mistakes",
      description: "Our platform helps you identify potential issues before they become expensive problems, saving you time, money, and frustration.",
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 8V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 12L15 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      id: 3,
      title: "Functionality Convenience",
      description: "Our user-friendly interface and comprehensive features make managing your electricity needs simple, efficient, and accessible from anywhere.",
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 14L12 10L16 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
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
    <section ref={sectionRef} className="py-20 md:py-24 lg:py-28 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-blue-500 font-medium">Why Choose Us</span>
        </div>
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left side - Content */}
          <div className={`lg:w-1/2 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-16">
              Why Choose ElecTrack?
            </h2>
            
            {/* Benefits list */}
            <div className="space-y-12">
              {benefits.map((benefit, index) => (
                <div 
                  key={benefit.id} 
                  className={`flex items-start gap-6 transition-all duration-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                  onMouseEnter={() => setActiveFeature(benefit.id)}
                  onMouseLeave={() => setActiveFeature(null)}
                >
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${activeFeature === benefit.id ? 'bg-blue-500 text-white scale-110' : 'bg-gray-100 text-gray-700'}`}>
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold mb-3 transition-colors duration-300 ${activeFeature === benefit.id ? 'text-blue-500' : 'text-gray-900'}`}>
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right side - Image */}
          <div className={`lg:w-1/2 mt-12 lg:mt-0 h-full flex items-center transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="relative h-full w-full">
              <div className={`absolute inset-0 bg-gray-200 rounded-2xl transform translate-x-4 translate-y-4 -z-10 transition-transform duration-500 ${isVisible ? 'translate-x-4 translate-y-4' : 'translate-x-0 translate-y-0'}`}></div>
              <img 
                src={WhyChooseUsSectionImage} 
                alt="Robot hand holding lightbulb" 
                className="w-full h-full object-cover rounded-2xl shadow-lg relative z-10 transition-transform duration-700 hover:scale-105"
                style={{ minHeight: '100%' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUsSection
