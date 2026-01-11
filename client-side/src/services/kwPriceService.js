import api from './api';

export const fetchKwPrice = () => api.get('/kw-price');
export const fetchKwPriceHistory = () => api.get('/kw-price/history');
export const setKwPrice = (value) => api.post('/kw-price', { value });
