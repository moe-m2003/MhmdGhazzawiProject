import React, { useState, useEffect } from 'react'
import Button from './Button'
import AboutSectionImage from "/assets/images/AboutSectionImage.jpg"

function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('mission');
  
  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('about-section');
      if (element) {
        const position = element.getBoundingClientRect();
        if (position.top < window.innerHeight * 0.75) {
          setIsVisible(true);
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on initial load
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  const tabContent = {
    mission: {
      title: "Our Mission",
      content: "At ElecTrack, we're committed to revolutionizing how people interact with electricity. Our mission is to provide intuitive tools that empower users to make informed decisions about their energy consumption, leading to cost savings and environmental benefits."
    },
    vision: {
      title: "Our Vision",
      content: "We envision a world where electricity management is accessible to everyone, where smart technology seamlessly integrates with daily life, and where consumers are empowered to control their energy footprint with precision and ease."
    },
    values: {
      title: "Our Values",
      content: "Innovation, sustainability, and customer empowerment drive everything we do. We believe in creating technology that makes a positive impact on both individual lives and the planet as a whole."
    }
  };

  return (
    <section id="about-section" className="py-20 md:py-24 lg:py-28 bg-white overflow-hidden border-t border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex flex-col lg:flex-row items-center">
          {/* Left side - Image with blue background */}
          <div className={`w-full lg:w-1/2 relative mb-16 lg:mb-0 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            {/* Wrapper to control positioning */}
            <div className="relative">
              {/* Blue background rectangle with flat bottom corners */}
              <div className="absolute top-[40%] left-0 right-0 bottom-0 w-full bg-blue-500 rounded-t-lg"></div>
              
              {/* Image positioned to align exactly with the blue background */}
              <div className="relative z-10 mx-auto flex justify-center">
                <img 
                  src={AboutSectionImage} 
                  alt="Electricity transmission tower at sunset" 
                  className="w-[70%] h-[400px] sm:h-[500px] lg:h-[600px] object-cover rounded-t-lg shadow-xl transition-transform duration-500 hover:shadow-2xl"
                />
              </div>
            </div>
          </div>
          
          {/* Right side - Content */}
          <div className={`w-full lg:w-1/2 lg:pl-12 xl:pl-16 text-left transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-blue-500 font-medium mb-2">About Us</div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8">From Flickering Lights to Smart Homes</h2>
            
            {/* Tabs navigation */}
            <div className="flex mb-6 border-b ">
              {Object.keys(tabContent).map(tab => (
                <button
                  key={tab}
                  className={`py-2 px-4 font-medium transition-colors hover:cursor-pointer ${
                    activeTab === tab 
                      ? 'text-blue-500 border-b-2 border-blue-500' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tabContent[tab].title}
                </button>
              ))}
            </div>
            
            {/* Tab content with animation */}
            <div className="relative h-[120px] mb-6">
              {Object.keys(tabContent).map(tab => (
                <div
                  key={tab}
                  className={`absolute transition-all duration-500 w-full ${
                    activeTab === tab 
                      ? 'opacity-100 translate-x-0' 
                      : 'opacity-0 translate-x-8 pointer-events-none'
                  }`}
                >
                  <p className="text-gray-600 mb-6 max-w-xl">
                    {tabContent[tab].content}
                  </p>
                </div>
              ))}
            </div>
            
            <p className="text-gray-600 mb-8 max-w-xl">
              Our platform provides real-time monitoring, detailed analytics, and intelligent recommendations to help you optimize your electricity usage and reduce costs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Button 
                to="/about" 
                size="medium"
                className="transition-transform hover:scale-105"
              >
                Learn More
              </Button>
              <Button 
                to="/contact" 
                variant="secondary"
                size="medium"
                className="transition-transform hover:scale-105"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
