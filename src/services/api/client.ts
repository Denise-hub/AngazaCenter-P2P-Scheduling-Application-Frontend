import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import type { ApiError } from '@types/index';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
const API_TIMEOUT = Number(import.meta.env.VITE_API_TIMEOUT) || 30000;

// Create axios instance
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for authentication
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Retrieve authentication token from storage
    const token = localStorage.getItem('authToken');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    const apiError: ApiError = {
      message: 'An error occurred',
      statusCode: error.response?.status,
    };

    if (error.response) {
      // Server responded with error
      apiError.message =
        (error.response.data as { message?: string })?.message ||
        error.message ||
        'An error occurred';
      apiError.code = (error.response.data as { code?: string })?.code;
    } else if (error.request) {
      // Request made but no response
      apiError.message = 'Network error. Please check your connection.';
    } else {
      // Error in request setup
      apiError.message = error.message || 'An error occurred';
    }

    // Handle specific status codes
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('authToken');
      // Redirect logic will be handled by auth guard
    }

    return Promise.reject(apiError);
  }
);

export default apiClient;
