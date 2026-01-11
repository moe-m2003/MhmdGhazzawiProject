import api from './api';

export const fetchAllPayments = () => api.get('/payments');

export const fetchUserPayments = (userId) => api.get(`/payments/user/${userId}`);

export const updatePaymentStatus = (paymentId, data) => api.put(`/payments/${paymentId}`, data);

export const deletePayment = (paymentId) => api.delete(`/payments/${paymentId}`);

export const makePayment = (paymentId) => api.put(`/payments/${paymentId}`, {
  status: 'paid',
  paymentMethod: 'card',
  notes: 'Demo payment made by user'
}); 