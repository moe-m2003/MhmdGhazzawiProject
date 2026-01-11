import React, { useEffect, useState } from 'react';
import { fetchKwPrice, setKwPrice, fetchKwPriceHistory } from '../../services/kwPriceService';
import { FaBolt, FaHistory, FaExchangeAlt, FaSpinner, FaUser } from 'react-icons/fa';
import { usePopup, POPUP_TYPES } from '../../context/PopupContext';

function KWPricePage() {
  const [price, setPrice] = useState(null);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [priceHistory, setPriceHistory] = useState([]);
  const { showPopup } = usePopup();

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [priceRes, historyRes] = await Promise.all([
          fetchKwPrice(),
          fetchKwPriceHistory()
        ]);
        
        setPrice(priceRes.data.data ? priceRes.data.data.value : null);
        setPriceHistory(historyRes.data.data || []);
      } catch (err) {
        setError('Failed to load data');
        showPopup({ 
          type: POPUP_TYPES.ERROR, 
          title: 'Error', 
          message: 'Failed to load KW price data' 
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
      const response = await setKwPrice(Number(input));
      setPrice(Number(input));
      // Add the new price to history
      setPriceHistory(prev => [response.data.data, ...prev]);
      setInput('');
      showPopup({ 
        type: POPUP_TYPES.SUCCESS, 
        title: 'Price Updated', 
        message: 'The KW price has been updated successfully.' 
      });
    } catch (err) {
      setError('Failed to update KW price');
      showPopup({ 
        type: POPUP_TYPES.ERROR, 
        title: 'Update Failed', 
        message: 'Could not update the KW price. Please try again.' 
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
          <h1 className="text-2xl font-bold">KW Price Management</h1>
          <p className="text-blue-100 mt-1">Set and monitor the current KW price</p>
        </div>
      </div>

      {/* Current Price Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-full bg-blue-100">
              <FaBolt className="text-2xl text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Current Price</h2>
              {loading ? (
                <div className="flex items-center space-x-2">
                  <FaSpinner className="animate-spin text-blue-600" />
                  <span className="text-gray-500">Loading...</span>
                </div>
              ) : price ? (
                <p className="text-2xl font-bold text-blue-600">
                  1 KW = ${price.toFixed(2)}
                </p>
              ) : (
                <p className="text-gray-500">Not set</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Update Price Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Update Price</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="kw-price" className="block text-sm font-medium text-gray-700 mb-1">
                New Price ($)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaExchangeAlt className="text-gray-400" />
                </div>
                <input
                  id="kw-price"
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="e.g. 2.00"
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
                  'Set Price'
                )}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Price History Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Price History</h2>
          <FaHistory className="text-gray-400" />
        </div>
        <div className="space-y-4">
          {priceHistory.length > 0 ? (
            priceHistory.map((record, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-full bg-blue-100">
                    <FaBolt className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">
                      {new Date(record.updatedAt).toLocaleDateString()}
                    </p>
                    <p className="font-semibold text-gray-800">
                      1 KW = ${record.value.toFixed(2)}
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
              No price history available
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default KWPricePage;
