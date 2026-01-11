import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/api';
import { fetchKwPrice } from '../../services/kwPriceService';
import { fetchDollarRate } from '../../services/dollarRateService';
import { FaArrowUp, FaArrowDown, FaEquals, FaBolt, FaDollarSign, FaChartLine, FaExchangeAlt, FaExclamationTriangle } from 'react-icons/fa';
import LoadingBar from '../LoadingBar';

const MyConsumptions = () => {
  const [consumptionData, setConsumptionData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [kwPrice, setKwPrice] = useState(0.12); // Default value
  const [dollarRate, setDollarRate] = useState(null);
  const { currentUser } = useAuth();

  // Get last 6 months for the header
  const getMonthHeaders = () => {
    const months = [];
    const currentDate = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
      months.push({
        date: date.toISOString().slice(0, 7), // YYYY-MM format
        label: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
      });
    }
    
    return months;
  };

  const monthHeaders = getMonthHeaders();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        
        // Fetch user data with consumption history
        const response = await authService.getCurrentUser();
        const userData = response.data;
        
        // Fetch current KW price
        const kwPriceResponse = await fetchKwPrice();
        
        // Set consumption data
        if (userData.consumptionHistory) {
          setConsumptionData(userData.consumptionHistory);
        }
        
        // Set KW price from the database
        if (kwPriceResponse.data?.data?.value) {
          setKwPrice(kwPriceResponse.data.data.value);
        }
        
        // Try to fetch dollar rate separately to handle potential errors
        try {
          const dollarRateResponse = await fetchDollarRate();
          if (dollarRateResponse.data?.data?.value) {
            setDollarRate(dollarRateResponse.data.data.value);
          }
        } catch (dollarError) {
          console.error('Error fetching dollar rate:', dollarError);
          // Continue without dollar rate
        }
      } catch (error) {
        console.error('Error fetching consumption data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    if (currentUser?._id) {
      fetchData();
    }
  }, [currentUser]);

  const getMonthlyConsumption = () => {
    const months = [];
    const currentDate = new Date();
    
    // Get last 6 months
    for (let i = 5; i >= 0; i--) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
      const month = date.toISOString().slice(0, 7); // YYYY-MM format
      
      // Find consumption for this month
      const record = consumptionData.find(c => {
        // Convert the readingDate to a Date object and set to first day of month
        const recordDate = new Date(c.readingDate);
        recordDate.setDate(1); // Set to first day of month
        recordDate.setHours(0, 0, 0, 0); // Set time to midnight
        
        // Create comparison date (first day of month at midnight)
        const compareDate = new Date(date);
        compareDate.setHours(0, 0, 0, 0);
        
        // Compare the dates
        return recordDate.getTime() === compareDate.getTime();
      });
      
      months.push({
        month,
        consumption: record ? record.consumption : 0,
        kwPrice: record ? record.kwPrice : null,
        date: month
      });
    }
    
    return months;
  };

  const getConsumptionTrend = (current, previous) => {
    if (!previous || previous === 0) return null;
    const diff = ((current - previous) / previous) * 100;
    if (Math.abs(diff) < 5) return { type: 'stable', value: diff };
    return { 
      type: diff > 0 ? 'increase' : 'decrease',
      value: Math.abs(diff).toFixed(1)
    };
  };

  const getConsumptionLevel = (consumption) => {
    if (consumption === 0) return 'none';
    if (consumption < 100) return 'low';
    if (consumption < 500) return 'medium';
    return 'high';
  };

  const getTotalConsumption = () => {
    let totalConsumption = 0;
    let totalCost = 0;
    
    const monthlyConsumption = getMonthlyConsumption();
    monthlyConsumption.forEach(month => {
      if (month.consumption > 0) {
        totalConsumption += month.consumption;
        // Use the historical kwPrice if available, otherwise use current kwPrice
        const price = month.kwPrice || kwPrice;
        totalCost += month.consumption * price;
      }
    });
    
    return { consumption: totalConsumption, cost: totalCost };
  };

  if (isLoading) {
    return <LoadingBar />;
  }

  const monthlyConsumption = getMonthlyConsumption();
  const totalConsumption = getTotalConsumption();

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
          <h2 className="text-2xl font-bold">My Electricity Consumption</h2>
          <p className="text-blue-100 mt-1">Track and analyze your monthly consumption</p>
        </div>
      </div>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Consumption KPI */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-4 text-white">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Total Consumption</h3>
              <FaBolt className="text-xl" />
            </div>
          </div>
          <div className="p-6">
            <p className="text-3xl font-bold text-blue-600">{totalConsumption.consumption.toLocaleString()} KW</p>
            <p className="text-gray-500 mt-2">Last 6 months</p>
          </div>
        </div>
        
        {/* Total Cost KPI */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="bg-gradient-to-r from-green-600 to-green-800 p-4 text-white">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Total Cost</h3>
              <FaDollarSign className="text-xl" />
            </div>
          </div>
          <div className="p-6">
            <p className="text-3xl font-bold text-green-600">${totalConsumption.cost.toFixed(2)}</p>
            <p className="text-gray-500 mt-2">Last 6 months</p>
          </div>
        </div>
        
        {/* Current Rate KPI */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-4 text-white">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Current Rate</h3>
              <FaChartLine className="text-xl" />
            </div>
          </div>
          <div className="p-6">
            <p className="text-3xl font-bold text-purple-600">${kwPrice}</p>
            <p className="text-gray-500 mt-2">Per KW</p>
          </div>
        </div>
        
        {/* Dollar Rate KPI */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="bg-gradient-to-r from-yellow-600 to-yellow-800 p-4 text-white">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Dollar Rate</h3>
              <FaExchangeAlt className="text-xl" />
            </div>
          </div>
          <div className="p-6">
            <p className="text-3xl font-bold text-yellow-600">
              {dollarRate ? `${dollarRate.toLocaleString()} L.L` : 'Not set'}
            </p>
            <p className="text-gray-500 mt-2">Current exchange rate</p>
          </div>
        </div>
      </div>

      {/* Consumption Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-gray-700 to-gray-800 p-4 text-white">
          <h3 className="text-lg font-semibold">Monthly Consumption Details</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Month</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Consumption (KW)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rate ($/KW)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cost ($)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trend</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {monthlyConsumption.length > 0 ? (
                monthlyConsumption.map((month, index) => {
                  const previousMonth = index > 0 ? monthlyConsumption[index - 1].consumption : 0;
                  const trend = getConsumptionTrend(month.consumption, previousMonth);
                  const consumptionLevel = getConsumptionLevel(month.consumption);
                  const price = month.kwPrice || kwPrice;
                  const cost = month.consumption * price;
                  
                  return (
                    <tr key={month.month} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {new Date(month.month + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {month.consumption > 0 ? (
                          <div className={`flex items-center space-x-1 p-1 rounded ${
                            consumptionLevel === 'low' ? 'bg-green-50' : 
                            consumptionLevel === 'medium' ? 'bg-yellow-50' : 
                            consumptionLevel === 'high' ? 'bg-red-50' : ''
                          }`}>
                            <span className={`font-medium ${
                              consumptionLevel === 'low' ? 'text-green-600' : 
                              consumptionLevel === 'medium' ? 'text-yellow-600' : 
                              consumptionLevel === 'high' ? 'text-red-600' : 'text-gray-600'
                            }`}>{month.consumption.toLocaleString()} KW</span>
                          </div>
                        ) : '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        ${price.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {month.consumption > 0 ? `$${cost.toFixed(2)}` : '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {trend && (
                          <span className={`flex items-center ${
                            trend.type === 'increase' ? 'text-red-500' : 
                            trend.type === 'decrease' ? 'text-green-500' : 
                            'text-gray-500'
                          }`}>
                            {trend.type === 'increase' ? <FaArrowUp /> : 
                             trend.type === 'decrease' ? <FaArrowDown /> : 
                             <FaEquals />}
                            {trend.value && <span className="ml-1">{trend.value}%</span>}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center py-4">
                      <FaExclamationTriangle className="text-yellow-500 text-3xl mb-2" />
                      <p>No consumption data available</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyConsumptions;
