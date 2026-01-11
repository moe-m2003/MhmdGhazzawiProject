import api from './api';

export const fetchAllMessages = async () => {
  const response = await api.get('/contact');
  return response.data;
};

export const markMessageAsRead = async (id) => {
  const response = await api.put(`/contact/${id}`, { status: 'read' });
  return response.data;
};
  
export const deleteMessage = async (id) => {
  const response = await api.delete(`/contact/${id}`);
  return response.data;
};
