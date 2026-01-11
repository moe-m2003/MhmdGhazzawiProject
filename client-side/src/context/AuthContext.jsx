import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';
import { useToast } from './ToastContext';

// Create context
const AuthContext = createContext();

// Custom hook to use the auth context
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { showError } = useToast();

  // Check if user is logged in on initial load
  useEffect(() => {
    const checkLoggedIn = async () => {
      try {
        if (authService.isLoggedIn()) {
          // Get user from localStorage first for quick UI update
          const storedUser = authService.getUser();
          if (storedUser) {
            setCurrentUser(storedUser);
            setIsAuthenticated(true);
          }

          // Then verify with the server
          try {
            const response = await authService.getCurrentUser();
            const userData = response.data;
            
            // Update localStorage with fresh data
            localStorage.setItem('user', JSON.stringify(userData));
            
            setCurrentUser(userData);
            setIsAuthenticated(true);
          } catch (error) {
            if (error.response?.status === 401) {
              // Only logout if token is invalid
              authService.logout();
              setCurrentUser(null);
              setIsAuthenticated(false);
            } else {
              // For other errors, keep the stored user data
              console.error('Error refreshing user data:', error);
            }
          }
        } else {
          setCurrentUser(null);
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Auth check error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkLoggedIn();
  }, []);

  // Login function
  const login = async (credentials) => {
    setIsLoading(true);
    try {
      const response = await authService.login(credentials);
      setCurrentUser(response.user);
      setIsAuthenticated(true);
      return response;
    } catch (error) {
      const errorMessage = error.error || 'Login failed. Please try again.';
      showError(errorMessage, 'Login Error');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Register function
  const register = async (userData) => {
    setIsLoading(true);
    try {
      const response = await authService.register(userData);
      return response;
    } catch (error) {
      const errorMessage = error.error || 'Registration failed. Please try again.';
      showError(errorMessage, 'Registration Error');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    authService.logout();
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  // Refresh user data
  const refreshUser = async () => {
    try {
      const response = await authService.getCurrentUser();
      setCurrentUser(response.data);
      return response.data;
    } catch (error) {
      console.error('Failed to refresh user data:', error);
      throw error;
    }
  };

  // Context value
  const value = {
    currentUser,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    refreshUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
