import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  movieService,
  cinemaBranchService,
  showtimeService,
} from "../../services/api/bookingService";
import "./SelectCinema.css";

const SelectCinema = () => {
  const { maPhim } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [branches, setBranches] = useState([]);
  const [showtimes, setShowtimes] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log(`🎬 SelectCinema: Fetching movie ${maPhim}...`);
        const movieData = await movieService.getMovieById(maPhim);
        const branchesData = await cinemaBranchService.getCinemaBranches();
        setMovie(movieData);
        setBranches(branchesData);
        setLoading(false);

        // Set first branch as default
        if (branchesData.length > 0) {
          setSelectedBranch(branchesData[0].maCumRap);
          // Fetch showtimes for first branch
          try {
            const showtimesData = await showtimeService.getShowtimesByMovieAndBranch(
              maPhim,
              branchesData[0].maCumRap
            );
            setShowtimes(showtimesData);
          } catch (error) {
            console.error("❌ Error fetching showtimes:", error);
          }
        }
      } catch (error) {
        console.error("❌ Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, [maPhim]);

  const handleBranchChange = async (branchId) => {
    setSelectedBranch(branchId);
    try {
      console.log(`⏰ SelectCinema: Fetching showtimes for branch ${branchId}...`);
      const data = await showtimeService.getShowtimesByMovieAndBranch(
        maPhim,
        branchId
      );
      setShowtimes(data);
    } catch (error) {
      console.error("❌ Error fetching showtimes:", error);
    }
  };

  const handleSelectShowtime = (showtimeId) => {
    navigate(`/booking/${showtimeId}/${maPhim}`);
  };

  if (loading) {
    return <div className="loading">Đang tải...</div>;
  }

  if (!movie) {
    return <div className="loading">Không tìm thấy phim</div>;
  }

  const selectedBranchData = branches.find((b) => b.maCumRap === selectedBranch);

  return (
    <div className="select-cinema">
      {/* Movie Info */}
      <div className="movie-detail">
        <div className="movie-poster-section">
          <img
            src={movie.hinhAnh}
            alt={movie.tenPhim}
            className="movie-poster"
          />
        </div>

        <div className="movie-info">
          <h1>{movie.tenPhim}</h1>
          <p className="movie-rating">Đánh giá: {movie.danhGia}/10</p>
          <p className="movie-description">{movie.moTa}</p>
          <p className="movie-release">
            Ngày Khởi Chiếu: {new Date(movie.ngayKhoiChieu).toLocaleDateString("vi-VN")}
          </p>
        </div>
      </div>

      {/* Cinema Selection */}
      <div className="cinema-selection">
        <h2>Chọn Cụm Rạp</h2>

        <div className="branch-tabs">
          {branches.map((branch) => (
            <button
              key={branch.maCumRap}
              className={`branch-tab ${
                selectedBranch === branch.maCumRap ? "active" : ""
              }`}
              onClick={() => handleBranchChange(branch.maCumRap)}
            >
              <span className="branch-logo">{branch.heThongRap?.tenHeThongRap?.substring(0, 3)}</span>
              <span className="branch-name">{branch.tenCumRap}</span>
            </button>
          ))}
        </div>

        {selectedBranchData && (
          <div className="branch-info">
            <p className="branch-address">
              📍 {selectedBranchData.diaChi}
            </p>
          </div>
        )}
      </div>

      {/* Showtimes */}
      <div className="showtimes-list">
        <h2>Chọn Suất Chiếu</h2>

        {showtimes.length === 0 ? (
          <div className="no-showtimes">
            Hiện không có suất chiếu nào cho phim này
          </div>
        ) : (
          <div className="showtimes-grid">
            {showtimes.map((showtime) => (
              <div key={showtime.maLichChieu} className="showtime-item">
                <div className="showtime-time">
                  {new Date(showtime.ngayGioChieu).toLocaleTimeString(
                    "vi-VN",
                    { hour: "2-digit", minute: "2-digit" }
                  )}
                </div>
                <div className="showtime-date">
                  {new Date(showtime.ngayGioChieu).toLocaleDateString(
                    "vi-VN"
                  )}
                </div>
                <div className="showtime-price">
                  {showtime.giaVe.toLocaleString("vi-VN")}đ
                </div>
                <button
                  className="btn-select"
                  onClick={() => handleSelectShowtime(showtime.maLichChieu)}
                >
                  Chọn
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SelectCinema;
