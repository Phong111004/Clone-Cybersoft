import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

// Admin Users Service
const adminUserService = {
  getAllUsers: async () => {
    try {
      console.log('👤 Admin Users: Fetching all users...');
      const response = await axios.get(`${API_URL}/QuanLyNguoiDungAdmin/GetAllUsers`, {
        withCredentials: true,
      });
      console.log('👤 Admin Users: Users received', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Admin Users Error:', error);
      throw error;
    }
  },

  getUser: async (taiKhoan) => {
    try {
      const response = await axios.get(`${API_URL}/QuanLyNguoiDungAdmin/GetUser/${taiKhoan}`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      console.error('❌ Admin Users Error:', error);
      throw error;
    }
  },

  updateUser: async (taiKhoan, userData) => {
    try {
      console.log('👤 Admin Users: Updating user...', taiKhoan);
      const response = await axios.put(`${API_URL}/QuanLyNguoiDungAdmin/UpdateUser/${taiKhoan}`, userData, {
        withCredentials: true,
      });
      console.log('👤 Admin Users: User updated', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Admin Users Error:', error);
      throw error;
    }
  },

  deleteUser: async (taiKhoan) => {
    try {
      console.log('👤 Admin Users: Deleting user...', taiKhoan);
      const response = await axios.delete(`${API_URL}/QuanLyNguoiDungAdmin/DeleteUser/${taiKhoan}`, {
        withCredentials: true,
      });
      console.log('👤 Admin Users: User deleted', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Admin Users Error:', error);
      throw error;
    }
  },

  searchUsers: async (searchParams) => {
    try {
      const response = await axios.post(`${API_URL}/QuanLyNguoiDungAdmin/SearchUsers`, searchParams, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      console.error('❌ Admin Users Error:', error);
      throw error;
    }
  },
};

// Admin Movies Service
const adminMovieService = {
  getAllMovies: async () => {
    try {
      console.log('🎬 Admin Movies: Fetching all movies...');
      const response = await axios.get(`${API_URL}/QuanLyPhimAdmin/GetAllMoviesForAdmin`, {
        withCredentials: true,
      });
      console.log('🎬 Admin Movies: Movies received', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Admin Movies Error:', error);
      throw error;
    }
  },

  getMovie: async (maPhim) => {
    try {
      const response = await axios.get(`${API_URL}/QuanLyPhimAdmin/GetMovieForAdmin/${maPhim}`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      console.error('❌ Admin Movies Error:', error);
      throw error;
    }
  },

  createMovie: async (movieData) => {
    try {
      console.log('🎬 Admin Movies: Creating movie...', movieData);
      const response = await axios.post(`${API_URL}/QuanLyPhimAdmin/CreateMovie`, movieData, {
        withCredentials: true,
      });
      console.log('🎬 Admin Movies: Movie created', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Admin Movies Error:', error);
      throw error;
    }
  },

  updateMovie: async (maPhim, movieData) => {
    try {
      console.log('🎬 Admin Movies: Updating movie...', maPhim);
      const response = await axios.put(`${API_URL}/QuanLyPhimAdmin/UpdateMovie/${maPhim}`, movieData, {
        withCredentials: true,
      });
      console.log('🎬 Admin Movies: Movie updated', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Admin Movies Error:', error);
      throw error;
    }
  },

  deleteMovie: async (maPhim) => {
    try {
      console.log('🎬 Admin Movies: Deleting movie...', maPhim);
      const response = await axios.delete(`${API_URL}/QuanLyPhimAdmin/DeleteMovie/${maPhim}`, {
        withCredentials: true,
      });
      console.log('🎬 Admin Movies: Movie deleted', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Admin Movies Error:', error);
      throw error;
    }
  },
};

// Admin Bookings Service
const adminBookingService = {
  getAllBookings: async () => {
    try {
      console.log('📋 Admin Bookings: Fetching all bookings...');
      const response = await axios.get(`${API_URL}/QuanLyDatVeAdmin/GetAllBookings`, {
        withCredentials: true,
      });
      console.log('📋 Admin Bookings: Bookings received', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Admin Bookings Error:', error);
      throw error;
    }
  },

  getBookingsByMovie: async (maPhim) => {
    try {
      const response = await axios.get(`${API_URL}/QuanLyDatVeAdmin/GetBookingsByMovie/${maPhim}`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      console.error('❌ Admin Bookings Error:', error);
      throw error;
    }
  },

  getBookingsByUser: async (taiKhoan) => {
    try {
      const response = await axios.get(`${API_URL}/QuanLyDatVeAdmin/GetBookingsByUser/${taiKhoan}`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      console.error('❌ Admin Bookings Error:', error);
      throw error;
    }
  },

  getBookingStats: async () => {
    try {
      console.log('📊 Admin Bookings: Fetching stats...');
      const response = await axios.get(`${API_URL}/QuanLyDatVeAdmin/GetBookingStats`, {
        withCredentials: true,
      });
      console.log('📊 Admin Bookings: Stats received', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Admin Bookings Error:', error);
      throw error;
    }
  },

  cancelBooking: async (bookingData) => {
    try {
      console.log('📋 Admin Bookings: Cancelling booking...', bookingData);
      const response = await axios.delete(`${API_URL}/QuanLyDatVeAdmin/CancelBooking`, {
        data: bookingData,
        withCredentials: true,
      });
      console.log('📋 Admin Bookings: Booking cancelled', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Admin Bookings Error:', error);
      throw error;
    }
  },
};

// Admin Theater Chain Service
const adminHeThongRapService = {
  getAll: async () => {
    const response = await axios.get(`${API_URL}/QuanLyHeThongRap/GetHeThongRap`, { withCredentials: true });
    return response.data;
  },
  create: async (data) => {
    const response = await axios.post(`${API_URL}/QuanLyHeThongRapAdmin/CreateHeThongRap`, data, { withCredentials: true });
    return response.data;
  },
  update: async (id, data) => {
    const response = await axios.put(`${API_URL}/QuanLyHeThongRapAdmin/UpdateHeThongRap/${id}`, data, { withCredentials: true });
    return response.data;
  },
  delete: async (id) => {
    const response = await axios.delete(`${API_URL}/QuanLyHeThongRapAdmin/DeleteHeThongRap/${id}`, { withCredentials: true });
    return response.data;
  },
};

// Admin Theater Branch Service
const adminCumRapService = {
  getAll: async () => {
    const response = await axios.get(`${API_URL}/QuanLyCumRap/GetCumRap`, { withCredentials: true });
    return response.data;
  },
  create: async (data) => {
    const response = await axios.post(`${API_URL}/QuanLyCumRapAdmin/CreateCumRap`, data, { withCredentials: true });
    return response.data;
  },
  update: async (id, data) => {
    const response = await axios.put(`${API_URL}/QuanLyCumRapAdmin/UpdateCumRap/${id}`, data, { withCredentials: true });
    return response.data;
  },
  delete: async (id) => {
    const response = await axios.delete(`${API_URL}/QuanLyCumRapAdmin/DeleteCumRap/${id}`, { withCredentials: true });
    return response.data;
  },
};

// Admin Cinema Room Service
const adminRapPhimService = {
  getAll: async () => {
    const response = await axios.get(`${API_URL}/QuanLyRapPhimAdmin/GetAllRapPhim`, { withCredentials: true });
    return response.data;
  },
  getByCumRap: async (maCumRap) => {
    const response = await axios.get(`${API_URL}/QuanLyRapPhimAdmin/GetRapPhimByCumRap/${maCumRap}`, { withCredentials: true });
    return response.data;
  },
  create: async (data) => {
    const response = await axios.post(`${API_URL}/QuanLyRapPhimAdmin/CreateRapPhim`, data, { withCredentials: true });
    return response.data;
  },
  update: async (id, data) => {
    const response = await axios.put(`${API_URL}/QuanLyRapPhimAdmin/UpdateRapPhim/${id}`, data, { withCredentials: true });
    return response.data;
  },
  delete: async (id) => {
    const response = await axios.delete(`${API_URL}/QuanLyRapPhimAdmin/DeleteRapPhim/${id}`, { withCredentials: true });
    return response.data;
  },
};

// Admin Seat Service
const adminGheService = {
  getByRap: async (maRap) => {
    const response = await axios.get(`${API_URL}/QuanLyGheAdmin/GetGheByRap/${maRap}`, { withCredentials: true });
    return response.data;
  },
  create: async (data) => {
    const response = await axios.post(`${API_URL}/QuanLyGheAdmin/CreateGhe`, data, { withCredentials: true });
    return response.data;
  },
  bulkCreate: async (data) => {
    const response = await axios.post(`${API_URL}/QuanLyGheAdmin/BulkCreateGhe`, data, { withCredentials: true });
    return response.data;
  },
  update: async (id, data) => {
    const response = await axios.put(`${API_URL}/QuanLyGheAdmin/UpdateGhe/${id}`, data, { withCredentials: true });
    return response.data;
  },
  delete: async (id) => {
    const response = await axios.delete(`${API_URL}/QuanLyGheAdmin/DeleteGhe/${id}`, { withCredentials: true });
    return response.data;
  },
};

// Admin Showtime Service
const adminLichChieuService = {
  getAll: async () => {
    const response = await axios.get(`${API_URL}/QuanLyLichChieuAdmin/GetAllLichChieu`, { withCredentials: true });
    return response.data;
  },
  create: async (data) => {
    const response = await axios.post(`${API_URL}/QuanLyLichChieuAdmin/CreateLichChieu`, data, { withCredentials: true });
    return response.data;
  },
  update: async (id, data) => {
    const response = await axios.put(`${API_URL}/QuanLyLichChieuAdmin/UpdateLichChieu/${id}`, data, { withCredentials: true });
    return response.data;
  },
  delete: async (id) => {
    const response = await axios.delete(`${API_URL}/QuanLyLichChieuAdmin/DeleteLichChieu/${id}`, { withCredentials: true });
    return response.data;
  },
};

export {
  adminUserService,
  adminMovieService,
  adminBookingService,
  adminHeThongRapService,
  adminCumRapService,
  adminRapPhimService,
  adminGheService,
  adminLichChieuService,
};
