import React, { useState, useEffect } from 'react';
import { fetchAllPayments } from '../../services/paymentService';
import { FaMoneyBillWave, FaFilter, FaSort, FaSearch, FaUser, FaEnvelope, FaCalendarAlt, FaClock, FaCheck, FaExclamationTriangle } from 'react-icons/fa';
import { usePopup, POPUP_TYPES } from '../../context/PopupContext';

function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');
  const [sortOrder, setSortOrder] = useState('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const { showPopup } = usePopup();

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const response = await fetchAllPayments();
      const paymentsData = response?.data?.data || [];
      setPayments(Array.isArray(paymentsData) ? paymentsData : []);
    } catch (err) {
      console.error('Error fetching payments:', err);
      setError(err.message || 'Failed to fetch payments');
      showPopup({ 
        type: POPUP_TYPES.ERROR, 
        title: 'Error', 
        message: err.message || 'Failed to fetch payments' 
      });
      setPayments([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredPayments = payments.filter(payment => {
    if (filter === 'all') return true;
    return payment.status === filter;
  });

  const searchedPayments = filteredPayments.filter(payment => {
    const searchLower = searchTerm.toLowerCase();
    return (
      payment.user?.fullName?.toLowerCase().includes(searchLower) ||
      payment.user?.email?.toLowerCase().includes(searchLower) ||
      payment.amount?.toString().includes(searchLower) ||
      payment.status?.toLowerCase().includes(searchLower)
    );
  });

  const sortedPayments = [...searchedPayments].sort((a, b) => {
    if (sortBy === 'dueDate') {
      return sortOrder === 'asc' 
        ? new Date(a.dueDate) - new Date(b.dueDate)
        : new Date(b.dueDate) - new Date(a.dueDate);
    }
    if (sortBy === 'amount') {
      return sortOrder === 'asc' ? a.amount - b.amount : b.amount - a.amount;
    }
    if (sortBy === 'status') {
      return sortOrder === 'asc' 
        ? a.status.localeCompare(b.status)
        : b.status.localeCompare(a.status);
    }
    return 0;
  });

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      paid: 'bg-green-100 text-green-800',
      overdue: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: <FaClock className="text-yellow-600" />,
      paid: <FaCheck className="text-green-600" />,
      overdue: <FaExclamationTriangle className="text-red-600" />
    };
    return icons[status] || null;
  };

  const getTotalAmount = (status) => {
    return payments
      .filter(payment => status === 'all' ? true : payment.status === status)
      .reduce((sum, payment) => sum + (payment.amount || 0), 0)
      .toFixed(2);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header Section */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
          <h1 className="text-2xl font-bold">Payments Management</h1>
          <p className="text-blue-100 mt-1">Monitor and manage user payments</p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-full bg-blue-100">
              <FaMoneyBillWave className="text-2xl text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Payments</p>
              <p className="text-2xl font-bold text-blue-600">${getTotalAmount('all')}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-full bg-yellow-100">
              <FaClock className="text-2xl text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Pending Payments</p>
              <p className="text-2xl font-bold text-yellow-600">${getTotalAmount('pending')}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-full bg-green-100">
              <FaCheck className="text-2xl text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Paid Amount</p>
              <p className="text-2xl font-bold text-green-600">${getTotalAmount('paid')}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-full bg-red-100">
              <FaExclamationTriangle className="text-2xl text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Overdue Amount</p>
              <p className="text-2xl font-bold text-red-600">${getTotalAmount('overdue')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Controls Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search payments..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaFilter className="text-gray-400" />
              </div>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
              >
                <option value="all">All Payments</option>
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSort className="text-gray-400" />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
              >
                <option value="dueDate">Due Date</option>
                <option value="amount">Amount</option>
                <option value="status">Status</option>
              </select>
            </div>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              {sortOrder === 'asc' ? '↑' : '↓'}
            </button>
          </div>
        </div>
      </div>

      {/* Payments Grid */}
      <div className="grid gap-6">
        {sortedPayments.length > 0 ? (
          sortedPayments.map((payment) => (
            <div key={payment._id} className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="p-6">
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  {/* User Info */}
                  <div className="flex items-start space-x-4">
                    <div className="p-3 rounded-full bg-blue-100">
                      <FaUser className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {payment.user?.fullName || 'N/A'}
                      </h3>
                      <div className="flex flex-wrap gap-4 mt-1">
                        <div className="flex items-center text-sm text-gray-500">
                          <FaEnvelope className="mr-1" />
                          {payment.user?.email || 'N/A'}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <FaCalendarAlt className="mr-1" />
                          {payment.consumption?.readingDate 
                            ? new Date(payment.consumption.readingDate).toLocaleDateString()
                            : 'N/A'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Payment Details */}
                  <div className="flex flex-col sm:items-end gap-2">
                    <div className="text-2xl font-bold text-blue-600">
                      ${payment.amount?.toFixed(2) || '0.00'}
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(payment.status)}`}>
                        {getStatusIcon(payment.status)}
                        <span>{payment.status ? payment.status.charAt(0).toUpperCase() + payment.status.slice(1) : 'N/A'}</span>
                      </span>
                      <div className="text-sm text-gray-500">
                        Due: {payment.dueDate 
                          ? new Date(payment.dueDate).toLocaleDateString()
                          : 'N/A'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <p className="text-gray-500">No payments found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default PaymentsPage;
