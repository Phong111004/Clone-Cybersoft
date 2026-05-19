import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://localhost:5001/api';

console.log('🌐 API Configuration:', { API_BASE_URL, isDev: process.env.REACT_APP_ENV === 'development' });

// Create axios instance with credentials
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Enable sending cookies
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add response interceptor for detailed logging
apiClient.interceptors.response.use(
  response => {
    console.log('✅ HTTP Response:', { status: response.status, url: response.config.url });
    return response;
  },
  error => {
    console.error('❌ HTTP Error:', {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: error.config?.url,
      data: error.response?.data
    });
    return Promise.reject(error);
  }
);

export const authService = {
  login: async (credentials) => {
    try {
      console.log('🔐 LOGIN REQUEST:', credentials);
      const response = await apiClient.post('/QuanLyNguoiDung/DangNhap', {
        email: credentials.email,
        password: credentials.password
      });
      console.log('✅ LOGIN SUCCESS:', response.data);
      // Token is automatically saved in httpOnly cookie by the server
      return response.data;
    } catch (error) {
      console.error('❌ LOGIN ERROR:', error.response?.data || error.message);
      throw error;
    }
  },

  register: async (userData) => {
    try {
      console.log('📝 REGISTER REQUEST:', userData);
      const response = await apiClient.post('/QuanLyNguoiDung/DangKy', {
        email: userData.email,
        password: userData.password,
        hoTen: userData.hoTen,
        soDt: userData.soDt
      });
      console.log('✅ REGISTER SUCCESS:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ REGISTER ERROR:', error.message);
      console.error('❌ Full Error:', error);
      console.error('❌ Error Response:', error.response?.data);
      console.error('❌ Status:', error.response?.status);
      throw error;
    }
  },

  getUserProfile: async () => {
    try {
      console.log('👤 GET PROFILE REQUEST');
      const response = await apiClient.get('/QuanLyNguoiDung/ThongTinTaiKhoan');
      console.log('✅ GET PROFILE SUCCESS:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ GET PROFILE ERROR:', error.response?.data || error.message);
      throw error;
    }
  },

  logout: async () => {
    try {
      console.log('🚪 LOGOUT REQUEST');
      const response = await apiClient.post('/QuanLyNguoiDung/DangXuat');
      console.log('✅ LOGOUT SUCCESS:', response.data);
      // Cookie is cleared by the server
      return response.data;
    } catch (error) {
      console.error('❌ LOGOUT ERROR:', error.response?.data || error.message);
      throw error;
    }
  },

  deleteUser: async (userId) => {
    try {
      console.log('🗑️ DELETE USER REQUEST:', userId);
      const response = await apiClient.delete(`/QuanLyNguoiDung/XoaNguoiDung/${userId}`);
      console.log('✅ DELETE USER SUCCESS:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ DELETE USER ERROR:', error.response?.data || error.message);
      throw error;
    }
  },

  // ⚠️ DEV/TESTING ONLY — Remove before production
  becomeAdmin: async () => {
    try {
      console.log('👑 BECOME ADMIN REQUEST');
      const response = await apiClient.post('/QuanLyNguoiDung/BecomeAdmin');
      console.log('✅ BECOME ADMIN SUCCESS:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ BECOME ADMIN ERROR:', error.response?.data || error.message);
      throw error;
    }
  }
};
