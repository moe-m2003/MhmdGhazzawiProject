import React from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const AuthLayout = ({ children, isLoginPage }) => {
  const location = useLocation();
  const isLogin = isLoginPage || location.pathname === '/login';
  
  // Animation variants for the blue panel (desktop only)
  const bluePanel = {
    login: {
      right: 0,
      left: '50%',
      transition: { 
        duration: 0.6, 
        ease: [0.43, 0.13, 0.23, 0.96] // Custom easing for smoother motion
      }
    },
    signup: {
      left: 0,
      right: '50%',
      transition: { 
        duration: 0.6, 
        ease: [0.43, 0.13, 0.23, 0.96] // Custom easing for smoother motion
      }
    }
  };

  return (
    <motion.div 
      className="min-h-screen flex flex-col relative overflow-hidden bg-gray-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Form Panel - Full width on mobile, half width on desktop */}
      <div className={`absolute top-0 bottom-0 w-full md:w-1/2 flex items-center justify-center p-4 sm:p-6 md:p-8 z-10 overflow-y-auto ${
        isLogin ? 'md:left-0' : 'md:right-0'
      }`}>
        {children[0]}
      </div>
      
      {/* Blue Panel - Hidden on mobile, visible on desktop with animation */}
      <motion.div 
        className={`absolute top-0 bottom-0 w-1/2 bg-blue-600 hidden md:flex items-center justify-center p-8 ${
          isLogin ? 'right-0' : 'left-0'
        }`}
        initial={isLogin ? "login" : "signup"}
        animate={isLogin ? "login" : "signup"}
        variants={bluePanel}
        style={{ 
          willChange: "transform",
          backfaceVisibility: "hidden"
        }}
      >
        {children[1]}
      </motion.div>
    </motion.div>
  );
};

export default AuthLayout;
