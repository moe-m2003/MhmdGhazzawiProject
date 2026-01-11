import React, { useEffect, useState } from 'react'
import Button from './Button'
import { motion, AnimatePresence } from 'framer-motion'
import HeroSectionImage from "/assets/images/HeroSectionImage.jpg"

function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const openVideoPopup = (e) => {
    e.preventDefault();
    setShowVideo(true);
    // Prevent scrolling when modal is open
    document.body.style.overflow = 'hidden';
  };

  const closeVideoPopup = () => {
    setShowVideo(false);
    // Re-enable scrolling when modal is closed
    document.body.style.overflow = 'auto';
  };

  return (
    <section className="bg-white text-gray-900 overflow-hidden pt-8 pb-16 md:pt-12 md:pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Left Content */}
          <div className={`w-full lg:w-1/2 order-2 lg:order-1 text-left transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4 sm:mb-6">
              Smart Electricity Tracking & Management Solutions
            </h1>
            <p className="text-base sm:text-lg mb-6 sm:mb-8 text-gray-600 max-w-xl">
              Monitor, analyze, and optimize your electricity usage with our advanced tracking system. Save money and reduce your environmental impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                to="/signup" 
                size="large"
                className="transition-transform hover:scale-105"
              >
                Get Started
              </Button>
              <Button 
                onClick={openVideoPopup}
                size="large"
                variant="secondary"
                className="transition-transform hover:scale-105 cursor-pointer"
              >
                Watch Demo
              </Button>
            </div>
          </div>
          
          {/* Right Content - Image */}
          <div className={`w-full lg:w-1/2 order-1 lg:order-2 mb-8 lg:mb-0 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -top-4 sm:-top-8 -left-4 sm:-left-8 w-32 h-32 sm:w-64 sm:h-64 bg-blue-500 rounded-lg transform rotate-6 opacity-20 animate-pulse"></div>
              <div className="relative z-10 bg-black rounded-xl overflow-hidden shadow-2xl">
                <img 
                  src={HeroSectionImage} 
                  alt="Smart electricity tracking dashboard" 
                  className="w-full h-auto transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Popup Modal */}
      <AnimatePresence>
        {showVideo && (
          <motion.div 
            className="fixed inset-0 bg-black bg-opacity-5 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeVideoPopup}
          >
            <motion.div 
              className="relative bg-white rounded-lg overflow-hidden w-full max-w-6xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-end p-2 absolute top-0 right-0 z-10">
                <button 
                  onClick={closeVideoPopup}
                  className="bg-white rounded-full p-1 shadow-lg hover:bg-gray-100 transition-colors"
                  aria-label="Close video"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="aspect-w-16 aspect-h-9">
                <iframe 
                  src="https://www.youtube.com/embed/jVYXE3tUt1g?autoplay=1" 
                  title="ElecTrack Demo Video"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                  style={{ minHeight: '500px' }}
                ></iframe>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default HeroSection
