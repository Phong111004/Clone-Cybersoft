import React, { useState, useEffect } from 'react';
import { adminBookingService } from '../../services/api/adminService';
import './AdminBookings.css';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all'); // all, user, movie

  useEffect(() => {
    fetchBookings();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [searchQuery, filterType, bookings]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const data = await adminBookingService.getAllBookings();
      setBookings(data);
      setError('');
    } catch (err) {
      console.error('Error fetching bookings:', err);
      setError('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = bookings;

    if (searchQuery.trim() !== '') {
      if (filterType === 'user') {
        filtered = filtered.filter(
          (b) =>
            b.TenNguoiDung?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            b.TaiKhoan?.toLowerCase().includes(searchQuery.toLowerCase())
        );
      } else if (filterType === 'movie') {
        filtered = filtered.filter((b) =>
          b.tenPhim?.toLowerCase().includes(searchQuery.toLowerCase())
        );
      } else {
        filtered = filtered.filter(
          (b) =>
            b.TenNguoiDung?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            b.tenPhim?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            b.TaiKhoan?.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
    }

    setFilteredBookings(filtered);
  };

  const handleCancelBooking = async (booking) => {
    if (window.confirm(`Cancel booking for ${booking.tenGhe} at ${booking.ngayGioChieu}?`)) {
      try {
        setLoading(true);
        await adminBookingService.cancelBooking({
          TaiKhoan: booking.TaiKhoan,
          maLichChieu: booking.maLichChieu,
          maGhe: booking.maGhe,
        });
        await fetchBookings();
        setError('');
      } catch (err) {
        console.error('Error cancelling booking:', err);
        setError('Failed to cancel booking');
      } finally {
        setLoading(false);
      }
    }
  };

  if (loading && bookings.length === 0) {
    return <div className="admin-loading">Loading bookings...</div>;
  }

  return (
    <div className="admin-bookings">
      <div className="admin-header">
        <h1>📋 Manage Bookings</h1>
        <div className="filter-section">
          <div className="filter-group">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="filter-select"
            >
              <option value="all">All</option>
              <option value="user">Search by User</option>
              <option value="movie">Search by Movie</option>
            </select>
            <input
              type="text"
              placeholder={`Search by ${filterType === 'user' ? 'user name/username' : filterType === 'movie' ? 'movie title' : 'anything'}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <span className="booking-count">Total: {bookings.length} bookings</span>
        </div>
      </div>

      {error && <div className="admin-error">{error}</div>}

      <div className="bookings-table-container">
        <table className="bookings-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Phim</th>
              <th>Showtime</th>
              <th>Cinema</th>
              <th>Seat</th>
              <th>Giá Vé</th>
              <th>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map((booking, index) => (
              <tr key={`${booking.TaiKhoan}-${booking.maLichChieu}-${booking.maGhe}-${index}`}>
                <td>
                  <div className="user-info">
                    <span className="user-name">{booking.TenNguoiDung}</span>
                    <span className="user-email">{booking.Email}</span>
                  </div>
                </td>
                <td className="movie-name">{booking.tenPhim}</td>
                <td className="showtime">
                  <div>{new Date(booking.ngayGioChieu).toLocaleDateString()}</div>
                  <div className="time">{new Date(booking.ngayGioChieu).toLocaleTimeString()}</div>
                </td>
                <td>
                  <div className="cinema-info">
                    <span className="system">{booking.CinemaSystem}</span>
                    <span className="branch">{booking.CinemaBranch}</span>
                    <span className="theater">{booking.Theater}</span>
                  </div>
                </td>
                <td className="seat-name">{booking.tenGhe}</td>
                <td className="price">${booking.giaVe}</td>
                <td className="actions">
                  <button
                    className="btn-cancel-booking"
                    onClick={() => handleCancelBooking(booking)}
                    disabled={loading}
                  >
                    🗑️ Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredBookings.length === 0 && (
        <div className="no-results">
          <p>No bookings found</p>
        </div>
      )}
    </div>
  );
};

export default AdminBookings;
