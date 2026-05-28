import axios from 'axios';

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: Attach Token
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: Extract data from ApiResponse and handle 401
axiosClient.interceptors.response.use(
  (response) => {
    // Backend returns: { status: 'success' | 'error', data: {}, message: '...', errors: [] }
    if (response.data && response.data.status === 'success') {
      return response.data.data;
    }
    return response.data;
  },
  (error) => {
    const originalRequest = error.config;
    
    // Handle 401 Unauthorized — token expired or missing
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      localStorage.removeItem('token');
      sessionStorage.removeItem('token');
      // Redirect to appropriate login page without reload flash
      const currentPath = window.location.pathname;
      if (!currentPath.includes('/login')) {
        const loginPath = currentPath.startsWith('/internal') ? '/internal/login' : '/customer/login';
        window.location.replace(loginPath);
      }
    }

    // Handle network errors (server offline / timeout)
    if (!error.response) {
      return Promise.reject({
        message: 'Không thể kết nối đến máy chủ. Vui lòng kiểm tra kết nối mạng.',
        errors: [],
        status: 0,
        data: null
      });
    }
    
    // Extract error message
    const errorData = error.response?.data;
    let errorMessage = errorData?.message || error.message || 'Đã có lỗi xảy ra';
    
    if (error.response?.status === 403) {
      errorMessage = 'Bạn không có quyền truy cập chức năng này';
    } else if (error.response?.status === 404) {
      errorMessage = errorData?.message || 'Không tìm thấy tài nguyên yêu cầu';
    } else if (error.response?.status >= 500) {
      errorMessage = 'Lỗi hệ thống, vui lòng thử lại sau';
    }

    const errors = errorData?.errors || [];
    
    return Promise.reject({
      message: errorMessage,
      errors: errors,
      status: error.response?.status,
      data: errorData,
      response: error.response
    });
  }
);

export default axiosClient;
