import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { seatService, showtimeService, bookingService } from "../../services/api/bookingService";
import "./SelectSeats.css";

const SelectSeats = () => {
  const { maLichChieu } = useParams();
  const navigate = useNavigate();

  const [seats, setSeats] = useState([]);
  const [showtime, setShowtime] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log(`💺 SelectSeats: Fetching data for showtime ${maLichChieu}...`);
        const showtimeData = await showtimeService.getShowtimeById(maLichChieu);
        const seatsData = await seatService.getSeatsByShowtime(maLichChieu);
        setShowtime(showtimeData);
        setSeats(seatsData);
        setLoading(false);
      } catch (error) {
        console.error("❌ Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, [maLichChieu]);

  const handleSeatClick = (seat) => {
    if (seat.trangThaiGhe === "Đã đặt") {
      alert("Ghế này đã được đặt");
      return;
    }

    if (selectedSeats.find((s) => s.maGhe === seat.maGhe)) {
      setSelectedSeats(selectedSeats.filter((s) => s.maGhe !== seat.maGhe));
      setTotalPrice(totalPrice - showtime.giaVe);
    } else {
      setSelectedSeats([...selectedSeats, seat]);
      setTotalPrice(totalPrice + showtime.giaVe);
    }
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      alert("Vui lòng chọn ít nhất 1 ghế");
      return;
    }

    setBooking(true);
    try {
      console.log(`💺 SelectSeats: Booking ${selectedSeats.length} seats...`);
      for (const seat of selectedSeats) {
        await bookingService.createBooking(seat.maGhe, parseInt(maLichChieu));
      }
      alert("Đặt vé thành công!");
      navigate("/profile");
    } catch (error) {
      console.error("❌ Error booking:", error);
      alert("Lỗi khi đặt vé: " + error.message);
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return <div className="loading">Đang tải...</div>;
  }

  if (!showtime) {
    return <div className="loading">Không tìm thấy lịch chiếu</div>;
  }

  // Group seats by row
  const seatsByRow = {};
  seats.forEach((seat) => {
    const row = seat.tenGhe.charAt(0);
    if (!seatsByRow[row]) {
      seatsByRow[row] = [];
    }
    seatsByRow[row].push(seat);
  });

  return (
    <div className="select-seats">
      <div className="seats-container">
        <div className="seats-main">
          <div className="screen">Màn hình</div>

          <div className="seats-grid">
            {Object.keys(seatsByRow)
              .sort()
              .map((row) => (
                <div key={row} className="seat-row">
                  {seatsByRow[row].map((seat) => (
                    <button
                      key={seat.maGhe}
                      className={`seat ${
                        seat.trangThaiGhe === "Đã đặt"
                          ? "booked"
                          : seat.loaiGhe === "Vip"
                          ? "vip"
                          : "normal"
                      } ${
                        selectedSeats.find((s) => s.maGhe === seat.maGhe)
                          ? "selected"
                          : ""
                      }`}
                      onClick={() => handleSeatClick(seat)}
                      disabled={seat.trangThaiGhe === "Đã đặt"}
                    >
                      {seat.tenGhe}
                    </button>
                  ))}
                </div>
              ))}
          </div>

          <div className="seat-legend">
            <div className="legend-item">
              <div className="seat normal"></div>
              <span>Ghế Thường</span>
            </div>
            <div className="legend-item">
              <div className="seat vip"></div>
              <span>Ghế VIP</span>
            </div>
            <div className="legend-item">
              <div className="seat booked"></div>
              <span>Đã Đặt</span>
            </div>
            <div className="legend-item">
              <div className="seat selected"></div>
              <span>Chọn</span>
            </div>
          </div>
        </div>

        <div className="order-summary">
          <h2>Tóm Tắt Đơn Hàng</h2>
          <hr />

          <div className="summary-item">
            <span className="label">Phim:</span>
            <span className="value">{showtime.phim?.tenPhim}</span>
          </div>

          <div className="summary-item">
            <span className="label">Rạp:</span>
            <span className="value">{showtime.rapPhim?.tenRap}</span>
          </div>

          <div className="summary-item">
            <span className="label">Ngày Giờ:</span>
            <span className="value">
              {new Date(showtime.ngayGioChieu).toLocaleString("vi-VN")}
            </span>
          </div>

          <div className="summary-item">
            <span className="label">Ghế Chọn:</span>
            <span className="value">
              {selectedSeats.length > 0
                ? selectedSeats.map((s) => s.tenGhe).join(", ")
                : "Chưa chọn"}
            </span>
          </div>

          <hr />

          <div className="total-price">
            <span>Tổng Tiền:</span>
            <span className="price">{totalPrice.toLocaleString("vi-VN")}đ</span>
          </div>

          <button
            className="btn-book"
            onClick={handleBooking}
            disabled={selectedSeats.length === 0 || booking}
          >
            {booking ? "Đang Xử Lý..." : "ĐẶT VÉ"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelectSeats;
