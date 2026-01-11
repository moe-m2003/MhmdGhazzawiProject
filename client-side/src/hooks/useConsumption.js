import { useState, useCallback } from 'react';
import ConsumptionService from '../services/ConsumptionService';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '../config';

export const useConsumption = (userId) => {
  const [consumptionData, setConsumptionData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    date: '',
    consumption: '',
    notes: ''
  });

  // Fetch consumption history
  const fetchConsumptionHistory = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await ConsumptionService.getUserConsumption(userId);
      setConsumptionData(data);
    } catch (err) {
      setError(ERROR_MESSAGES.SERVER_ERROR);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // Handle form input changes
  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }, []);

  // Validate form data
  const validateForm = useCallback(() => {
    if (!formData.date) {
      setError(ERROR_MESSAGES.REQUIRED_FIELD);
      return false;
    }
    if (!formData.consumption || isNaN(formData.consumption)) {
      setError(ERROR_MESSAGES.INVALID_CONSUMPTION);
      return false;
    }
    return true;
  }, [formData]);

  // Submit form data
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);
      setError(null);
      await ConsumptionService.addConsumption(userId, formData);
      setFormData({ date: '', consumption: '', notes: '' });
      await fetchConsumptionHistory();
      return SUCCESS_MESSAGES.CONSUMPTION_ADDED;
    } catch (err) {
      setError(ERROR_MESSAGES.SERVER_ERROR);
      return null;
    } finally {
      setLoading(false);
    }
  }, [formData, userId, validateForm, fetchConsumptionHistory]);

  // Update consumption record
  const updateConsumption = useCallback(async (consumptionId, updatedData) => {
    try {
      setLoading(true);
      setError(null);
      await ConsumptionService.updateConsumption(consumptionId, updatedData);
      await fetchConsumptionHistory();
      return SUCCESS_MESSAGES.CONSUMPTION_UPDATED;
    } catch (err) {
      setError(ERROR_MESSAGES.SERVER_ERROR);
      return null;
    } finally {
      setLoading(false);
    }
  }, [fetchConsumptionHistory]);

  // Delete consumption record
  const deleteConsumption = useCallback(async (consumptionId) => {
    try {
      setLoading(true);
      setError(null);
      await ConsumptionService.deleteConsumption(consumptionId);
      await fetchConsumptionHistory();
      return SUCCESS_MESSAGES.CONSUMPTION_DELETED;
    } catch (err) {
      setError(ERROR_MESSAGES.SERVER_ERROR);
      return null;
    } finally {
      setLoading(false);
    }
  }, [fetchConsumptionHistory]);

  // Get consumption statistics
  const getStatistics = useCallback(async (startDate, endDate) => {
    try {
      setLoading(true);
      setError(null);
      const stats = await ConsumptionService.getStatistics(userId, startDate, endDate);
      return stats;
    } catch (err) {
      setError(ERROR_MESSAGES.SERVER_ERROR);
      return null;
    } finally {
      setLoading(false);
    }
  }, [userId]);

  return {
    consumptionData,
    loading,
    error,
    formData,
    handleInputChange,
    handleSubmit,
    updateConsumption,
    deleteConsumption,
    getStatistics,
    fetchConsumptionHistory
  };
}; 