import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from 'react-icons/fa';
import { createPortal } from 'react-dom';

// Toast types
export const TOAST_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning',
};

// Toast container that will be rendered at the root level
const ToastContainer = ({ toasts, removeToast }) => {
  return createPortal(
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-md">
      <AnimatePresence>
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} removeToast={removeToast} />
        ))}
      </AnimatePresence>
    </div>,
    document.body
  );
};

// Individual toast component
const Toast = ({ toast, removeToast }) => {
  const { id, type, message, title } = toast;

  // Define styling based on toast type
  const getTypeConfig = () => {
    switch (type) {
      case TOAST_TYPES.SUCCESS:
        return {
          icon: <FaCheckCircle className="w-5 h-5 text-white" />,
          bgColor: 'bg-gradient-to-r from-green-500 to-green-600',
          borderColor: 'border-green-700',
        };
      case TOAST_TYPES.ERROR:
        return {
          icon: <FaExclamationCircle className="w-5 h-5 text-white" />,
          bgColor: 'bg-gradient-to-r from-red-500 to-red-600',
          borderColor: 'border-red-700',
        };
      case TOAST_TYPES.WARNING:
        return {
          icon: <FaExclamationCircle className="w-5 h-5 text-white" />,
          bgColor: 'bg-gradient-to-r from-yellow-500 to-yellow-600',
          borderColor: 'border-yellow-700',
        };
      case TOAST_TYPES.INFO:
      default:
        return {
          icon: <FaInfoCircle className="w-5 h-5 text-white" />,
          bgColor: 'bg-gradient-to-r from-blue-500 to-blue-600',
          borderColor: 'border-blue-700',
        };
    }
  };

  const typeConfig = getTypeConfig();

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      className={`${typeConfig.bgColor} text-white rounded-lg shadow-lg overflow-hidden flex items-start`}
      style={{ minWidth: '300px' }}
    >
      {/* Left color bar */}
      <div className={`w-1 h-full ${typeConfig.borderColor}`}></div>
      
      {/* Icon */}
      <div className="p-3 flex-shrink-0">
        {typeConfig.icon}
      </div>
      
      {/* Content */}
      <div className="py-3 pr-8 flex-grow">
        {title && <h4 className="font-bold text-sm">{title}</h4>}
        <p className="text-sm">{message}</p>
      </div>
      
      {/* Close button */}
      <button
        onClick={() => removeToast(id)}
        className="p-3 hover:bg-black hover:bg-opacity-10 transition-colors"
      >
        <FaTimes className="w-4 h-4 text-white" />
      </button>
    </motion.div>
  );
};

export default ToastContainer;
