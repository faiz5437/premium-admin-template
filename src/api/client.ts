import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://api.example.com/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle token expiration (Example 401)
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      // Logic for refreshing token could go here
      // const newToken = await refreshToken();
      // localStorage.setItem('auth_token', newToken);
      // return apiClient(originalRequest);
      
      // For now, just logout or redirect
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

export default apiClient;
