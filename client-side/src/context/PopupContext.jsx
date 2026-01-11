import React, { createContext, useContext, useState } from 'react';

// Create context for popup management
const PopupContext = createContext();

// Custom hook to use the popup context
export const usePopup = () => useContext(PopupContext);

// Popup types
export const POPUP_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning',
};

// Popup provider component
export const PopupProvider = ({ children }) => {
  const [popup, setPopup] = useState({
    isOpen: false,
    type: POPUP_TYPES.SUCCESS,
    title: '',
    message: '',
    duration: 2000, // Default duration in milliseconds (reduced from 3000)
    onClose: null,
    actions: [],
    customContent: null,
  });

  // Show popup with specified parameters
  const showPopup = ({
    type = POPUP_TYPES.SUCCESS,
    title = '',
    message = '',
    duration = 2000, // Default parameter also reduced
    onClose = null,
    actions = [],
    customContent = null,
  }) => {
    setPopup({
      isOpen: true,
      type,
      title,
      message,
      duration,
      onClose,
      actions,
      customContent,
    });

    // Auto-close popup after duration if duration is greater than 0
    if (duration > 0) {
      setTimeout(() => {
        closePopup();
        if (onClose) onClose();
      }, duration);
    }
  };

  // Show success popup (convenience method)
  const showSuccess = (message, title = 'Success', options = {}) => {
    showPopup({
      type: POPUP_TYPES.SUCCESS,
      title,
      message,
      ...options,
    });
  };

  // Show error popup (convenience method)
  const showError = (message, title = 'Error', options = {}) => {
    showPopup({
      type: POPUP_TYPES.ERROR,
      title,
      message,
      ...options,
    });
  };

  // Show info popup (convenience method)
  const showInfo = (message, title = 'Information', options = {}) => {
    showPopup({
      type: POPUP_TYPES.INFO,
      title,
      message,
      ...options,
    });
  };

  // Show warning popup (convenience method)
  const showWarning = (message, title = 'Warning', options = {}) => {
    showPopup({
      type: POPUP_TYPES.WARNING,
      title,
      message,
      ...options,
    });
  };

  // Close popup
  const closePopup = () => {
    setPopup((prev) => ({
      ...prev,
      isOpen: false,
    }));
  };

  return (
    <PopupContext.Provider
      value={{
        popup,
        showPopup,
        showSuccess,
        showError,
        showInfo,
        showWarning,
        closePopup,
      }}
    >
      {children}
    </PopupContext.Provider>
  );
};

export default PopupContext;
