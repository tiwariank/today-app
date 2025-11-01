import axios from 'axios';

// Base API configuration
const API_CONFIG = {
  baseURL: 'YOUR_API_BASE_URL', // Replace with your API base URL
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
};

// Create axios instance with base configuration
const apiClient = axios.create(API_CONFIG);

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // You can add common headers here (e.g., authentication token)
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    // You can transform the response data here if needed
    return response.data;
  },
  (error) => {
    // Handle common error cases
    if (error.response) {
      switch (error.response.status) {
        case 401:
          // Handle unauthorized access
          // For example, redirect to login
          break;
        case 403:
          // Handle forbidden access
          break;
        case 404:
          // Handle not found
          break;
        case 500:
          // Handle server error
          break;
        default:
          // Handle other error cases
          break;
      }
    }
    return Promise.reject(error);
  }
);

// HTTP method wrappers
const HttpService = {
  // GET request
  get: async (url, params = {}) => {
    try {
      return await apiClient.get(url, { params });
    } catch (error) {
      throw error;
    }
  },

  // POST request
  post: async (url, data = {}) => {
    try {
      return await apiClient.post(url, data);
    } catch (error) {
      throw error;
    }
  },

  // PUT request
  put: async (url, data = {}) => {
    try {
      return await apiClient.put(url, data);
    } catch (error) {
      throw error;
    }
  },

  // DELETE request
  delete: async (url) => {
    try {
      return await apiClient.delete(url);
    } catch (error) {
      throw error;
    }
  },

  // PATCH request
  patch: async (url, data = {}) => {
    try {
      return await apiClient.patch(url, data);
    } catch (error) {
      throw error;
    }
  },
};

export default HttpService;