import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaChartLine, 
  FaUsers, 
  FaEnvelope, 
  FaClipboardList,
  FaDollarSign,
  FaBolt,
  FaCreditCard,
  FaCog,
  FaExclamationTriangle,
  FaSignOutAlt,
  FaHome,
  FaUserShield
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const menuItems = [
  { path: '/admin', icon: FaChartLine, label: 'Overview' },
  { path: '/admin/users', icon: FaUsers, label: 'Users' },
  { path: '/admin/messages', icon: FaEnvelope, label: 'Messages' },
  { path: '/admin/reports', icon: FaExclamationTriangle, label: 'Reports' },
  { path: '/admin/dollar-rate', icon: FaDollarSign, label: 'Dollar Rate' },
  { path: '/admin/kw-price', icon: FaBolt, label: 'KW Price' },
  { path: '/admin/consumption', icon: FaBolt, label: 'KW Consumptions' },
  { path: '/admin/payments', icon: FaCreditCard, label: 'Payments' },
  { path: '/admin/settings', icon: FaCog, label: 'Settings' },
];

function AdminSidebar() {
  const location = useLocation();
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleHome = () => {
    navigate('/');
  };

  return (
    <aside className="w-64 bg-gradient-to-b from-blue-600 to-blue-800 text-white shadow-lg flex flex-col h-screen">
      {/* Admin Profile Section */}
      <div className="p-6 border-b border-blue-500">
        <div className="flex items-center space-x-3">
          <div className="bg-white p-2 rounded-full shadow-md">
            <FaUserShield className="text-blue-600 text-xl" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Admin Panel</h2>
            <p className="text-sm text-blue-100">{currentUser?.fullName}</p>
          </div>
        </div>
      </div>
      
      {/* Navigation Menu */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'bg-white text-blue-600 shadow-md transform scale-105' 
                      : 'text-blue-100 hover:bg-blue-700 hover:transform hover:scale-102'
                  }`}
                >
                  <Icon className="text-xl flex-shrink-0" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-blue-500">
        <div className="flex flex-col space-y-2">
          <button
            onClick={handleHome}
            className="flex items-center px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-700 transition-all duration-200"
          >
            <FaHome className="mr-3" />
            <span className="font-medium">Home</span>
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-700 transition-all duration-200"
          >
            <FaSignOutAlt className="mr-3" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

export default AdminSidebar;
