import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// Movie API
export const movieService = {
  getAllMovies: async () => {
    console.log("🎬 Fetching all movies...");
    const response = await api.get("/QuanLyPhim/GetPhim");
    console.log("✅ Movies fetched:", response.data);
    return response.data;
  },

  getMovieById: async (id) => {
    console.log(`🎬 Fetching movie ${id}...`);
    const response = await api.get(`/QuanLyPhim/GetPhim/${id}`);
    console.log(`✅ Movie ${id} fetched:`, response.data);
    return response.data;
  },

  searchMovies: async (name) => {
    console.log(`🎬 Searching movies: ${name}`);
    const response = await api.get("/QuanLyPhim/GetPhimByName", {
      params: { tenPhim: name },
    });
    return response.data;
  },

  getHotMovies: async () => {
    console.log("🎬 Fetching hot movies...");
    const response = await api.get("/QuanLyPhim/GetPhimHot");
    return response.data;
  },

  getUpcomingMovies: async () => {
    console.log("🎬 Fetching upcoming movies...");
    const response = await api.get("/QuanLyPhim/GetPhimSapChieu");
    return response.data;
  },
};

// Cinema System API
export const cinemaService = {
  getCinemaSystems: async () => {
    console.log("🎭 Fetching cinema systems...");
    const response = await api.get("/QuanLyHeThongRap/GetHeThongRap");
    console.log("✅ Cinema systems fetched:", response.data);
    return response.data;
  },

  getCinemaSystemById: async (id) => {
    console.log(`🎭 Fetching cinema system ${id}...`);
    const response = await api.get(
      `/QuanLyHeThongRap/GetHeThongRap/${id}`
    );
    return response.data;
  },
};

// Cinema Branches API
export const cinemaBranchService = {
  getCinemaBranches: async () => {
    console.log("🏢 Fetching cinema branches...");
    const response = await api.get("/QuanLyCumRap/GetCumRap");
    console.log("✅ Cinema branches fetched:", response.data);
    return response.data;
  },

  getCinemaBranchById: async (id) => {
    console.log(`🏢 Fetching cinema branch ${id}...`);
    const response = await api.get(`/QuanLyCumRap/GetCumRap/${id}`);
    return response.data;
  },

  getCinemaBranchesBySystem: async (maHeThongRap) => {
    console.log(`🏢 Fetching cinema branches for system ${maHeThongRap}...`);
    const response = await api.get(
      `/QuanLyCumRap/GetCumRapByHeThongRap/${maHeThongRap}`
    );
    return response.data;
  },
};

// Showtime API
export const showtimeService = {
  getAllShowtimes: async () => {
    console.log("⏰ Fetching all showtimes...");
    const response = await api.get("/QuanLyLichChieu/GetLichChieu");
    console.log("✅ Showtimes fetched:", response.data);
    return response.data;
  },

  getShowtimeById: async (id) => {
    console.log(`⏰ Fetching showtime ${id}...`);
    const response = await api.get(`/QuanLyLichChieu/GetLichChieu/${id}`);
    return response.data;
  },

  getShowtimesByMovie: async (maPhim) => {
    console.log(`⏰ Fetching showtimes for movie ${maPhim}...`);
    const response = await api.get(
      `/QuanLyLichChieu/GetLichChieuByPhim/${maPhim}`
    );
    return response.data;
  },

  getShowtimesByCinemaBranch: async (maCumRap) => {
    console.log(`⏰ Fetching showtimes for cinema branch ${maCumRap}...`);
    const response = await api.get(
      `/QuanLyLichChieu/GetLichChieuByCumRap/${maCumRap}`
    );
    return response.data;
  },

  getShowtimesByMovieAndBranch: async (maPhim, maCumRap) => {
    console.log(
      `⏰ Fetching showtimes for movie ${maPhim} at branch ${maCumRap}...`
    );
    const response = await api.get("/QuanLyLichChieu/GetLichChieuByPhimAndCumRap", {
      params: { maPhim, maCumRap },
    });
    return response.data;
  },
};

// Seat API
export const seatService = {
  getAllSeats: async () => {
    console.log("💺 Fetching all seats...");
    const response = await api.get("/QuanLyGhe/GetGhe");
    return response.data;
  },

  getSeatById: async (id) => {
    console.log(`💺 Fetching seat ${id}...`);
    const response = await api.get(`/QuanLyGhe/GetGhe/${id}`);
    return response.data;
  },

  getSeatsByShowtime: async (maLichChieu) => {
    console.log(`💺 Fetching seats for showtime ${maLichChieu}...`);
    const response = await api.get(
      `/QuanLyGhe/GetGheByLichChieu/${maLichChieu}`
    );
    console.log(`✅ Seats for showtime ${maLichChieu}:`, response.data);
    return response.data;
  },

  updateSeatStatus: async (id, status) => {
    console.log(`💺 Updating seat ${id} status to ${status}...`);
    const response = await api.put(`/QuanLyGhe/UpdateGheStatus/${id}`, {
      trangThaiGhe: status,
    });
    return response.data;
  },
};

// Booking API
export const bookingService = {
  getAllBookings: async () => {
    console.log("📋 Fetching all bookings...");
    const response = await api.get("/QuanLyDatVe/GetDatVe");
    return response.data;
  },

  getBookingById: async (id) => {
    console.log(`📋 Fetching booking ${id}...`);
    const response = await api.get(`/QuanLyDatVe/GetDatVe/${id}`);
    return response.data;
  },

  getUserBookings: async () => {
    console.log("📋 Fetching user bookings...");
    const response = await api.get("/QuanLyDatVe/GetDatVeByTaiKhoan");
    console.log("✅ User bookings fetched:", response.data);
    return response.data;
  },

  createBooking: async (maGhe, maLichChieu) => {
    console.log(`📋 Creating booking for seat ${maGhe}...`);
    try {
      const response = await api.post("/QuanLyDatVe/DatVe", {
        maGhe,
        maLichChieu,
      });
      console.log("✅ Booking created:", response.data);
      return response.data;
    } catch (error) {
      console.error("❌ Booking error response:", error.response?.data);
      throw error;
    }
  },

  cancelBooking: async (id) => {
    console.log(`📋 Cancelling booking ${id}...`);
    const response = await api.delete(`/QuanLyDatVe/XoaDatVe/${id}`);
    console.log("✅ Booking cancelled:", response.data);
    return response.data;
  },
};

export default api;
