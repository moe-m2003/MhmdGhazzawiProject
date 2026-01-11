import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import Button from '../components/Button';
import ContactImage1 from "/assets/images/Contact-Image1.png"
import { usePopup } from '../context/PopupContext';
import { contactService } from '../services/api';

function Contact() {
  const [contactVisible, setContactVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    message: ''
  });
  const { showSuccess, showError } = usePopup();

  useEffect(() => {
    const handleScroll = () => {
      const contactSection = document.getElementById('contact-section');
      
      if (contactSection) {
        const position = contactSection.getBoundingClientRect();
        if (position.top < window.innerHeight * 0.75) {
          setContactVisible(true);
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on initial load
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Form validation
    if (!formData.name || !formData.email || !formData.message) {
      showError(
        "Please fill in all required fields.",
        "Form Incomplete"
      );
      return;
    }
    
    try {
      // Send message using contact service
      await contactService.sendMessage({
        name: formData.name,
        surname: formData.surname,
        email: formData.email,
        message: formData.message
      });
      
      // Show success popup
      showSuccess(
        "Your message has been sent successfully. We'll get back to you soon!",
        "Message Sent",
        { duration: 2000 }
      );
      
      // Reset form after submission
      setFormData({
        name: '',
        surname: '',
        email: '',
        message: ''
      });
    } catch (error) {
      showError(
        error.message || "Failed to send message. Please try again.",
        "Error"
      );
    }
  };

  return (
    <div>
      <PageHeader title="Contact Us" />
      
      <section id="contact-section" className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`max-w-7xl mx-auto transition-all duration-700 ${contactVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              {/* Left Side - Contact Image */}
              <div className="rounded-lg overflow-hidden ">
                <img 
                  src={ContactImage1} 
                  alt="Contact Us" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Right Side - Contact Information */}
              <div className="space-y-12">
                {/* Mobile Number */}
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                    <FaPhone className="text-blue-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">Mobile Number</h3>
                    <p className="text-lg font-medium">+961 1 234 567</p>
                  </div>
                </div>
                
                {/* Email */}
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                    <FaEnvelope className="text-blue-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">Email</h3>
                    <p className="text-lg font-medium">
                      <a href="mailto:electrack@gmail.com" className="underline">info@electrack.com</a>
                    </p>
                  </div>
                </div>
                
                {/* Address */}
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                    <FaMapMarkerAlt className="text-blue-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">Address</h3>
                    <p className="text-lg font-medium">123 Energy Street, Beirut, Lebanon</p>
                  </div>
                </div>
                
                {/* Google Map */}
                <div className="mt-8 rounded-lg overflow-hidden shadow-md">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6671.798929834151!2d35.4970284!3d33.8937912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151f170d61dd7625%3A0xecc09a998dd06692!2sBeirut%2C%20Lebanon!5e0!3m2!1sen!2sus!4v1712569140000!5m2!1sen!2sus" 
                    width="100%" 
                    height="200" 
                    style={{ border: 0 }} 
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Map of Saida, Lebanon"
                  ></iframe>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className={`mt-16 transition-all duration-700 delay-300 ${contactVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your first name"
                      required
                    />
                  </div>
                  
                  {/* Surname */}
                  <div>
                    <label htmlFor="surname" className="block text-sm font-medium text-gray-700 mb-1">Surname</label>
                    <input
                      type="text"
                      id="surname"
                      name="surname"
                      value={formData.surname}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your last name"
                      required
                    />
                  </div>
                  
                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                  
                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="5"
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Type your message here..."
                      required
                    ></textarea>
                  </div>
                </div>
                
                {/* Submit Button */}
                <div className="flex justify-center">
                  <Button 
                    onClick={handleSubmit} 
                    variant="primary" 
                    size="medium"
                    className='hover:cursor-pointer'
                  >
                    Submit
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
