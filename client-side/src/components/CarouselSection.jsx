import React, { useState, useEffect, useRef } from 'react'
import Button from './Button'
import Carousel1 from "/assets/images/Carousel-Image-1.jpg"
import Carousel2 from "/assets/images/Carousel-Image-2.jpg"
import Carousel3 from "/assets/images/Carousel-Image-3.jpg"

function CarouselSection() {
  const [activeSlide, setActiveSlide] = useState(1);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef(null);
  const intervalRef = useRef(null);
  
  const slides = [
    {
      id: 0,
      image: [Carousel1],
      title: "Reliable Power Distribution",
      description: "Monitor your electricity network for optimal performance",  
      hasButton: true
    },
    {
      id: 1,
      image: [Carousel2],
      title: "From Flickering Lights to Smart Homes",
      description: "Transform your living space with intelligent electricity management",
      hasButton: true
    },
    {
      id: 2,
      image: [Carousel3],
      title: "Sustainable Energy Solutions",
      description: "Track and optimize your renewable energy consumption",
      hasButton: true
    }
  ];
  
  // Observe section visibility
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
  
  // Auto-advance carousel
  useEffect(() => {
    if (isPaused) return;
    
    intervalRef.current = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % slides.length);
    }, 5000);
    
    return () => clearInterval(intervalRef.current);
  }, [slides.length, isPaused]);
  
  // Handle manual navigation
  const goToSlide = (index) => {
    setActiveSlide(index);
    // Reset the timer when manually navigating
    clearInterval(intervalRef.current);
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setActiveSlide(prev => (prev + 1) % slides.length);
      }, 5000);
    }
  };
  
  // Pause/resume carousel on hover
  const handleMouseEnter = () => {
    setIsPaused(true);
  };
  
  const handleMouseLeave = () => {
    setIsPaused(false);
  };

  return (
    <section ref={sectionRef} className="py-20 md:py-24 lg:py-28 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            From Data to Decisions: Electricity<br />Management Made Simple
          </h2>
        </div>
        
        {/* Carousel */}
        <div className={`max-w-4xl mx-auto transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <div 
            className="relative overflow-hidden rounded-xl shadow-lg" 
            style={{ height: "450px" }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* Slides */}
            {slides.map((slide, index) => (
              <div 
                key={slide.id} 
                className={`transition-all duration-700 ease-in-out absolute inset-0 ${
                  activeSlide === index ? 'opacity-100 z-10 translate-x-0' : 
                  activeSlide > index ? 'opacity-0 -translate-x-full' : 'opacity-0 translate-x-full'
                }`}
              >
                <img 
                  src={slide.image} 
                  alt={slide.title || "Carousel image"} 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                
                {slide.title && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black/40">
                    <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-3 text-center px-4 transition-all duration-500">
                      {slide.title}
                    </h3>
                    {slide.description && (
                      <p className="text-center max-w-md mb-6 px-4 transition-all duration-500 text-lg">
                        {slide.description}
                      </p>
                    )}
                    {slide.hasButton && (
                      <Button 
                        to="/about" 
                        variant="primary" 
                        size="large"
                        className="bg-blue-500 hover:bg-blue-600 transition-transform hover:scale-105"
                      >
                        Learn more
                      </Button>
                    )}
                  </div>
                )}
              </div>
            ))}
            
            {/* Progress bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200">
              {slides.map((_, index) => (
                <div 
                  key={index}
                  className={`absolute top-0 left-0 h-full bg-blue-500 transition-all duration-300 ease-out ${
                    activeSlide === index ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ 
                    width: isPaused ? '100%' : '0%',
                    animation: activeSlide === index && !isPaused ? 'progress 5s linear' : 'none'
                  }}
                />
              ))}
            </div>
            
            {/* Navigation arrows - hidden on mobile */}
            <button 
              className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/30 backdrop-blur-sm p-3 rounded-full z-20 hover:bg-white/50 transition-colors hidden md:block"
              onClick={() => goToSlide((activeSlide - 1 + slides.length) % slides.length)}
              aria-label="Previous slide"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
              </svg>
            </button>
            <button 
              className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/30 backdrop-blur-sm p-3 rounded-full z-20 hover:bg-white/50 transition-colors hidden md:block"
              onClick={() => goToSlide((activeSlide + 1) % slides.length)}
              aria-label="Next slide"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
          
          {/* Navigation dots */}
          <div className="flex justify-center mt-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-4 h-4 mx-2 rounded-full transition-all duration-300 ${
                  activeSlide === index ? 'bg-blue-500 scale-125' : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* CSS for progress bar animation */}
      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  )
}

export default CarouselSection
