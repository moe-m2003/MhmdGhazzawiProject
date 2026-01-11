// API Configuration
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Application Configuration
export const APP_CONFIG = {
  // Electricity rate per KW
  ELECTRICITY_RATE: 0.12,
  
  // Date format for display
  DATE_FORMAT: 'YYYY-MM-DD',
  
  // Maximum consumption value
  MAX_CONSUMPTION: 100000,
  
  // Minimum consumption value
  MIN_CONSUMPTION: 0,
  
  // Consumption step value
  CONSUMPTION_STEP: 0.1
};

// Error Messages
export const ERROR_MESSAGES = {
  REQUIRED_FIELD: 'This field is required',
  INVALID_CONSUMPTION: 'Please enter a valid consumption value',
  INVALID_DATE: 'Please enter a valid date',
  SERVER_ERROR: 'An error occurred while processing your request',
  NETWORK_ERROR: 'Unable to connect to the server'
};

// Success Messages
export const SUCCESS_MESSAGES = {
  CONSUMPTION_ADDED: 'Consumption record added successfully',
  CONSUMPTION_UPDATED: 'Consumption record updated successfully',
  CONSUMPTION_DELETED: 'Consumption record deleted successfully'
}; 