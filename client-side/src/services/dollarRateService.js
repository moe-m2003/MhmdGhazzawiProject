import api from './api';

export const fetchDollarRate = () => api.get('/dollar-rate');
export const fetchDollarRateHistory = () => api.get('/dollar-rate/history');
export const setDollarRate = (value) => api.post('/dollar-rate', { value });
