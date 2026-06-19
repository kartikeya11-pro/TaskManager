import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT Token automatically if it exists in localStorage
api.interceptors.request.use(
  (config) => {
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

// Response Interceptor: Global error interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If unauthorized (401), token might be expired or invalid
    if (error.response && error.response.status === 401) {
      // Don't loop or redirect on login endpoint itself
      const currentUrl = window.location.pathname;
      if (!currentUrl.includes('/login') && !currentUrl.includes('/register')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        // Dispatch custom event to let App know we are logged out
        window.dispatchEvent(new Event('auth-logout'));
      }
    }
    return Promise.reject(error);
  }
);

export default api;
