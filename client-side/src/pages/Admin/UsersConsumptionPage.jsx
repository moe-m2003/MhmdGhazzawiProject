import React, { useState, useEffect, useRef } from 'react';
import { userService } from '../../services/api';
import { fetchKwPrice } from '../../services/kwPriceService';
import ConsumptionForm from '../../components/ConsumptionForm';
import Modal from '../../components/Modal';
import { usePopup, POPUP_TYPES } from '../../context/PopupContext';
import { FaArrowUp, FaArrowDown, FaEquals, FaBolt, FaSearch, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCalendarAlt, FaSpinner } from 'react-icons/fa';

const UsersConsumptionPage = () => {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [kwPrice, setKwPrice] = useState(0.12);
  const [searchTerm, setSearchTerm] = useState('');
  const formRef = useRef();
  const { showPopup } = usePopup();

  // Get last 6 months for the header
  const getMonthHeaders = () => {
    const months = [];
    const currentDate = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
      months.push({
        date: date.toISOString().slice(0, 7),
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
        const [usersResponse, kwPriceResponse] = await Promise.all([
          userService.getAllUsers(),
          fetchKwPrice()
        ]);
        
        const filteredUsers = usersResponse.data
          .filter(user => !user.isAdmin)
          .map(user => ({
            ...user,
            consumptionHistory: user.consumptionHistory || []
          }));
        
        setUsers(filteredUsers);
        
        if (kwPriceResponse.data?.data?.value) {
          setKwPrice(kwPriceResponse.data.data.value);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        showPopup({ type: POPUP_TYPES.ERROR, message: error.message || 'Error fetching data' });
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, []);

  const onConsumptionSubmit = async (data) => {
    try {
      setEditingId(selectedUser._id);

      const response = await userService.updateUserConsumption(selectedUser._id, data);
      
      if (response.data?.user) {
        setUsers(prev => prev.map(u => 
          u._id === selectedUser._id ? response.data.user : u
        ));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating consumption:', error);
      showPopup({ type: POPUP_TYPES.ERROR, message: error.message || 'Error updating consumption' });
      return false;
    } finally {
      setEditingId(null);
    }
  };

  const handleAssignConsumption = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const handleSubmit = async () => {
    if (!formRef.current) return;
    const success = await formRef.current.submit();
    if (success) {
      setShowModal(false);
      setSelectedUser(null);
      showPopup({ type: POPUP_TYPES.SUCCESS, message: 'Consumption updated successfully' });
    }
  };

  const getMonthlyConsumption = (user) => {
    const months = [];
    const currentDate = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
      const month = date.toISOString().slice(0, 7);
      
      const record = user.consumptionHistory?.find(c => {
        const recordDate = new Date(c.readingDate);
        recordDate.setDate(1);
        recordDate.setHours(0, 0, 0, 0);
        
        const compareDate = new Date(date);
        compareDate.setHours(0, 0, 0, 0);
        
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
    
    users.forEach(user => {
      const monthlyConsumption = getMonthlyConsumption(user);
      monthlyConsumption.forEach(month => {
        if (month.consumption > 0) {
          totalConsumption += month.consumption;
          const price = month.kwPrice || kwPrice;
          totalCost += month.consumption * price;
        }
      });
    });
    
    return { consumption: totalConsumption, cost: totalCost };
  };

  const getMonthlyTotalConsumption = () => {
    const monthlyTotals = {};
    
    monthHeaders.forEach(month => {
      monthlyTotals[month.date] = {
        consumption: 0,
        cost: 0
      };
    });
    
    users.forEach(user => {
      const monthlyConsumption = getMonthlyConsumption(user);
      monthlyConsumption.forEach(month => {
        if (month.consumption > 0) {
          monthlyTotals[month.date].consumption += month.consumption;
          const price = month.kwPrice || kwPrice;
          monthlyTotals[month.date].cost += month.consumption * price;
        }
      });
    });
    
    return monthlyTotals;
  };

  const filteredUsers = users.filter(user => 
    user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.address?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  const monthlyTotals = getMonthlyTotalConsumption();
  const totalConsumption = getTotalConsumption();

  return (
    <div className="p-6 space-y-6">
      {/* Header Section */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
          <h1 className="text-2xl font-bold">Users Electricity Consumption</h1>
          <p className="text-blue-100 mt-1">Monitor and manage user electricity consumption</p>
        </div>
      </div>

      {/* Search and Stats Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search users..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-600">Total Consumption</p>
              <p className="text-2xl font-bold text-blue-700">{totalConsumption.consumption.toLocaleString()} KW</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-green-600">Total Cost</p>
              <p className="text-2xl font-bold text-green-700">${totalConsumption.cost.toFixed(2)}</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <p className="text-sm text-purple-600">Current Rate</p>
              <p className="text-2xl font-bold text-purple-700">${kwPrice}/KW</p>
            </div>
          </div>
        </div>
      </div>

      {/* Users Consumption Grid */}
      <div className="grid gap-6">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => {
            const monthlyConsumption = getMonthlyConsumption(user);
            return (
              <div key={user._id} className="bg-white rounded-xl shadow-md overflow-hidden">
                {/* User Info Header */}
                <div className="bg-gray-50 p-4 border-b">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-full bg-blue-100">
                        <FaUser className="text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">{user.fullName}</h3>
                        <div className="flex flex-wrap gap-4 mt-1">
                          <div className="flex items-center text-sm text-gray-500">
                            <FaEnvelope className="mr-1" />
                            {user.email}
                          </div>
                          {user.phone && (
                            <div className="flex items-center text-sm text-gray-500">
                              <FaPhone className="mr-1" />
                              {user.phone}
                            </div>
                          )}
                          {user.address && (
                            <div className="flex items-center text-sm text-gray-500">
                              <FaMapMarkerAlt className="mr-1" />
                              {user.address}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleAssignConsumption(user)}
                      className={`inline-flex items-center px-4 py-2 rounded-lg font-semibold text-white transition-colors ${
                        editingId === user._id
                          ? 'bg-gray-400 cursor-not-allowed'
                          : 'bg-blue-600 hover:bg-blue-700'
                      }`}
                      disabled={editingId === user._id}
                    >
                      {editingId === user._id ? (
                        <div className="flex items-center space-x-2">
                          <FaSpinner className="animate-spin" />
                          <span>Updating...</span>
                        </div>
                      ) : (
                        <>
                          <FaBolt className="mr-2" />
                          Add/Edit Consumption
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Consumption History */}
                <div className="p-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                    {monthlyConsumption.map((month, index) => {
                      const previousMonth = index > 0 ? monthlyConsumption[index - 1].consumption : 0;
                      const trend = getConsumptionTrend(month.consumption, previousMonth);
                      const consumptionLevel = getConsumptionLevel(month.consumption);
                      
                      return (
                        <div key={index} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <FaCalendarAlt className="text-gray-400" />
                              <span className="text-sm font-medium text-gray-600">
                                {monthHeaders[index].label}
                              </span>
                            </div>
                            {trend && (
                              <div className={`flex items-center space-x-1 ${
                                trend.type === 'increase' ? 'text-red-500' : 
                                trend.type === 'decrease' ? 'text-green-500' : 
                                'text-gray-500'
                              }`}>
                                {trend.type === 'increase' ? <FaArrowUp /> : 
                                 trend.type === 'decrease' ? <FaArrowDown /> : 
                                 <FaEquals />}
                                {trend.value && <span className="text-xs">{trend.value}%</span>}
                              </div>
                            )}
                          </div>
                          <div className={`p-3 rounded-lg ${
                            consumptionLevel === 'low' ? 'bg-green-50' : 
                            consumptionLevel === 'medium' ? 'bg-yellow-50' : 
                            consumptionLevel === 'high' ? 'bg-red-50' : 'bg-gray-50'
                          }`}>
                            <div className={`text-lg font-bold ${
                              consumptionLevel === 'low' ? 'text-green-600' : 
                              consumptionLevel === 'medium' ? 'text-yellow-600' : 
                              consumptionLevel === 'high' ? 'text-red-600' : 'text-gray-600'
                            }`}>
                              {month.consumption.toLocaleString()} KW
                            </div>
                            <div className="text-sm text-gray-500 mt-1">
                              ${(month.consumption * (month.kwPrice || kwPrice)).toFixed(2)}
                              {month.kwPrice !== kwPrice && (
                                <span className="text-xs text-gray-400 ml-1">
                                  (Historical Rate: ${month.kwPrice})
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <p className="text-gray-500">No users found matching your search criteria</p>
          </div>
        )}
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setSelectedUser(null);
        }}
        title={`Assign Electricity Consumption - ${selectedUser?.fullName || ''}`}
      >
        <div className="mb-4 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-700">
            Enter the electricity consumption reading for the selected month. The system will automatically calculate the cost based on the current rate of ${kwPrice} per KW.
          </p>
        </div>
        <ConsumptionForm 
          ref={formRef} 
          onSubmit={onConsumptionSubmit}
          kwPrice={kwPrice}
        />
        <div className="mt-4 flex justify-end space-x-2">
          <button
            onClick={() => {
              setShowModal(false);
              setSelectedUser(null);
            }}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Save
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default UsersConsumptionPage;
