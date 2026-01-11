import axios from 'axios';
import { API_BASE_URL } from '../config';

class ConsumptionService {
  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  // Set authentication token
  setAuthToken(token) {
    if (token) {
      this.api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete this.api.defaults.headers.common['Authorization'];
    }
  }

  // Get user's consumption history
  async getUserConsumption(userId) {
    try {
      const response = await this.api.get(`/consumption/${userId}`);
      return response.data.map(record => ({
        ...record,
        readingDate: new Date(record.readingDate).toISOString().slice(0, 7)
      }));
    } catch (error) {
      this.handleError(error);
    }
  }

  // Add new consumption record
  async addConsumption(userId, consumptionData) {
    try {
      // Ensure the readingDate is in the correct format
      const formattedData = {
        ...consumptionData,
        readingDate: new Date(consumptionData.readingDate).toISOString().slice(0, 7)
      };
      const response = await this.api.post(`/consumption/${userId}`, formattedData);
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  // Update consumption record
  async updateConsumption(consumptionId, updatedData) {
    try {
      // Ensure the readingDate is in the correct format
      const formattedData = {
        ...updatedData,
        readingDate: new Date(updatedData.readingDate).toISOString().slice(0, 7)
      };
      const response = await this.api.put(`/consumption/${consumptionId}`, formattedData);
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  // Delete consumption record
  async deleteConsumption(consumptionId) {
    try {
      const response = await this.api.delete(`/consumption/${consumptionId}`);
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  // Get consumption statistics
  async getStatistics(userId, startDate, endDate) {
    try {
      const response = await this.api.get(`/consumption/${userId}/statistics`, {
        params: { 
          startDate: new Date(startDate).toISOString().slice(0, 7),
          endDate: new Date(endDate).toISOString().slice(0, 7)
        }
      });
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  // Error handling
  handleError(error) {
    if (error.response) {
      // Server responded with error
      throw new Error(error.response.data.message || 'Server error occurred');
    } else if (error.request) {
      // Request made but no response
      throw new Error('Network error occurred');
    } else {
      // Other errors
      throw new Error('An unexpected error occurred');
    }
  }
}

export default new ConsumptionService();
