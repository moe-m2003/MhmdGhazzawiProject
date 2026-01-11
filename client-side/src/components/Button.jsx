import React from 'react'
import { Link } from 'react-router-dom'

function Button({ to, onClick, children, variant = 'primary', size = 'medium', className = '', withArrow = false }) {
  // Base classes for all buttons
  const baseClasses = 'font-medium transition duration-300 inline-flex items-center justify-center'
  
  // Variant classes
  const variantClasses = {
    primary: 'bg-blue-500 hover:bg-blue-600 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
    outline: 'bg-transparent border border-blue-500 text-blue-500 hover:bg-blue-50'
  }
  
  // Size classes
  const sizeClasses = {
    small: 'text-sm py-2 px-4 rounded-full',
    medium: 'py-3 px-6 rounded-full',
    large: 'text-lg py-3 px-8 rounded-full'
  }
  
  // Arrow icon
  const arrowIcon = withArrow ? (
    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
    </svg>
  ) : null
  
  // Combine all classes
  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`
  
  // Render as Link if 'to' prop is provided, otherwise as button
  if (to) {
    return (
      <Link to={to} className={buttonClasses}>
        {children}
        {arrowIcon}
      </Link>
    )
  }
  
  return (
    <button onClick={onClick} className={buttonClasses}>
      {children}
      {arrowIcon}
    </button>
  )
}

export default Button
