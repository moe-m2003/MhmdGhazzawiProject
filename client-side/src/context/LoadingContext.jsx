import React, { createContext, useState, useContext, useEffect } from 'react';

const LoadingContext = createContext();

export const useLoading = () => useContext(LoadingContext);

export const LoadingProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  
  // Initial loading when the app first starts
  useEffect(() => {
    // Simulate initial loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // 2 seconds of initial loading
    
    // Safety timeout to ensure loading doesn't get stuck
    const safetyTimer = setTimeout(() => {
      setIsLoading(false);
    }, 5000); // Force hide after 5 seconds max
    
    return () => {
      clearTimeout(timer);
      clearTimeout(safetyTimer);
    };
  }, []);
  
  // Function to manually control loading state
  const showLoading = () => setIsLoading(true);
  const hideLoading = () => setIsLoading(false);
  
  return (
    <LoadingContext.Provider value={{ isLoading, showLoading, hideLoading, setIsLoading }}>
      {children}
    </LoadingContext.Provider>
  );
};

export default LoadingContext;
