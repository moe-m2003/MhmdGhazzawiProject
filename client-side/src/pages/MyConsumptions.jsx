import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';
import { useToast } from '../context/ToastContext';
import { usePopup, POPUP_TYPES } from '../context/PopupContext';
import { FaSpinner, FaArrowUp, FaArrowDown, FaEquals } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import { fetchUserConsumptions } from '../services/consumptionService';
import { fetchUserPayments } from '../services/paymentService';

function MyConsumptions() {
  const { currentUser, isAuthenticated, isLoading: authLoading } = useAuth();
  const [consumptions, setConsumptions] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { showError } = useToast();
  const { showPopup } = usePopup();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = translations[language];

  const getConsumptionTrend = (current, previous) => {
    // Only calculate trend if both current and previous consumptions exist
    if (!current || !previous) return null;
    const diff = current - previous;
    if (diff > 0) return 'up';
    if (diff < 0) return 'down';
    return 'equal';
  };

  // Separate effect for authentication check
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, authLoading, navigate]);

  // Separate effect for data fetching
  useEffect(() => {
    const fetchData = async () => {
      // Only fetch if authenticated and not loading
      if (!isAuthenticated || authLoading) return;

      try {
        setLoading(true);
        setError(null);
        
        // Get current user data which includes consumption history
        const response = await authService.getCurrentUser();
        
        if (response?.data?.data?.consumptionHistory) {
          // Sort consumptions by date in descending order (newest first)
          const sortedConsumptions = response.data.data.consumptionHistory.sort((a, b) => 
            new Date(b.readingDate) - new Date(a.readingDate)
          );
          setConsumptions(sortedConsumptions);
        } else {
          setConsumptions([]);
        }
      } catch (err) {
        console.error('Error fetching consumption data:', err);
        setError(err?.response?.data?.error || t.errors.fetchFailed);
        showError(err?.response?.data?.error || t.errors.fetchFailed);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAuthenticated, authLoading, showError, t]);

  useEffect(() => {
    const fetchData = async () => {
      if (!authLoading && currentUser) {
        try {
          const [consumptionsRes, paymentsRes] = await Promise.all([
            fetchUserConsumptions(currentUser._id),
            fetchUserPayments(currentUser._id)
          ]);
          setPayments(paymentsRes.data);
        } catch (err) {
          setError(err.message || 'Failed to fetch data');
        }
      }
    };

    fetchData();
  }, [currentUser, authLoading]);

  // Show loading spinner while auth is loading or data is being fetched
  if (authLoading || (isAuthenticated && loading)) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <FaSpinner className="animate-spin text-4xl text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-red-500">{error}</div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-gray-500">Please log in to view your consumptions</div>
      </div>
    );
  }

  const getPaymentStatus = (consumptionId) => {
    const payment = payments.find(p => p.consumption._id === consumptionId);
    if (!payment) return null;

    const statusColors = {
      pending: 'bg-yellow-100 text-yellow-800',
      paid: 'bg-green-100 text-green-800',
      overdue: 'bg-red-100 text-red-800'
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[payment.status]}`}>
        {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
      </span>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">{t.myConsumptions.title}</h1>
      
      {consumptions.length === 0 ? (
        <div className="text-center text-gray-500">
          {t.myConsumptions.noData}
        </div>
      ) : (
        <div className="grid gap-4">
          {consumptions.map((consumption, index) => {
            // Get the previous month's consumption (next index since we're sorted newest first)
            const previousConsumption = index < consumptions.length - 1 ? consumptions[index + 1] : null;
            // Only show trend if both current and previous months have consumption data
            const trend = consumption.consumption && previousConsumption?.consumption ? 
              getConsumptionTrend(consumption.consumption, previousConsumption.consumption) : 
              null;
            
            return (
              <div
                key={consumption._id}
                className="bg-white rounded-lg shadow p-4"
              >
                <div className="flex justify-between items-center">
                  <div className="flex-1">
                    <p className="font-semibold">
                      {new Date(consumption.readingDate).toLocaleDateString()}
                    </p>
                    <p className="text-gray-600">
                      {t.myConsumptions.consumption}: {consumption.consumption} kW
                    </p>
                    <p className="text-gray-600">
                      {t.myConsumptions.cost}: ${consumption.cost.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center justify-center w-12">
                    {trend && (
                      <div className={`p-2 rounded-full ${
                        trend === 'up' ? 'bg-red-100 text-red-600' :
                        trend === 'down' ? 'bg-green-100 text-green-600' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {trend === 'up' ? <FaArrowUp /> :
                         trend === 'down' ? <FaArrowDown /> :
                         <FaEquals />}
                      </div>
                    )}
                  </div>
                </div>
                {getPaymentStatus(consumption._id)}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyConsumptions; 