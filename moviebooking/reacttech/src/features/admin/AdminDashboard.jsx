import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { adminBookingService } from '../../services/api/adminService';
import './AdminDashboard.css';

const AdminDashboard = ({ userName }) => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const data = await adminBookingService.getBookingStats();
      setStats(data);
      setError('');
    } catch (err) {
      console.error('Error fetching stats:', err);
      setError('Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="admin-loading">Loading Dashboard...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>🎬 Admin Control Panel</h1>
        <p>Welcome, {userName}</p>
      </div>

      {error && <div className="admin-error">{error}</div>}

      <div className="admin-stats">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>Tổng Số Đặt Vé</h3>
            <p className="stat-value">{stats?.totalBookings || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Revenue</h3>
            <p className="stat-value">${stats?.totalRevenue?.toLocaleString() || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <h3>Top Movie</h3>
            <p className="stat-value">
              {stats?.topMovies?.[0]?.tenPhim || 'N/A'}
            </p>
          </div>
        </div>
      </div>

      <div className="admin-grid">
        <Link to="/admin/movies" className="admin-card">
          <div className="admin-card-icon">🎬</div>
          <h2>Quản Lý Phim</h2>
          <p>Add, edit, or delete movies with posters and YouTube links</p>
          <span className="admin-link">Đến trang Phim →</span>
        </Link>

        <Link to="/admin/users" className="admin-card">
          <div className="admin-card-icon">👥</div>
          <h2>Quản Lý Người Dùng</h2>
          <p>View and manage user accounts and information</p>
          <span className="admin-link">Đến trang Người Dùng →</span>
        </Link>

        <Link to="/admin/bookings" className="admin-card">
          <div className="admin-card-icon">📋</div>
          <h2>Quản Lý Đặt Vé</h2>
          <p>Xem và hủy đặt vé</p>
          <span className="admin-link">Đến trang Đặt Vé →</span>
        </Link>

        <Link to="/admin/showtimes" className="admin-card">
          <div className="admin-card-icon">🕒</div>
          <h2>Quản Lý Lịch Chiếu</h2>
          <p>Tạo và quản lý lịch chiếu phim</p>
          <span className="admin-link">Đến trang Lịch Chiếu →</span>
        </Link>

        <Link to="/admin/rooms" className="admin-card">
          <div className="admin-card-icon">🚪</div>
          <h2>Quản Lý Rạp Phim</h2>
          <p>Thêm, sửa hoặc xóa phòng chiếu phim</p>
          <span className="admin-link">Đến trang Rạp Phim →</span>
        </Link>

        <Link to="/admin/chains" className="admin-card">
          <div className="admin-card-icon">🎞️</div>
          <h2>Quản Lý Hệ Thống Rạp</h2>
          <p>Quản lý các thương hiệu rạp (VD: CGV, Lotte)</p>
          <span className="admin-link">Đến trang Hệ Thống Rạp →</span>
        </Link>

        <Link to="/admin/branches" className="admin-card">
          <div className="admin-card-icon">🏢</div>
          <h2>Quản Lý Cụm Rạp</h2>
          <p>Quản lý các địa điểm cụm rạp</p>
          <span className="admin-link">Đến trang Cụm Rạp →</span>
        </Link>

        <Link to="/admin/seats" className="admin-card">
          <div className="admin-card-icon">🪑</div>
          <h2>Quản Lý Ghế</h2>
          <p>Cấu hình sơ đồ và tạo ghế ngồi</p>
          <span className="admin-link">Đến trang Quản Lý Ghế →</span>
        </Link>
      </div>

      {stats?.topMovies && stats.topMovies.length > 0 && (
        <div className="top-movies-section">
          <h2>Top Movies by Bookings</h2>
          <table className="top-movies-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Phim Title</th>
                <th>Tickets Sold</th>
              </tr>
            </thead>
            <tbody>
              {stats.topMovies.map((movie, index) => (
                <tr key={movie.maPhim}>
                  <td className="rank">#{index + 1}</td>
                  <td>{movie.tenPhim}</td>
                  <td className="tickets">{movie.soVe} tickets</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
