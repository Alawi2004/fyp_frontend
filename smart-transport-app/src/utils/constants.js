// API Base URL - CHANGE THIS TO YOUR AZURE BACKEND URL
export const API_BASE_URL = 'https://your-backend.azurewebsites.net/api';

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  
  // Passenger
  GET_VEHICLES: '/passenger/vehicles',
  GET_TRIP_DETAILS: '/passenger/trip',
  GET_ETA: '/passenger/eta',
  GET_TICKETS: '/passenger/tickets',
  GET_NOTIFICATIONS: '/passenger/notifications',
  
  // Driver
  START_TRIP: '/driver/trip/start',
  END_TRIP: '/driver/trip/end',
  UPDATE_LOCATION: '/driver/location',
  GET_CURRENT_TRIP: '/driver/trip/current',
};

// Colors
export const COLORS = {
  primary: '#2563eb',
  secondary: '#64748b',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  white: '#ffffff',
  black: '#000000',
  gray: '#6b7280',
  lightGray: '#f3f4f6',
  background: '#f9fafb',
};