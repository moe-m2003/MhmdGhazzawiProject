import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaLock, FaEye, FaEyeSlash, FaUser } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Lottie from 'lottie-react';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import ElecPulseAnimation from '../assets/animations/ElecPulse.json';
import AuthLayout from '../components/AuthLayout';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    emailOrPhone: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();
  const { login, isLoading } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.emailOrPhone.trim()) {
      newErrors.emailOrPhone = 'Email or phone number is required';
    } else {
      const input = formData.emailOrPhone.trim();
      const isEmail = /\S+@\S+\.\S+/.test(input);
      const cleanPhone = input.replace(/[\s\-\(\)]/g, '');
      const isValidPhone = (
        (cleanPhone.startsWith('03') || 
         cleanPhone.startsWith('70') || 
         cleanPhone.startsWith('71') || 
         cleanPhone.startsWith('76') || 
         cleanPhone.startsWith('81')) && 
        cleanPhone.length === 8
      );

      if (!isEmail && !isValidPhone) {
        newErrors.emailOrPhone = 'Please enter a valid email or Lebanese phone number';
      }
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showError('Please fill in all required fields', 'Login Failed');
      return;
    }
    
    try {
      // Call the login function from AuthContext
      const loginData = {
        email: formData.emailOrPhone.includes('@') ? formData.emailOrPhone : undefined,
        phone: !formData.emailOrPhone.includes('@') ? formData.emailOrPhone : undefined,
        password: formData.password
      };
      
      const response = await login(loginData);
      
      // Show success toast
      showSuccess(`Welcome back, ${response.user.fullName}!`, 'Login Successful');
      
      // Add a slight delay before redirecting based on role
      setTimeout(() => {
        // Redirect to admin dashboard if user is admin, otherwise to user dashboard
        navigate(response.user.role === 'admin' ? '/admin' : '/dashboard');
      }, 1000);
    } catch (error) {
      // Error is already handled by AuthContext
      console.error('Login error:', error);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <AuthLayout isLoginPage={true}>
      {/* Form Content */}
      <motion.div 
        className="w-full max-w-md px-4 py-6 overflow-y-auto"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 50 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-semibold text-center mb-6">Sign in & Discover</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email/Phone Input */}
          <div className="relative">
            <div className="relative flex items-center">
              <FaUser className="text-gray-500 absolute left-3 z-10" />
              <input
                type="text"
                name="emailOrPhone"
                value={formData.emailOrPhone}
                onChange={handleChange}
                placeholder="Email or Phone Number"
                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.emailOrPhone ? 'border-red-500' : 'border-gray-300'}`}
              />
            </div>
            {errors.emailOrPhone && <p className="text-red-500 text-sm mt-1">{errors.emailOrPhone}</p>}
            <p className="text-gray-500 text-sm mt-1">Example: user@email.com or 03XXXXXX</p>
          </div>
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
              className={`w-full pl-10 pr-10 py-2 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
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
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>
          <div className="flex justify-end">
            <a href="#" className="text-sm text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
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
            <span className="text-sm font-medium">Sign in with Google</span>
          </button>
          <p className="text-center text-sm mt-4">
            Don't have an account?{' '}
            <Link to="/signup" className="text-blue-600 hover:underline">
              Create an account
            </Link>
          </p>
        </form>
      </motion.div>

      {/* Blue Panel Content */}
      <motion.div 
        className="text-center text-white"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.5 }}
      >
        <div className="w-48 h-48 mx-auto mb-6">
          <Lottie animationData={ElecPulseAnimation} loop={true} />
        </div>
        <h2 className="text-3xl font-bold mb-4">Welcome Back!</h2>
        <p className="text-xl">
          Track your electricity consumption and manage your bills with ease.
        </p>
      </motion.div>
    </AuthLayout>
  );
};

export default Login;
