import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { usePopup } from '../context/PopupContext';
import { useAuth } from '../context/AuthContext';
import { reportService } from '../services/api';

function Report() {
  const { showSuccess, showError } = usePopup();
  const { currentUser, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: 'Lebanon',
    address: '',
    urgency: 'medium',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Use effect to pre-fill user data
  useEffect(() => {
    if (currentUser) {
      setFormData(prevState => ({
        ...prevState,
        name: currentUser.fullName || '',
        email: currentUser.email || '',
        address: currentUser.address || '',
        country: currentUser.country || 'Lebanon'
      }));
    }
  }, [currentUser]);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/report' } });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Form validation
    if (!formData.name || !formData.email || !formData.address || !formData.message) {
      showError(
        "Please fill in all required fields.",
        "Form Incomplete"
      );
      return;
    }
    
    try {
      // Send report using report service
      await reportService.createReport(formData);
      
      // Show success popup
      showSuccess(
        "Your problem report has been submitted successfully! Our team will review it shortly.",
        "Report Submitted",
        { duration: 2000 }
      );
      
      // Reset form after submission
      setFormData({
        name: '',
        email: '',
        country: 'Lebanon',
        address: '',
        urgency: 'medium',
        message: ''
      });
    } catch (error) {
      showError(
        error.message || 'Failed to submit report. Please try again.',
        'Error'
      );
    }
  };

  return (
    <div className="min-h-screen">
      {/* Blue background header section */}
      <div className="bg-blue-600 text-white py-16 px-4 relative">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">Report Problem</h1>
          <p className="text-lg max-w-2xl mx-auto">
            If you need our help, have questions about how to use the platform or are experiencing technical difficulties,
            please do not hesitate to contact us.
          </p>
        </div>
      </div>
      
      {/* Form section with centered wave */}
      <div className="container mx-auto max-w-4xl px-4 py-12 relative z-10">
        {/* Wave shape in the center */}
        <div className="absolute top-0 left-0 right-0 h-16 overflow-hidden">
          <svg 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none" 
            className="absolute top-0 left-0 w-full h-full"
            fill="white"
          >
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C0,0,0,0,0,0z"></path>
          </svg>
        </div>
        
        <div className="bg-white rounded-lg shadow-none md:shadow-xl p-8 mt-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your name*</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-300 rounded-md bg-gray-50 cursor-not-allowed"
                  placeholder="Enter your first name"
                  required
                />
              </div>
              
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Contact email*</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-300 rounded-md bg-gray-50 cursor-not-allowed"
                  placeholder="Enter your email address"
                  required
                />
              </div>
              
              {/* Country */}
              <div>
                <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">Country*</label>
                <input
                  type="text"
                  id="country"
                  name="country"
                  value="Lebanon"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
                  readOnly
                />
              </div>
              
              {/* Address */}
              <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Address*</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-300 rounded-md bg-gray-50 cursor-not-allowed"
                  placeholder="Enter your address"
                  required
                />
              </div>
              
              {/* Urgency Level */}
              <div className="md:col-span-2">
                <label htmlFor="urgency" className="block text-sm font-medium text-gray-700 mb-1">Urgency Level*</label>
                <div className="relative">
                  <select
                    id="urgency"
                    name="urgency"
                    value={formData.urgency}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                    required
                  >
                    <option value="low">Low - Not urgent</option>
                    <option value="medium">Medium - Needs attention</option>
                    <option value="high">High - Urgent issue</option>
                    <option value="critical">Critical - System down</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Your Problem*</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Type your message here..."
                required
              ></textarea>
            </div>
            
            {/* Terms and conditions */}
            <div className="text-sm text-gray-600">
              By submitting this form you agree to our terms and conditions and our Privacy Policy which explains how we may collect, use and disclose your personal information including to third parties.
            </div>
            
            {/* Submit Button */}
            <div>
              <Button 
                onClick={handleSubmit} 
                variant="primary" 
                size="medium"
                className='hover:cursor-pointer'
              >
                Report
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Report;
