import React, { useEffect, useState } from 'react';
import { fetchDollarRate, setDollarRate, fetchDollarRateHistory } from '../../services/dollarRateService';
import { FaDollarSign, FaHistory, FaExchangeAlt, FaSpinner, FaUser } from 'react-icons/fa';
import { usePopup, POPUP_TYPES } from '../../context/PopupContext';

function DollarRatePage() {
  const [rate, setRate] = useState(null);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [rateHistory, setRateHistory] = useState([]);
  const { showPopup } = usePopup();

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [rateRes, historyRes] = await Promise.all([
          fetchDollarRate(),
          fetchDollarRateHistory()
        ]);
        
        setRate(rateRes.data.data ? rateRes.data.data.value : null);
        setRateHistory(historyRes.data.data || []);
      } catch (err) {
        setError('Failed to load data');
        showPopup({ 
          type: POPUP_TYPES.ERROR, 
          title: 'Error', 
          message: 'Failed to load dollar rate data' 
        });
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      const response = await setDollarRate(Number(input));
      setRate(Number(input));
      // Add the new rate to history
      setRateHistory(prev => [response.data.data, ...prev]);
      setInput('');
      showPopup({ 
        type: POPUP_TYPES.SUCCESS, 
        title: 'Rate Updated', 
        message: 'The dollar rate has been updated successfully.' 
      });
    } catch (err) {
      setError('Failed to update rate');
      showPopup({ 
        type: POPUP_TYPES.ERROR, 
        title: 'Update Failed', 
        message: 'Could not update the dollar rate. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header Section */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
          <h1 className="text-2xl font-bold">Dollar Rate Management</h1>
          <p className="text-blue-100 mt-1">Set and monitor the current dollar rate</p>
        </div>
      </div>

      {/* Current Rate Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-full bg-blue-100">
              <FaDollarSign className="text-2xl text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Current Rate</h2>
              {loading ? (
                <div className="flex items-center space-x-2">
                  <FaSpinner className="animate-spin text-blue-600" />
                  <span className="text-gray-500">Loading...</span>
                </div>
              ) : rate ? (
                <p className="text-2xl font-bold text-blue-600">
                  1 USD = {rate.toLocaleString()} L.L
                </p>
              ) : (
                <p className="text-gray-500">Not set</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Update Rate Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Update Rate</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="dollar-rate" className="block text-sm font-medium text-gray-700 mb-1">
                New Rate (L.L)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaExchangeAlt className="text-gray-400" />
                </div>
                <input
                  id="dollar-rate"
                  type="number"
                  min="1"
                  required
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="e.g. 99000"
                />
              </div>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading || !input}
                className={`w-full sm:w-auto px-6 py-2 rounded-lg font-semibold text-white transition-colors ${
                  loading || !input
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {loading ? (
                  <div className="flex items-center space-x-2">
                    <FaSpinner className="animate-spin" />
                    <span>Updating...</span>
                  </div>
                ) : (
                  'Set Rate'
                )}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Rate History Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Rate History</h2>
          <FaHistory className="text-gray-400" />
        </div>
        <div className="space-y-4">
          {rateHistory.length > 0 ? (
            rateHistory.map((record, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-full bg-blue-100">
                    <FaDollarSign className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">
                      {new Date(record.updatedAt).toLocaleDateString()}
                    </p>
                    <p className="font-semibold text-gray-800">
                      1 USD = {record.value.toLocaleString()} L.L
                    </p>
                    {record.updatedBy?.fullName && (
                      <div className="flex items-center text-xs text-gray-500 mt-1">
                        <FaUser className="mr-1" />
                        Updated by: {record.updatedBy.fullName}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-4 text-gray-500">
              No rate history available
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DollarRatePage;
