import React, { useState, forwardRef, useImperativeHandle } from 'react';
import { usePopup, POPUP_TYPES } from '../context/PopupContext';
import { FaCalendarAlt, FaBolt, FaDollarSign } from 'react-icons/fa';

const ConsumptionForm = forwardRef(({ onSubmit, kwPrice = 0.12 }, ref) => {
  const [formData, setFormData] = useState({
    consumption: '',
    readingDate: new Date().toISOString().slice(0, 7) // Default to current month
  });
  const [errors, setErrors] = useState({});
  const { showPopup } = usePopup();

  useImperativeHandle(ref, () => ({
    submit: async () => {
      if (!validateForm()) return false;
      
      try {
        // Format the data before submission
        const formattedData = {
          ...formData,
          // Ensure the date is in the correct format (YYYY-MM)
          readingDate: formData.readingDate,
          // kwPrice is handled on the server side
        };
        
        console.log('Submitting formatted data:', formattedData);
        const success = await onSubmit(formattedData);
        
        if (success) {
          setFormData({
            consumption: '',
            readingDate: new Date().toISOString().slice(0, 7)
          });
          setErrors({});
        }
        return success;
      } catch (error) {
        showPopup({ 
          type: POPUP_TYPES.ERROR, 
          message: error.message || 'Error submitting consumption data' 
        });
        return false;
      }
    }
  }));

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.consumption) {
      newErrors.consumption = 'Consumption value is required';
    } else if (isNaN(formData.consumption) || parseFloat(formData.consumption) < 0) {
      newErrors.consumption = 'Please enter a valid positive number';
    }
    
    if (!formData.readingDate) {
      newErrors.readingDate = 'Reading date is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  return (
    <form className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="mb-6">
          <label htmlFor="readingDate" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <FaCalendarAlt className="mr-2 text-blue-500" />
            Reading Month
        </label>
          <div className="relative">
        <input
          type="month"
              id="readingDate"
              name="readingDate"
              value={formData.readingDate}
              onChange={handleChange}
              className={`block w-full rounded-lg border ${
                errors.readingDate ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-gray-50'
              } shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 pl-10 transition-colors duration-200`}
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaCalendarAlt className="h-5 w-5 text-gray-400" />
            </div>
          </div>
          {errors.readingDate && (
            <p className="mt-2 text-sm text-red-600 flex items-center">
              <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.readingDate}
            </p>
          )}
      </div>

        <div className="mb-6">
          <label htmlFor="consumption" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <FaBolt className="mr-2 text-yellow-500" />
          Consumption (KW)
        </label>
          <div className="relative">
        <input
          type="number"
          id="consumption"
              name="consumption"
              value={formData.consumption}
              onChange={handleChange}
          min="0"
              step="0.01"
              placeholder="Enter consumption value"
              className={`block w-full rounded-lg border ${
                errors.consumption ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-gray-50'
              } shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 pl-10 transition-colors duration-200 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaBolt className="h-5 w-5 text-gray-400" />
            </div>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span className="text-gray-500 sm:text-sm font-medium">KW</span>
            </div>
          </div>
          {errors.consumption && (
            <p className="mt-2 text-sm text-red-600 flex items-center">
              <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.consumption}
            </p>
          )}
        </div>

        <div className="bg-blue-50 p-5 rounded-lg border border-blue-100">
          <h4 className="text-sm font-medium text-blue-800 mb-3 flex items-center">
            <FaDollarSign className="mr-2 text-blue-500" />
            Rate Information
          </h4>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Current Rate:</span>
              <span className="text-sm font-semibold text-blue-700">${kwPrice} per KW</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Estimated Cost:</span>
              <span className="text-sm font-semibold text-blue-700">
                ${formData.consumption 
                  ? (parseFloat(formData.consumption) * kwPrice).toFixed(2)
                  : '0.00'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
});

ConsumptionForm.displayName = 'ConsumptionForm';

export default ConsumptionForm;
