import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1',
  timeout: 5000,
});

api.interceptors.response.use(
  (response) => {
    if (response.data.status === 'success') {
      return response.data;
    }
    return Promise.reject(response.data.message || 'Error from server');
  },
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong';
    return Promise.reject(message);
  }
);

export default api;