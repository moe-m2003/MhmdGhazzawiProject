import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/api';
import LoadingBar from '../LoadingBar';
import { FaBolt, FaChartLine, FaCalendarAlt, FaExclamationTriangle, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js/auto';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Overview = () => {
  const { currentUser } = useAuth();
  const [consumptionData, setConsumptionData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchConsumptionData = async () => {
      try {
        setLoading(true);
        const response = await authService.getCurrentUser();
        setConsumptionData(response.data);
      } catch (err) {
        setError('Failed to fetch consumption data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    if (currentUser?._id) {
      fetchConsumptionData();
    }
  }, [currentUser]);

  const calculateTotalConsumption = () => {
    if (!consumptionData?.consumptionHistory?.length) return 0;
    return consumptionData.consumptionHistory.reduce((total, record) => total + record.consumption, 0);
  };

  const getLatestReading = () => {
    if (!consumptionData?.consumptionHistory?.length) return { reading: 0, date: null };
    const latest = consumptionData.consumptionHistory[0];
    return {
      reading: latest.consumption,
      date: latest.readingDate
    };
  };

  const calculateAverageDailyUsage = () => {
    if (!consumptionData?.consumptionHistory?.length) return 0;
    const total = calculateTotalConsumption();
    const days = consumptionData.consumptionHistory.length;
    return (total / days).toFixed(2);
  };

  const getPeakUsageTime = () => {
    if (!consumptionData?.consumptionHistory?.length) return 'N/A';
    const peak = consumptionData.consumptionHistory.reduce((max, record) => 
      record.consumption > max.consumption ? record : max
    );
    return new Date(peak.readingDate).toLocaleDateString();
  };

  const prepareChartData = () => {
    if (!consumptionData?.consumptionHistory?.length) {
      return {
        labels: [],
        consumption: [],
        costs: []
      };
    }

    // Sort by date ascending for the chart
    const sortedData = [...consumptionData.consumptionHistory].sort((a, b) => 
      new Date(a.readingDate) - new Date(b.readingDate)
    );

    return {
      labels: sortedData.map(record => 
        new Date(record.readingDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
      ),
      consumption: sortedData.map(record => record.consumption),
      costs: sortedData.map(record => record.consumption * record.kwPrice)
    };
  };

  const getConsumptionLevels = () => {
    if (!consumptionData?.consumptionHistory?.length) return { low: 0, medium: 0, high: 0 };
    
    return consumptionData.consumptionHistory.reduce((acc, record) => {
      if (record.consumption < 100) acc.low++;
      else if (record.consumption < 500) acc.medium++;
      else acc.high++;
      return acc;
    }, { low: 0, medium: 0, high: 0 });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center">
          <FaExclamationTriangle className="text-red-500 mr-3 text-xl" />
          <p className="text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  const latestReading = getLatestReading();
  const chartData = prepareChartData();
  const consumptionLevels = getConsumptionLevels();

  const lineChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Consumption Trend',
        font: {
          size: 16,
          weight: 'bold'
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Consumption (KW)'
        }
      }
    }
  };

  const barChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Monthly Costs',
        font: {
          size: 16,
          weight: 'bold'
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Cost ($)'
        }
      }
    }
  };

  const doughnutChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Consumption Levels Distribution',
        font: {
          size: 16,
          weight: 'bold'
        }
      }
    }
  };

  const lineChartData = {
    labels: chartData.labels,
    datasets: [
      {
        label: 'Consumption (KW)',
        data: chartData.consumption,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.3,
        fill: true
      }
    ]
  };

  const barChartData = {
    labels: chartData.labels,
    datasets: [
      {
        label: 'Cost ($)',
        data: chartData.costs,
        backgroundColor: 'rgba(16, 185, 129, 0.7)',
        borderRadius: 5
      }
    ]
  };

  const doughnutChartData = {
    labels: ['Low (< 100 KW)', 'Medium (100-500 KW)', 'High (> 500 KW)'],
    datasets: [
      {
        data: [consumptionLevels.low, consumptionLevels.medium, consumptionLevels.high],
        backgroundColor: [
          'rgba(16, 185, 129, 0.7)',
          'rgba(245, 158, 11, 0.7)',
          'rgba(239, 68, 68, 0.7)',
        ],
        borderColor: [
          'rgb(16, 185, 129)',
          'rgb(245, 158, 11)',
          'rgb(239, 68, 68)',
        ],
        borderWidth: 1,
      }
    ]
  };

  return (
    <div className="space-y-6 p-6">
      {/* User Information Card */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
          <h2 className="text-2xl font-bold">Your Information</h2>
          <p className="text-blue-100 mt-1">Manage your personal details</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="bg-blue-100 p-2 rounded-full">
                <FaUser className="text-blue-600" />
              </div>
              <div>
                <label className="text-sm text-gray-500">Full Name</label>
                <p className="text-lg font-medium">{currentUser?.fullName}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="bg-blue-100 p-2 rounded-full">
                <FaEnvelope className="text-blue-600" />
              </div>
              <div>
                <label className="text-sm text-gray-500">Email</label>
                <p className="text-lg font-medium">{currentUser?.email}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="bg-blue-100 p-2 rounded-full">
                <FaPhone className="text-blue-600" />
              </div>
              <div>
                <label className="text-sm text-gray-500">Phone</label>
                <p className="text-lg font-medium">{currentUser?.phone || 'Not provided'}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="bg-blue-100 p-2 rounded-full">
                <FaMapMarkerAlt className="text-blue-600" />
              </div>
              <div>
                <label className="text-sm text-gray-500">Address</label>
                <p className="text-lg font-medium">{currentUser?.address || 'Not provided'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Consumption Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-4 text-white">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Latest Reading</h3>
              <FaBolt className="text-xl" />
            </div>
          </div>
          <div className="p-6">
            <p className="text-3xl font-bold text-blue-600">{latestReading.reading} KW</p>
            <p className="text-gray-500 mt-2 flex items-center">
              <FaCalendarAlt className="mr-2" />
              Last updated: {latestReading.date ? new Date(latestReading.date).toLocaleDateString() : 'Never'}
            </p>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="bg-gradient-to-r from-green-600 to-green-800 p-4 text-white">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Average Daily Usage</h3>
              <FaChartLine className="text-xl" />
            </div>
          </div>
          <div className="p-6">
            <p className="text-3xl font-bold text-green-600">{calculateAverageDailyUsage()} KW</p>
            <p className="text-gray-500 mt-2">
              Based on {consumptionData?.consumptionHistory?.length || 0} readings
            </p>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="bg-gradient-to-r from-yellow-600 to-yellow-800 p-4 text-white">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Peak Usage</h3>
              <FaExclamationTriangle className="text-xl" />
            </div>
          </div>
          <div className="p-6">
            <p className="text-3xl font-bold text-yellow-600">{getPeakUsageTime()}</p>
            <p className="text-gray-500 mt-2">Highest consumption date</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <Line options={lineChartOptions} data={lineChartData} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <Bar options={barChartOptions} data={barChartData} />
          </div>
        </div>
      </div>

      {/* Consumption Insights */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <Doughnut options={doughnutChartOptions} data={doughnutChartData} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-4 text-white">
            <h3 className="text-lg font-semibold">Consumption Insights</h3>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-500">Total Consumption</p>
                <p className="text-2xl font-bold text-purple-600">{calculateTotalConsumption()} KW</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-3">Consumption Levels</p>
                <div className="space-y-3">
                  <div className="flex justify-between items-center bg-green-50 p-3 rounded-lg">
                    <span className="text-green-700 font-medium">Low Consumption</span>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">{consumptionLevels.low} readings</span>
                  </div>
                  <div className="flex justify-between items-center bg-yellow-50 p-3 rounded-lg">
                    <span className="text-yellow-700 font-medium">Medium Consumption</span>
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full font-medium">{consumptionLevels.medium} readings</span>
                  </div>
                  <div className="flex justify-between items-center bg-red-50 p-3 rounded-lg">
                    <span className="text-red-700 font-medium">High Consumption</span>
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full font-medium">{consumptionLevels.high} readings</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
