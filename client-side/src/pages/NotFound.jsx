import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';

function NotFound() {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <motion.div 
      className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-16 bg-gray-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={`max-w-3xl mx-auto text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="mb-8">
          <div className="text-9xl font-bold text-blue-500">404</div>
        </div>
        
        <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-800">Page Not Found</h1>
        
        <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto">
          Oops! It seems like the page you're looking for has been disconnected from our grid.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            to="/"
            size="large"
            variant="primary"
            className="transition-transform hover:scale-105"
          >
            Back to Home
          </Button>
          
          <Button 
            to="/contact"
            size="large"
            variant="secondary"
            className="transition-transform hover:scale-105"
          >
            Contact Support
          </Button>
        </div>
        
        <div className="mt-16 relative">
          <svg className="w-full max-w-lg mx-auto" viewBox="0 0 500 120" xmlns="http://www.w3.org/2000/svg">
            {/* Circuit board design */}
            <path d="M10,60 L490,60" stroke="#e2e8f0" strokeWidth="2" />
            <path d="M50,20 L50,100" stroke="#e2e8f0" strokeWidth="2" />
            <path d="M150,20 L150,100" stroke="#e2e8f0" strokeWidth="2" />
            <path d="M250,20 L250,100" stroke="#e2e8f0" strokeWidth="2" />
            <path d="M350,20 L350,100" stroke="#e2e8f0" strokeWidth="2" />
            <path d="M450,20 L450,100" stroke="#e2e8f0" strokeWidth="2" />
            
            {/* Connection break in the middle */}
            <path d="M240,60 L260,60" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="5,5" />
            
            {/* Circuit nodes */}
            <circle cx="50" cy="60" r="6" fill="#3b82f6" />
            <circle cx="150" cy="60" r="6" fill="#3b82f6" />
            <circle cx="230" cy="60" r="6" fill="#3b82f6" />
            <circle cx="270" cy="60" r="6" fill="#3b82f6" />
            <circle cx="350" cy="60" r="6" fill="#3b82f6" />
            <circle cx="450" cy="60" r="6" fill="#3b82f6" />
          </svg>
          
          {/* Animated lightning bolt */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <svg className="w-16 h-16 text-yellow-400 animate-pulse" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default NotFound;
