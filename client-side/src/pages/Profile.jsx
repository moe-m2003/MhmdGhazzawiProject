import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { usePopup } from '../context/PopupContext';
import { profileService, authService } from '../services/api';
import { FaUserShield, FaUser } from 'react-icons/fa';

function Profile() {
  const { currentUser, refreshUser } = useAuth();
  const { showSuccess, showError, showInfo } = usePopup();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: currentUser?.fullName || '',
    email: currentUser?.email || '',
    address: currentUser?.address || '',
    country: currentUser?.country || 'Lebanon',
    phone: currentUser?.phone || '',
    role: currentUser?.role || 'user'
  });

  // Validate Lebanese phone number
  const isValidLebanesePhone = (phone) => {
    // Remove any spaces, dashes, or parentheses
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
    
    // Should be exactly 8 digits
    if (cleanPhone.length !== 8) return false;

    // Should start with valid Lebanese prefixes
    return cleanPhone.startsWith('03') || 
           cleanPhone.startsWith('70') || 
           cleanPhone.startsWith('71') || 
           cleanPhone.startsWith('76') || 
           cleanPhone.startsWith('81');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'phone') {
      // Only allow digits, spaces, dashes, plus, and parentheses
      const sanitizedValue = value.replace(/[^\d\s\-\+\(\)]/g, '');
      
      // Always allow updates to form data during editing
      setFormData(prev => ({
        ...prev,
        [name]: sanitizedValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Check if any changes were made
  const hasChanges = () => {
    return (
      formData.fullName !== currentUser?.fullName ||
      formData.address !== currentUser?.address ||
      formData.phone !== currentUser?.phone
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if any changes were made
    if (!hasChanges()) {
      showInfo('Please make changes before saving');
      return;
    }

    // Validate phone number before submitting
    if (formData.phone && !isValidLebanesePhone(formData.phone)) {
      showError('Please enter a valid Lebanese phone number');
      return;
    }

    try {
      // Update profile using profile service
      const response = await profileService.updateProfile(formData);
      
      // Update current user in auth context
      await refreshUser();
      
      showSuccess('Profile updated successfully!');
      setIsEditing(false);
    } catch (error) {
      showError(error.message || 'Failed to update profile');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-blue-600 text-white py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-4 mb-4">
            {authService.isAdmin() ? (
              <FaUserShield className="text-4xl" />
            ) : (
              <FaUser className="text-4xl" />
            )}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">
                My Profile
              </h1>
              <p className="text-xl opacity-90 mt-2 flex items-center gap-2">
                {authService.isAdmin() ? (
                  <span className="bg-yellow-500 text-blue-900 px-3 py-1 rounded-full text-sm font-semibold">
                    Administrator
                  </span>
                ) : (
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    User
                  </span>
                )}
              </p>
            </div>
          </div>
          <p className="text-xl opacity-90 mt-4">
            View and manage your personal information
          </p>
        </div>
      </div>

      {/* Profile Content */}
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">Personal Information</h2>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className={`px-4 py-2 rounded-md transition-colors duration-200 ${
                isEditing
                  ? 'bg-gray-500 hover:bg-gray-600 text-white hover:cursor-pointer'
                  : 'bg-blue-600 hover:bg-blue-700 text-white hover:cursor-pointer'
              }`}
            >
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Role Information */}
            {currentUser?.role === 'admin' && (
              <div className="md:col-span-2 bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="text-lg font-semibold text-blue-800 mb-2">Administrator Access</h3>
                <p className="text-blue-600">
                  As an administrator, you have access to:
                </p>
                <ul className="mt-2 space-y-1 text-blue-700">
                  <li>• User management and permissions</li>
                  <li>• System configuration settings</li>
                  <li>• Analytics and reporting tools</li>
                  <li>• Support ticket management</li>
                </ul>
              </div>
            )}

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full p-2 border rounded-lg ${isEditing ? 'bg-white' : 'bg-gray-100'}`}
              />
            </div>

              {/* Email (Read-only) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <p className="text-lg">{currentUser?.email}</p>
                <p className="text-sm text-gray-500 mt-1">Email cannot be changed</p>
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
                  />
                ) : (
                  <p className="text-lg">{currentUser?.address || 'Not provided'}</p>
                )}
              </div>

              {/* Country (Read-only) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Country
                </label>
                <p className="text-lg">{currentUser?.country || 'Lebanon'}</p>
                <p className="text-sm text-gray-500 mt-1">Country cannot be changed</p>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                {isEditing ? (
                  <div className="flex">
                    <div className="flex-none w-20">
                      <input
                        type="text"
                        value="+961"
                        readOnly
                        className="w-full px-4 py-2 border border-gray-300 rounded-l-md bg-gray-50 text-gray-500 focus:outline-none"
                      />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="XX XXX XXX"
                      className="flex-1 px-4 py-2 border border-l-0 border-gray-300 rounded-r-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                ) : (
                  <p className="text-lg">+961 {currentUser?.phone || 'Not provided'}</p>
                )}
              </div>
            </div>

            {/* Save Button */}
            {isEditing && (
              <div className="flex justify-end mt-6">
                <button
                  type="submit"
                  className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-200 hover:cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
