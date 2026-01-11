import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLoading } from '../context/LoadingContext';

function PageTransition({ children }) {
  const location = useLocation();
  const { showLoading, hideLoading } = useLoading();
  
  // Show loading animation on route change, but only if not initial render
  useEffect(() => {
    let isMounted = true;
    
    // Skip initial render loading
    if (isMounted) {
      const timer = setTimeout(() => {
        hideLoading();
      }, 800); // Shorter loading time for transitions
      
      return () => {
        clearTimeout(timer);
        isMounted = false;
      };
    }
  }, [location.pathname, hideLoading]);
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

export default PageTransition;
