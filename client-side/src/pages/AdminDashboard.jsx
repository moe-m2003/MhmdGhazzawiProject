import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaChartLine, 
  FaUsers, 
  FaEnvelope, 
  FaClipboardList,
  FaDollarSign,
  FaBolt,
  FaCreditCard,
  FaCog,
  FaArrowUp,
  FaArrowDown,
  FaEquals
} from 'react-icons/fa';
import { fetchDashboardKPIs } from '../services/dashboardService';

function AdminDashboard() {
  const [kpis, setKpis] = useState({ 
    users: [], 
    messages: [], 
    reports: [], 
    dollarRate: null, 
    kwPrice: null,
    pendingPayments: { count: 0, totalAmount: 0 }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadKPIs = async () => {
      setLoading(true);
      try {
        const data = await fetchDashboardKPIs();
        setKpis(data);
      } catch {
        setKpis({ 
          users: [], 
          messages: [], 
          reports: [], 
          dollarRate: null, 
          kwPrice: null,
          pendingPayments: { count: 0, totalAmount: 0 }
        });
      } finally {
        setLoading(false);
      }
    };
    loadKPIs();
  }, []);

  const adminCards = [
    { path: '/admin/users', icon: FaUsers, label: 'Users', color: 'blue', count: loading ? '...' : kpis.users.length },
    { path: '/admin/messages', icon: FaEnvelope, label: 'Messages', color: 'green', count: loading ? '...' : kpis.messages.length },
    { path: '/admin/reports', icon: FaClipboardList, label: 'Reports', color: 'yellow', count: loading ? '...' : kpis.reports.length },
    { path: '/admin/dollar-rate', icon: FaDollarSign, label: 'Dollar Rate', color: 'purple', count: loading ? '...' : (kpis.dollarRate ? `${kpis.dollarRate.toLocaleString()} L.L` : 'Not set') },
    { path: '/admin/kw-price', icon: FaBolt, label: 'KW Price', color: 'red', count: loading ? '...' : (kpis.kwPrice ? `${kpis.kwPrice} $` : 'Not set') },
    { 
      path: '/admin/payments', 
      icon: FaCreditCard, 
      label: 'Payments', 
      color: 'indigo', 
      count: loading ? '...' : `${kpis.pendingPayments.count} Pending`,
      subtitle: loading ? '' : `$${kpis.pendingPayments.totalAmount.toFixed(2)}`
    },
    { path: '/admin/settings', icon: FaCog, label: 'Settings', color: 'pink', count: '-' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header Section */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-blue-100 mt-1">Welcome to your administration panel</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {adminCards.map(({ path, icon: Icon, label, color, count, subtitle }) => (
          <Link 
            key={path} 
            to={path}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-4 text-white">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{label}</h3>
                <div className={`bg-white p-2 rounded-full shadow-md`}>
                  <Icon className={`text-${color}-600 text-xl`} />
                </div>
              </div>
            </div>
            <div className="p-6">
              <p className="text-3xl font-bold text-gray-800">{count}</p>
              {subtitle && <p className="text-gray-500 mt-2">{subtitle}</p>}
              <p className="text-gray-500 mt-2">Manage {label.toLowerCase()}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Activity Section */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
          <h2 className="text-xl font-bold">Recent Activity</h2>
          <p className="text-blue-100 mt-1">Latest updates and changes</p>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {loading ? (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              <>
                {kpis.users.length > 0 && (
                  <div className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="bg-blue-100 p-3 rounded-full">
                        <FaUsers className="text-blue-600 text-xl" />
                      </div>
                      <div>
                        <p className="text-gray-800 font-medium">New User Registration</p>
                        <p className="text-gray-500 text-sm">{kpis.users[kpis.users.length-1].fullName} registered</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400 text-sm">Recently</span>
                      <FaArrowUp className="text-green-500" />
                    </div>
                  </div>
                )}
                {kpis.reports.length > 0 && (
                  <div className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="bg-yellow-100 p-3 rounded-full">
                        <FaClipboardList className="text-yellow-600 text-xl" />
                      </div>
                      <div>
                        <p className="text-gray-800 font-medium">New Report Submitted</p>
                        <p className="text-gray-500 text-sm">{kpis.reports[kpis.reports.length-1].title || 'Report submitted'}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400 text-sm">Recently</span>
                      <FaArrowUp className="text-green-500" />
                    </div>
                  </div>
                )}
                {kpis.dollarRate && (
                  <div className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="bg-green-100 p-3 rounded-full">
                        <FaDollarSign className="text-green-600 text-xl" />
                      </div>
                      <div>
                        <p className="text-gray-800 font-medium">Dollar Rate Updated</p>
                        <p className="text-gray-500 text-sm">New rate: {kpis.dollarRate.toLocaleString()} L.L</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400 text-sm">Recently</span>
                      <FaEquals className="text-blue-500" />
                    </div>
                  </div>
                )}
                {kpis.kwPrice && (
                  <div className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="bg-red-100 p-3 rounded-full">
                        <FaBolt className="text-red-600 text-xl" />
                      </div>
                      <div>
                        <p className="text-gray-800 font-medium">KW Price Updated</p>
                        <p className="text-gray-500 text-sm">New price: {kpis.kwPrice} $</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400 text-sm">Recently</span>
                      <FaEquals className="text-blue-500" />
                    </div>
                  </div>
                )}
                {kpis.pendingPayments.count > 0 && (
                  <div className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="bg-indigo-100 p-3 rounded-full">
                        <FaCreditCard className="text-indigo-600 text-xl" />
                      </div>
                      <div>
                        <p className="text-gray-800 font-medium">Pending Payments</p>
                        <p className="text-gray-500 text-sm">
                          {kpis.pendingPayments.count} payments totaling ${kpis.pendingPayments.totalAmount.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400 text-sm">Action Required</span>
                      <FaArrowUp className="text-yellow-500" />
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
