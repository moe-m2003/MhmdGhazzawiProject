import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { fetchUserPayments, makePayment } from '../../services/paymentService';
import PaymentModal from './PaymentModal';
import { FaMoneyBillWave, FaClock, FaCheckCircle, FaExclamationTriangle, FaHistory } from 'react-icons/fa';
import LoadingBar from '../LoadingBar';

const MyPayments = () => {
  const { currentUser } = useAuth();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchPayments = async () => {
    if (!currentUser?._id) {
      console.log('No user ID available');
      setLoading(false);
      return;
    }
    
    try {
      setLoading(true);
      const response = await fetchUserPayments(currentUser._id);
      const paymentsData = response?.data?.data || [];
      setPayments(Array.isArray(paymentsData) ? paymentsData : []);
    } catch (err) {
      console.error('Error fetching payments:', err);
      setError(err.message || 'Failed to fetch payments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [currentUser]);

  const handlePaymentClick = (payment) => {
    setSelectedPayment(payment);
    setIsModalOpen(true);
  };

  const handlePaymentComplete = async () => {
    if (!selectedPayment) return;
    
    try {
      setProcessingPayment(true);
      await makePayment(selectedPayment._id);
      // Refresh payments after successful payment
      await fetchPayments();
    } catch (err) {
      console.error('Error processing payment:', err);
      setError(err.message || 'Failed to process payment');
    } finally {
      setProcessingPayment(false);
      setSelectedPayment(null);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      paid: 'bg-green-100 text-green-800',
      overdue: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const calculateTotalBalance = () => {
    return payments.reduce((total, payment) => {
      if (payment.status === 'pending' || payment.status === 'overdue') {
        return total + payment.amount;
      }
      return total;
    }, 0);
  };

  const calculatePaymentStats = () => {
    const stats = {
      totalBalance: 0,
      pendingPayments: 0,
      paidPayments: 0,
      overduePayments: 0,
      pendingAmount: 0,
      paidAmount: 0,
      overdueAmount: 0
    };

    payments.forEach(payment => {
      if (payment.status === 'pending') {
        stats.pendingPayments++;
        stats.pendingAmount += payment.amount;
      } else if (payment.status === 'paid') {
        stats.paidPayments++;
        stats.paidAmount += payment.amount;
      } else if (payment.status === 'overdue') {
        stats.overduePayments++;
        stats.overdueAmount += payment.amount;
      }
    });

    stats.totalBalance = stats.pendingAmount + stats.overdueAmount;
    return stats;
  };

  if (!currentUser) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-gray-500">Please log in to view your payments</div>
      </div>
    );
  }

  if (loading) {
    return <LoadingBar />;
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  const paymentStats = calculatePaymentStats();

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
          <h2 className="text-2xl font-bold">My Payments</h2>
          <p className="text-blue-100 mt-1">Manage and track your electricity payments</p>
        </div>
      </div>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Balance KPI */}
        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Balance</p>
              <p className={`text-2xl font-bold ${paymentStats.totalBalance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                ${paymentStats.totalBalance.toFixed(2)}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <FaMoneyBillWave className="text-blue-600 text-xl" />
            </div>
          </div>
        </div>
        
        {/* Pending Payments KPI */}
        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Pending Payments</p>
              <p className="text-2xl font-bold text-gray-800">
                {paymentStats.pendingPayments}
              </p>
              <p className="text-sm text-gray-500">
                ${paymentStats.pendingAmount.toFixed(2)}
              </p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-full">
              <FaClock className="text-yellow-600 text-xl" />
            </div>
          </div>
        </div>
        
        {/* Paid Payments KPI */}
        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Paid Payments</p>
              <p className="text-2xl font-bold text-gray-800">
                {paymentStats.paidPayments}
              </p>
              <p className="text-sm text-gray-500">
                ${paymentStats.paidAmount.toFixed(2)}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <FaCheckCircle className="text-green-600 text-xl" />
            </div>
          </div>
        </div>
        
        {/* Overdue Payments KPI */}
        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Overdue Payments</p>
              <p className="text-2xl font-bold text-gray-800">
                {paymentStats.overduePayments}
              </p>
              <p className="text-sm text-gray-500">
                ${paymentStats.overdueAmount.toFixed(2)}
              </p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <FaExclamationTriangle className="text-red-600 text-xl" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Payment History Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <FaHistory className="text-gray-400 mr-2" />
              <h3 className="text-lg font-medium text-gray-900">Payment History</h3>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {payments.length === 0 ? (
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-500 text-center" colSpan="5">
                      No payment history available
                    </td>
                  </tr>
                ) : (
                  payments.map((payment) => (
                    <tr key={payment._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {payment.consumption?.readingDate 
                            ? new Date(payment.consumption.readingDate).toLocaleDateString()
                            : 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          ${payment.amount?.toFixed(2) || '0.00'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {payment.dueDate 
                            ? new Date(payment.dueDate).toLocaleDateString()
                            : 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(payment.status)}`}>
                          {payment.status ? payment.status.charAt(0).toUpperCase() + payment.status.slice(1) : 'N/A'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {payment.status === 'pending' && (
                          <button
                            onClick={() => handlePaymentClick(payment)}
                            disabled={processingPayment}
                            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                              processingPayment
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow'
                            }`}
                          >
                            Pay Now
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {selectedPayment && (
        <PaymentModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedPayment(null);
          }}
          onPaymentComplete={handlePaymentComplete}
          amount={selectedPayment.amount}
        />
      )}
    </div>
  );
};

export default MyPayments;
