import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaPhone, FaEnvelope, FaMapMarkerAlt, FaLock, FaEye, FaEyeSlash, FaCheck, FaTimes } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Lottie from 'lottie-react';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import ElecPulseAnimation from '../assets/animations/ElecPulse.json';
import AuthLayout from '../components/AuthLayout';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    country: 'Lebanon',
    address: '',
    password: '',
    confirmPassword: '',
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordMatch, setPasswordMatch] = useState(true);
  const [passwordStrength, setPasswordStrength] = useState({
    isValid: false,
    hasMinLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false,
  });
  
  const navigate = useNavigate();
  const { showError, showSuccess } = useToast();
  const { register, isLoading } = useAuth();

  useEffect(() => {
    // Check if passwords match
    if (formData.confirmPassword) {
      setPasswordMatch(formData.password === formData.confirmPassword);
    }
    
    // Check password strength
    const hasMinLength = formData.password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(formData.password);
    const hasLowerCase = /[a-z]/.test(formData.password);
    const hasNumber = /[0-9]/.test(formData.password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(formData.password);
    
    const isValid = hasMinLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar;
    
    setPasswordStrength({
      isValid,
      hasMinLength,
      hasUpperCase,
      hasLowerCase,
      hasNumber,
      hasSpecialChar,
    });
  }, [formData.password, formData.confirmPassword]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Special handling for phone number
    if (name === 'phone') {
      // Only allow numbers and limit to 8 digits
      const numericValue = value.replace(/\D/g, '');
      if (numericValue.length <= 8) {
        setFormData({
          ...formData,
          [name]: numericValue,
        });
      }
      return;
    }
    
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!passwordMatch) {
      showError('Passwords do not match!', 'Validation Error');
      return;
    }
    
    if (!passwordStrength.isValid) {
      showError('Password does not meet the requirements!', 'Password Error');
      return;
    }
    
    // Create user data object (exclude confirmPassword)
    const userData = {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      country: formData.country,
      address: formData.address,
      password: formData.password
    };
    
    try {
      // Call the register function from AuthContext
      await register(userData);
      
      // Show success toast
      showSuccess('Your account has been created successfully! Please log in.', 'Account Created');
      
      // Add a slight delay before redirecting to login page
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (error) {
      // Error is already handled by the AuthContext
      console.error('Registration error:', error);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  return (
    <AuthLayout isLoginPage={false}>
      {/* Form Content */}
      <motion.div 
        className="w-full max-w-md px-4 py-6 overflow-y-auto"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-semibold text-center mb-6">Create an Account</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaUser className="text-gray-400" />
            </div>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          
          {/* Phone Number */}
          <div className="relative">
            <div className="flex">
              <span className="inline-flex items-center px-3 bg-gray-200 text-gray-600 border border-r-0 border-gray-300 rounded-l-md">
                <FaPhone className="text-gray-400 mr-1" />
                +961
              </span>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full pl-3 pr-3 py-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>
          
          {/* Email */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaEnvelope className="text-gray-400" />
            </div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email (Optional)"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          {/* Country (Locked to Lebanon) */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaMapMarkerAlt className="text-gray-400" />
            </div>
            <input
              type="text"
              name="country"
              value="Lebanon"
              readOnly
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed focus:outline-none"
            />
          </div>
          
          {/* Address */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaMapMarkerAlt className="text-gray-400" />
            </div>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Address (City, street, building, floor)"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          
          {/* Password */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaLock className="text-gray-400" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute inset-y-0 right-0 flex items-center pr-3"
            >
              {showPassword ? (
                <FaEyeSlash className="text-gray-400 hover:text-gray-600" />
              ) : (
                <FaEye className="text-gray-400 hover:text-gray-600" />
              )}
            </button>
          </div>
          
          {/* Confirm Password */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaLock className="text-gray-400" />
            </div>
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              className={`w-full pl-10 pr-10 py-2 border ${
                formData.confirmPassword && !passwordMatch
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              } rounded-md focus:outline-none focus:ring-2`}
              required
            />
            <button
              type="button"
              onClick={toggleConfirmPasswordVisibility}
              className="absolute inset-y-0 right-0 flex items-center pr-3"
            >
              {showConfirmPassword ? (
                <FaEyeSlash className="text-gray-400 hover:text-gray-600" />
              ) : (
                <FaEye className="text-gray-400 hover:text-gray-600" />
              )}
            </button>
          </div>
          
          {/* Password Validation Requirements */}
          <motion.div 
            className="bg-gray-50 p-3 rounded-md border border-gray-200 space-y-2 overflow-hidden"
            initial={{ opacity: 0, maxHeight: 0 }}
            animate={{ 
              opacity: formData.password ? 1 : 0, 
              maxHeight: formData.password ? 300 : 0 
            }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <h4 className="text-sm font-medium text-gray-700 mb-2">Password Requirements:</h4>
            <div className="flex items-center">
              {passwordStrength.hasMinLength ? (
                <FaCheck className="text-green-500 mr-2 flex-shrink-0" />
              ) : (
                <FaTimes className="text-gray-400 mr-2 flex-shrink-0" />
              )}
              <span className={`${passwordStrength.hasMinLength ? 'text-green-600' : 'text-gray-600'} text-sm`}>
                At least 8 characters
              </span>
            </div>
            <div className="flex items-center">
              {passwordStrength.hasUpperCase ? (
                <FaCheck className="text-green-500 mr-2 flex-shrink-0" />
              ) : (
                <FaTimes className="text-gray-400 mr-2 flex-shrink-0" />
              )}
              <span className={`${passwordStrength.hasUpperCase ? 'text-green-600' : 'text-gray-600'} text-sm`}>
                At least one uppercase letter
              </span>
            </div>
            <div className="flex items-center">
              {passwordStrength.hasLowerCase ? (
                <FaCheck className="text-green-500 mr-2 flex-shrink-0" />
              ) : (
                <FaTimes className="text-gray-400 mr-2 flex-shrink-0" />
              )}
              <span className={`${passwordStrength.hasLowerCase ? 'text-green-600' : 'text-gray-600'} text-sm`}>
                At least one lowercase letter
              </span>
            </div>
            <div className="flex items-center">
              {passwordStrength.hasNumber ? (
                <FaCheck className="text-green-500 mr-2 flex-shrink-0" />
              ) : (
                <FaTimes className="text-gray-400 mr-2 flex-shrink-0" />
              )}
              <span className={`${passwordStrength.hasNumber ? 'text-green-600' : 'text-gray-600'} text-sm`}>
                At least one number
              </span>
            </div>
            <div className="flex items-center">
              {passwordStrength.hasSpecialChar ? (
                <FaCheck className="text-green-500 mr-2 flex-shrink-0" />
              ) : (
                <FaTimes className="text-gray-400 mr-2 flex-shrink-0" />
              )}
              <span className={`${passwordStrength.hasSpecialChar ? 'text-green-600' : 'text-gray-600'} text-sm`}>
                At least one special character
              </span>
            </div>
            <div className="flex items-center">
              {passwordMatch && formData.confirmPassword ? (
                <FaCheck className="text-green-500 mr-2 flex-shrink-0" />
              ) : (
                <FaTimes className="text-gray-400 mr-2 flex-shrink-0" />
              )}
              <span className={`${passwordMatch && formData.confirmPassword ? 'text-green-600' : 'text-gray-600'} text-sm`}>
                Passwords match
              </span>
            </div>
          </motion.div>
          
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={!passwordMatch || isLoading}
          >
            {isLoading ? 'Signing up...' : 'Sign Up'}
          </button>
          
          <div className="relative flex items-center justify-center mt-4">
            <div className="border-t border-gray-300 flex-grow"></div>
            <span className="mx-4 text-sm text-gray-500">OR</span>
            <div className="border-t border-gray-300 flex-grow"></div>
          </div>
          
          <button
            type="button"
            className="w-full flex justify-center items-center bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-50 transition-transform hover:scale-[1.02]"
            style={{ height: '40px' }}
          >
            <svg width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="mr-3">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              <path fill="none" d="M0 0h48v48H0z"/>
            </svg>
            <span className="text-sm font-medium">Sign up with Google</span>
          </button>
          
          <p className="text-center text-sm mt-4">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 hover:underline">
              Sign in
            </Link>
          </p>
        </form>
      </motion.div>

      {/* Blue Panel Content */}
      <motion.div 
        className="text-center text-white"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 50 }}
        transition={{ duration: 0.5 }}
      >
        <div className="w-48 h-48 mx-auto mb-6">
          <Lottie animationData={ElecPulseAnimation} loop={true} />
        </div>
        <h2 className="text-3xl font-bold mb-4">Join ElecTrack Today!</h2>
        <p className="text-xl">
          Start monitoring your electricity usage and save on your energy bills.
        </p>
      </motion.div>
    </AuthLayout>
  );
};

export default Signup;
