import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds
});

// Store token globally
let authToken = null;

// Set auth token
export const setAuthToken = (token) => {
  authToken = token;
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error
      console.error('API Error:', error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error:', error.message);
    } else {
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

// ======================
// AUTH API CALLS
// ======================
export const authAPI = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },
};

// ======================
// PASSENGER API CALLS
// ======================
export const passengerAPI = {
  getVehicles: async () => {
    const response = await api.get('/passenger/vehicles');
    return response.data;
  },
  
  getTripDetails: async (tripId) => {
    const response = await api.get(`/passenger/trip/${tripId}`);
    return response.data;
  },
  
  getETA: async (tripId) => {
    const response = await api.get(`/passenger/eta/${tripId}`);
    return response.data;
  },
  
  getTickets: async () => {
    const response = await api.get('/passenger/tickets');
    return response.data;
  },
  
  getNotifications: async () => {
    const response = await api.get('/passenger/notifications');
    return response.data;
  },
};

// ======================
// DRIVER API CALLS
// ======================
export const driverAPI = {
  startTrip: async (tripData) => {
    const response = await api.post('/driver/trip/start', tripData);
    return response.data;
  },
  
  endTrip: async (tripId) => {
    const response = await api.post('/driver/trip/end', { tripId });
    return response.data;
  },
  
  updateLocation: async (latitude, longitude) => {
    const response = await api.post('/driver/location', {
      latitude,
      longitude,
      timestamp: new Date().toISOString(),
    });
    return response.data;
  },
  
  getCurrentTrip: async () => {
    const response = await api.get('/driver/trip/current');
    return response.data;
  },
};

export default api;