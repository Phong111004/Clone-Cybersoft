import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { movieService, cinemaBranchService, showtimeService } from "../../services/api/bookingService";
import "./HomePage.css";

const HomePage = () => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [branches, setBranches] = useState([]);
  const [showtimes, setShowtimes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter state
  const [selectedMovie, setSelectedMovie] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("🏠 HomePage: Fetching initial data...");
        const moviesData = await movieService.getAllMovies();
        const branchesData = await cinemaBranchService.getCinemaBranches();
        setMovies(moviesData);
        setBranches(branchesData);
        setLoading(false);
      } catch (error) {
        console.error("❌ Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSearchShowtimes = async (e) => {
    e.preventDefault();
    if (!selectedMovie) {
      alert("Vui lòng chọn phim");
      return;
    }

    try {
      console.log("🏠 HomePage: Searching showtimes...");
      let data;
      if (selectedMovie && selectedBranch) {
        data = await showtimeService.getShowtimesByMovieAndBranch(
          selectedMovie,
          selectedBranch
        );
      } else {
        data = await showtimeService.getShowtimesByMovie(selectedMovie);
      }
      setShowtimes(data);
    } catch (error) {
      console.error("❌ Error fetching showtimes:", error);
    }
  };

  const handleBooking = (maLichChieu, maPhim) => {
    navigate(`/booking/${maLichChieu}/${maPhim}`);
  };

  if (loading) {
    return <div className="loading">Đang tải...</div>;
  }

  return (
    <div className="homepage">
      {/* Banner Section */}
      <div className="banner-section">
        <h1>Rạp Chiếu Phim CYBERSOFT</h1>
      </div>

      {/* Search & Filter Section */}
      <div className="search-section">
        <form onSubmit={handleSearchShowtimes}>
          <div className="filter-group">
            <select
              value={selectedMovie}
              onChange={(e) => setSelectedMovie(e.target.value)}
            >
              <option value="">Chọn Phim</option>
              {movies.map((movie) => (
                <option key={movie.maPhim} value={movie.maPhim}>
                  {movie.tenPhim}
                </option>
              ))}
            </select>

            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
            >
              <option value="">Chọn Cụm Rạp</option>
              {branches.map((branch) => (
                <option key={branch.maCumRap} value={branch.maCumRap}>
                  {branch.tenCumRap}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />

            <button type="submit" className="btn-search">
              MUA VÉ NGAY
            </button>
          </div>
        </form>
      </div>

      {/* Movie Listings */}
      <div className="movie-listing">
        <h2>Phim Đang Chiếu</h2>
        <div className="movies-grid">
          {movies.map((movie) => (
            <div key={movie.maPhim} className="movie-card">
              <div
                className="movie-poster"
                style={{
                  backgroundImage: `url(${movie.hinhAnh}), url("https://tix.vn/app/assets/img/default-film.webp")`,
                }}
              >
                <button
                  className="play-btn"
                  onClick={() =>
                    navigate(`/detail/${movie.maPhim}`)
                  }
                >
                  ▶
                </button>
              </div>
              <div className="movie-info">
                <p className="rating">
                  {movie.danhGia ? `${movie.danhGia}/10` : "N/A"}
                </p>
                <h3>{movie.tenPhim}</h3>
                <p className="description">{movie.moTa?.substring(0, 100)}...</p>
                <button
                  className="btn-buy"
                  onClick={() => navigate(`/detail/${movie.maPhim}`)}
                >
                  MUA VÉ
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Showtimes Results */}
      {showtimes.length > 0 && (
        <div className="showtimes-section">
          <h2>Lịch Chiếu Có Sẵn</h2>
          <div className="showtimes-grid">
            {showtimes.map((showtime) => (
              <div key={showtime.maLichChieu} className="showtime-card">
                <p className="showtime-date">
                  {new Date(showtime.ngayGioChieu).toLocaleDateString("vi-VN")}
                </p>
                <p className="showtime-time">
                  {new Date(showtime.ngayGioChieu).toLocaleTimeString("vi-VN", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
                <p className="showtime-price">{showtime.giaVe.toLocaleString("vi-VN")}đ</p>
                <button
                  className="btn-book"
                  onClick={() => handleBooking(showtime.maLichChieu, selectedMovie)}
                >
                  Chọn Vé
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
