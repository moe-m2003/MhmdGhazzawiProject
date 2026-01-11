import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lottie from 'lottie-react';
import { usePopup, POPUP_TYPES } from '../context/PopupContext';
import successAnimation from '../assets/animations/Sucess-Animation.json';
import { FaInfoCircle, FaExclamationTriangle, FaTimes } from 'react-icons/fa';

function Popup() {
  const { popup, closePopup } = usePopup();
  const { isOpen, type, title, message } = popup;

  // Define animation and styling based on popup type
  const getTypeConfig = () => {
    switch (type) {
      case POPUP_TYPES.SUCCESS:
        return {
          icon: (
            <div className="w-16 h-16 mx-auto">
              <Lottie animationData={successAnimation} loop={false} />
            </div>
          ),
          bgColor: 'bg-white',
          borderColor: 'border-green-500',
          titleColor: 'text-green-600',
        };
      case POPUP_TYPES.ERROR:
        return {
          icon: <FaTimes className="w-12 h-12 text-red-500 mx-auto" />,
          bgColor: 'bg-white',
          borderColor: 'border-red-500',
          titleColor: 'text-red-600',
        };
      case POPUP_TYPES.WARNING:
        return {
          icon: <FaExclamationTriangle className="w-12 h-12 text-yellow-500 mx-auto" />,
          bgColor: 'bg-white',
          borderColor: 'border-yellow-500',
          titleColor: 'text-yellow-600',
        };
      case POPUP_TYPES.INFO:
      default:
        return {
          icon: <FaInfoCircle className="w-12 h-12 text-blue-500 mx-auto" />,
          bgColor: 'bg-white',
          borderColor: 'border-blue-500',
          titleColor: 'text-blue-600',
        };
    }
  };

  const typeConfig = getTypeConfig();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
          {/* Popup Content */}
          <motion.div
            className={`relative ${typeConfig.bgColor} rounded-lg shadow-xl max-w-md w-full border-t-4 ${typeConfig.borderColor} overflow-hidden pointer-events-auto`}
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Close Button */}
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors"
              onClick={closePopup}
            >
              <FaTimes className="w-5 h-5" />
            </button>

            <div className="p-6">
              {/* Icon */}
              <div className="mb-4">{typeConfig.icon}</div>

              {/* Title */}
              {title && (
                <h3 className={`text-xl font-bold text-center mb-2 ${typeConfig.titleColor}`}>
                  {title}
                </h3>
              )}

              {/* Message */}
              {message && (
                <p className="text-gray-600 text-center mb-4">
                  {message}
                </p>
              )}

              {/* Custom Content */}
              {popup.customContent && (
                <div className="mb-4">
                  {popup.customContent}
                </div>
              )}

              {/* Action Buttons */}
              {Array.isArray(popup.actions) && popup.actions.length > 0 && (
                <div className="flex justify-center gap-4 pb-2">
                  {popup.actions.map((action, idx) => (
                    <button
                      key={idx}
                      className={
                        `px-4 py-2 rounded font-semibold transition ` +
                        (action.style === 'danger' ? 'bg-red-600 text-white hover:bg-red-700' :
                         action.style === 'secondary' ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' :
                         'bg-blue-600 text-white hover:bg-blue-700')
                      }
                      onClick={() => {
                        closePopup();
                        if (typeof action.onClick === 'function') action.onClick();
                      }}
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default Popup;
