import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: false, // Set to false to support independent sessions per tab
});

// Add token to headers for independent tab sessions
API.interceptors.request.use((req) => {
  try {
    const savedUser = sessionStorage.getItem('foodsharing_user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      if (user && user.token) {
        req.headers.Authorization = `Bearer ${user.token}`;
      }
    }
  } catch (error) {
    console.error('Error attaching token to request', error);
  }
  return req;
});

// Auth API
export const login = (formData) => API.post('/auth/login', formData);
export const register = (formData) => API.post('/auth/register', formData);
export const logout = () => API.get('/auth/logout');
export const getProfile = () => API.get('/auth/profile');

// Food API
export const fetchFoods = (params) => API.get('/foods', { params });
export const fetchFoodById = (id) => API.get(`/foods/${id}`);
export const createFood = (foodData) => API.post('/foods', foodData);
export const updateFood = (id, foodData) => API.put(`/foods/${id}`, foodData);
export const deleteFood = (id) => API.delete(`/foods/${id}`);

// Order API
export const createOrder = (orderData) => API.post('/orders', orderData);
export const getMyOrders = () => API.get('/orders/myorders');
export const getCookOrders = () => API.get('/orders/cook');
export const updateOrderStatus = (id, data) => {
  const payload = typeof data === 'string' ? { status: data } : data;
  return API.put(`/orders/${id}/status`, payload);
};
export const rateOrder = (id, ratingData) => API.post(`/orders/${id}/rate`, ratingData);
export const fetchAllOrders = () => API.get('/orders');

// Admin API
export const fetchUsers = () => API.get('/users');
export const updateUser = (id, userData) => API.put(`/users/${id}`, userData);
export const deleteUser = (id) => API.delete(`/users/${id}`);

export default API;
