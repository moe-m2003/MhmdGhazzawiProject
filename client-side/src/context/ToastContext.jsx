import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import ToastContainer, { TOAST_TYPES } from '../components/Toast';

// Create context for toast management
const ToastContext = createContext();

// Custom hook to use the toast context
export const useToast = () => useContext(ToastContext);

// Toast provider component
export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  // Add a new toast
  const addToast = useCallback(({ type, title, message, duration = 3000 }) => {
    const id = Date.now().toString();
    
    setToasts((prevToasts) => [
      ...prevToasts,
      {
        id,
        type,
        title,
        message,
        duration,
      },
    ]);

    // Auto-remove toast after duration
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
    
    return id;
  }, []);

  // Remove a toast by id
  const removeToast = useCallback((id) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
  }, []);

  // Convenience methods for different toast types
  const showSuccess = useCallback((message, title, options = {}) => {
    return addToast({
      type: TOAST_TYPES.SUCCESS,
      title: title || 'Success',
      message,
      ...options,
    });
  }, [addToast]);

  const showError = useCallback((message, title, options = {}) => {
    return addToast({
      type: TOAST_TYPES.ERROR,
      title: title || 'Error',
      message,
      ...options,
    });
  }, [addToast]);

  const showInfo = useCallback((message, title, options = {}) => {
    return addToast({
      type: TOAST_TYPES.INFO,
      title: title || 'Information',
      message,
      ...options,
    });
  }, [addToast]);

  const showWarning = useCallback((message, title, options = {}) => {
    return addToast({
      type: TOAST_TYPES.WARNING,
      title: title || 'Warning',
      message,
      ...options,
    });
  }, [addToast]);

  // Clear all toasts
  const clearToasts = useCallback(() => {
    setToasts([]);
  }, []);

  return (
    <ToastContext.Provider
      value={{
        toasts,
        addToast,
        removeToast,
        showSuccess,
        showError,
        showInfo,
        showWarning,
        clearToasts,
      }}
    >
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  );
};

export default ToastContext;
