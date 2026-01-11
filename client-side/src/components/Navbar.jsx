import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { authService } from '../services/api'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const dropdownRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated, currentUser, logout } = useAuth()
  
  // Function to check if the link is active
  const isActive = (path) => location.pathname === path

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [isMenuOpen])

  // Handle clicks outside the dropdown to close it
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        // setIsDropdownOpen(false) // Removed this line
      }
    }
    
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [dropdownRef])

  // Handle logout
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Animation variants for mobile menu
  const menuVariants = {
    hidden: { 
      transform: "translateX(-100%)",
      transition: { 
        duration: 0.2,
        ease: "easeOut"
      }
    },
    visible: { 
      transform: "translateX(0%)",
      transition: { 
        duration: 0.2,
        ease: "easeOut"
      }
    }
  }

  return (
    <nav className="bg-white shadow-md relative z-40">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <svg className="h-8 w-8 text-blue-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2L4.09344 12.6879C3.74463 13.1064 3.57023 13.3157 3.57078 13.4925C3.57126 13.6461 3.63788 13.7923 3.75043 13.8932C3.88044 14.0089 4.14435 14.0089 4.67216 14.0089H11.5L11 22L19.9066 11.3121C20.2554 10.8936 20.4298 10.6843 20.4292 10.5075C20.4287 10.3539 20.3621 10.2077 20.2496 10.1068C20.1196 9.99109 19.8556 9.99109 19.3278 9.99109H12.5L13 2Z" 
                  fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
              <span className="ml-2 text-xl font-bold">ElecTrack</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link 
              to="/" 
              className="relative px-3 py-2 transition-colors duration-200 group"
            >
              <span className={`inline-block w-full text-center ${
                isActive('/') ? 'text-white font-medium' : 'text-gray-700 group-hover:text-white'
              }`}>Home</span>
              <span className={`absolute inset-0 rounded-full ${
                isActive('/') ? 'bg-blue-500' : 'bg-transparent group-hover:bg-blue-500'
              } -z-10 transition-colors duration-200`}></span>
            </Link>
            <Link 
              to="/about" 
              className="relative px-3 py-2 transition-colors duration-200 group"
            >
              <span className={`inline-block w-full text-center ${
                isActive('/about') ? 'text-white font-medium' : 'text-gray-700 group-hover:text-white'
              }`}>About</span>
              <span className={`absolute inset-0 rounded-full ${
                isActive('/about') ? 'bg-blue-500' : 'bg-transparent group-hover:bg-blue-500'
              } -z-10 transition-colors duration-200`}></span>
            </Link>
            <Link 
              to="/services" 
              className="relative px-3 py-2 transition-colors duration-200 group"
            >
              <span className={`inline-block w-full text-center ${
                isActive('/services') ? 'text-white font-medium' : 'text-gray-700 group-hover:text-white'
              }`}>Services</span>
              <span className={`absolute inset-0 rounded-full ${
                isActive('/services') ? 'bg-blue-500' : 'bg-transparent group-hover:bg-blue-500'
              } -z-10 transition-colors duration-200`}></span>
            </Link>
            <Link 
              to="/contact" 
              className="relative px-3 py-2 transition-colors duration-200 group"
            >
              <span className={`inline-block w-full text-center ${
                isActive('/contact') ? 'text-white font-medium' : 'text-gray-700 group-hover:text-white'
              }`}>Contact</span>
              <span className={`absolute inset-0 rounded-full ${
                isActive('/contact') ? 'bg-blue-500' : 'bg-transparent group-hover:bg-blue-500'
              } -z-10 transition-colors duration-200`}></span>
            </Link>
            <Link 
              to="/report" 
              className="relative px-3 py-2 transition-colors duration-200 group"
            >
              <span className={`inline-block w-full text-center ${
                isActive('/report') ? 'text-white font-medium' : 'text-gray-700 group-hover:text-white'
              }`}>Report</span>
              <span className={`absolute inset-0 rounded-full ${
                isActive('/report') ? 'bg-blue-500' : 'bg-transparent group-hover:bg-blue-500'
              } -z-10 transition-colors duration-200`}></span>
            </Link>
            
            {/* Profile Dropdown with CSS hover solution */}
            <div className="relative ml-4 group">
              <div className="flex items-center cursor-pointer p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700 group-hover:text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              
              {/* Dropdown Menu using CSS for hover */}
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300">
                {!isAuthenticated ? (
                  <Link 
                    to="/login" 
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-500 hover:text-white"
                  >
                    Login
                  </Link>
                ) : (
                  <>
                    <Link 
                      to={authService.isAdmin() ? "/admin" : "/dashboard"} 
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-500 hover:text-white"
                    >
                      {authService.isAdmin() ? "Admin Dashboard" : "Dashboard"}
                    </Link>
                    <Link 
                      to="/profile" 
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-500 hover:text-white"
                    >
                      My Profile
                    </Link>
                    <button 
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-500 hover:text-white cursor-pointer"
                    >
                      Logout
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-500 focus:outline-none"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu - Full screen from left side */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              className="fixed top-0 left-0 w-full h-full bg-white shadow-lg overflow-y-auto z-[60]"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={menuVariants}
              onClick={(e) => e.stopPropagation()}
              style={{ 
                willChange: "transform",
                transform: "translateZ(0)",
                backfaceVisibility: "hidden"
              }}
            >
              {/* Mobile Menu Header */}
              <div className="py-3 px-4 border-b border-gray-200 bg-gradient-to-r from-blue-500 to-blue-600">
                <div className="flex justify-between items-center">
                  <Link to="/" className="flex items-center" onClick={() => setIsMenuOpen(false)}>
                    <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M13 2L4.09344 12.6879C3.74463 13.1064 3.57023 13.3157 3.57078 13.4925C3.57126 13.6461 3.63788 13.7923 3.75043 13.8932C3.88044 14.0089 4.14435 14.0089 4.67216 14.0089H11.5L11 22L19.9066 11.3121C20.2554 10.8936 20.4298 10.6843 20.4292 10.5075C20.4287 10.3539 20.3621 10.2077 20.2496 10.1068C20.1196 9.99109 19.8556 9.99109 19.3278 9.99109H12.5L13 2Z" 
                        fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                    </svg>
                    <span className="ml-2 text-xl font-bold text-white">ElecTrack</span>
                  </Link>
                  <button 
                    className="p-2 rounded-full hover:bg-blue-700 focus:outline-none transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                    aria-label="Close menu"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Mobile Menu Content */}
              <div className="py-2">
                {/* Mobile Menu Links */}
                <div className="px-4 py-6">
                  <ul>
                    {/* Navigation Links */}
                    <li>
                      <Link 
                        to="/" 
                        className={`flex items-center px-4 py-3 rounded-lg mb-1 ${
                          isActive('/') 
                            ? 'bg-blue-50 text-blue-600 font-medium' 
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        Home
                      </Link>
                    </li>
                    <li>
                      <Link 
                        to="/about" 
                        className={`flex items-center px-4 py-3 rounded-lg mb-1 ${
                          isActive('/about') 
                            ? 'bg-blue-50 text-blue-600 font-medium' 
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        About
                      </Link>
                    </li>
                    <li>
                      <Link 
                        to="/services" 
                        className={`flex items-center px-4 py-3 rounded-lg mb-1 ${
                          isActive('/services') 
                            ? 'bg-blue-50 text-blue-600 font-medium' 
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Services
                      </Link>
                    </li>
                    <li>
                      <Link 
                        to="/contact" 
                        className={`flex items-center px-4 py-3 rounded-lg mb-1 ${
                          isActive('/contact') 
                            ? 'bg-blue-50 text-blue-600 font-medium' 
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7a2 2 0 002 2z" />
                        </svg>
                        Contact
                      </Link>
                    </li>
                    <li>
                      <Link 
                        to="/report" 
                        className={`flex items-center px-4 py-3 rounded-lg mb-1 ${
                          isActive('/report') 
                            ? 'bg-blue-50 text-blue-600 font-medium' 
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        Report Problem
                      </Link>
                    </li>
                    
                    {/* Account Links */}
                    <li className="mt-6 border-t border-gray-200 pt-6">
                      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Account</h3>
                      <ul>
                        {!isAuthenticated ? (
                          <>
                            <li>
                              <Link 
                                to="/login" 
                                className="flex items-center px-4 py-3 rounded-lg mb-1 text-gray-700 hover:bg-gray-50"
                                onClick={() => setIsMenuOpen(false)}
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                                </svg>
                                Login
                              </Link>
                            </li>
                          </>
                        ) : (
                          <>
                            <li>
                              <Link 
                                to="/dashboard" 
                                className="flex items-center px-4 py-3 rounded-lg mb-1 text-gray-700 hover:bg-gray-50"
                                onClick={() => setIsMenuOpen(false)}
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                </svg>
                                Dashboard
                              </Link>
                            </li>
                            <li>
                              <Link 
                                to="/profile" 
                                className="flex items-center px-4 py-3 rounded-lg mb-1 text-gray-700 hover:bg-gray-50"
                                onClick={() => setIsMenuOpen(false)}
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                My Profile
                              </Link>
                            </li>
                            <li>
                              <button 
                                onClick={() => {
                                  handleLogout();
                                  setIsMenuOpen(false);
                                }}
                                className="flex items-center w-full px-4 py-3 rounded-lg mb-1 text-gray-700 hover:bg-gray-50 cursor-pointer"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                Logout
                              </button>
                            </li>
                          </>
                        )}
                      </ul>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}

export default Navbar
