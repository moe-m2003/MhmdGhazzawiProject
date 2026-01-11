import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebook, FaYoutube, FaTwitter, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-blue-500 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1">
            <div className="flex items-center mb-4">
              <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2L4.09344 12.6879C3.74463 13.1064 3.57023 13.3157 3.57078 13.4925C3.57126 13.6461 3.63788 13.7923 3.75043 13.8932C3.88044 14.0089 4.14435 14.0089 4.67216 14.0089H11.5L11 22L19.9066 11.3121C20.2554 10.8936 20.4298 10.6843 20.4292 10.5075C20.4287 10.3539 20.3621 10.2077 20.2496 10.1068C20.1196 9.99109 19.8556 9.99109 19.3278 9.99109H12.5L13 2Z" 
                  fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
              <span className="ml-2 text-xl font-bold">ElecTrack</span>
            </div>
            <p className="text-sm text-blue-100 mb-4">
            Monitor, analyze, and optimize your electricity usage with our advanced tracking system. Save money and reduce your environmental impact.
            </p>
          </div>

          {/* Pages */}
          <div className="col-span-1">
            <h3 className="text-lg font-bold mb-4">Pages</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-blue-100 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-blue-100 hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/contact" className="text-blue-100 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="col-span-1">
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <FaPhone className="mr-2 text-blue-200" />
                <span>+961 1 234 567</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="mr-2 text-blue-200" />
                <a href="mailto:info@electrack.com" className="hover:underline">info@electrack.com</a>
              </li>
              <li className="flex items-start">
                <FaMapMarkerAlt className="mr-2 text-blue-200 mt-1" />
                <span>123 Energy Street, Beirut, Lebanon</span>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-bold mb-4">Links</h3>
            <ul className="space-y-2">
              <li><Link to="/privacy-policy" className="text-blue-100 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-of-use" className="text-blue-100 hover:text-white transition-colors">Terms of Use</Link></li>
            </ul>
            
            {/* Social Media */}
            <h3 className="text-lg font-bold mt-6 mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-white p-2 rounded-full text-blue-500 hover:bg-blue-100 transition-colors">
                <FaInstagram />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-white p-2 rounded-full text-blue-500 hover:bg-blue-100 transition-colors">
                <FaFacebook />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="bg-white p-2 rounded-full text-blue-500 hover:bg-blue-100 transition-colors">
                <FaYoutube />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="bg-white p-2 rounded-full text-blue-500 hover:bg-blue-100 transition-colors">
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="bg-black py-4 text-center text-sm">
        &copy; Copyright {currentYear} ElecTrack All Right Reserved
      </div>
    </footer>
  );
}

export default Footer;
