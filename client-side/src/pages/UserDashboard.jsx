import React, { useState } from 'react';
import { FaChartLine, FaBolt, FaFileAlt, FaMoneyBill, FaHome, FaSignOutAlt, FaUser, FaBell, FaCog } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Overview from '../components/user/Overview';
import MyConsumptions from '../components/user/MyConsumptions';
import MyReports from '../components/user/MyReports';
import MyPayments from '../components/user/MyPayments';

function UserDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: <FaChartLine /> },
    { id: 'consumptions', label: 'My Consumptions', icon: <FaBolt /> },
    { id: 'reports', label: 'My Reports', icon: <FaFileAlt /> },
    { id: 'payments', label: 'My Payments', icon: <FaMoneyBill /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview />;
      case 'consumptions':
        return <MyConsumptions />;
      case 'reports':
        return <MyReports />;
      case 'payments':
        return <MyPayments />;
      default:
        return <Overview />;
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleHome = () => {
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Modern Sidebar */}
      <div className="w-64 bg-gradient-to-b from-blue-600 to-blue-800 text-white shadow-lg flex flex-col">
        <div className="p-6 border-b border-blue-500">
          <div className="flex items-center space-x-3">
            <div className="bg-white p-2 rounded-full shadow-md">
              <FaUser className="text-blue-600 text-xl" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Welcome,</h2>
              <p className="text-sm text-blue-100">{currentUser?.fullName}</p>
            </div>
          </div>
        </div>
        
        <nav className="mt-6 px-3 flex-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center px-4 py-3 mb-2 rounded-lg transition-all duration-200 ${
                activeTab === item.id
                  ? 'bg-white text-blue-600 shadow-md transform scale-105'
                  : 'text-blue-100 hover:bg-blue-700 hover:transform hover:scale-102'
              }`}
            >
              <span className="mr-3">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        
        <div className="p-4 border-t border-blue-500">
          <div className="flex flex-col space-y-2">
            <button
              onClick={handleHome}
              className="flex items-center px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-700 transition-all duration-200"
            >
              <FaHome className="mr-3" />
              Home
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-700 transition-all duration-200"
            >
              <FaSignOutAlt className="mr-3" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 capitalize">{activeTab}</h1>
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <FaBell className="text-gray-600" />
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <FaCog className="text-gray-600" />
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-blue-600 font-semibold">{currentUser?.fullName?.charAt(0) || 'U'}</span>
              </div>
              <span className="text-gray-700 font-medium">{currentUser?.fullName}</span>
            </div>
          </div>
        </header>
        
        {/* Content */}
        <div className="flex-1 overflow-auto p-6 bg-gray-50">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
