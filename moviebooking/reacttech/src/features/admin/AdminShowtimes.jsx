import React, { useState, useEffect } from 'react';
import { adminLichChieuService, adminMovieService, adminRapPhimService } from '../../services/api/adminService';
import './AdminShowtimes.css';

const AdminShowtimes = () => {
  const [showtimes, setShowtimes] = useState([]);
  const [movies, setMovies] = useState([]);
  const [rooms, setRooms] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [showForm, setShowForm] = useState(false);
  const [editingShowtime, setEditingShowtime] = useState(null);
  
  const [formData, setFormData] = useState({
    maPhim: '',
    maRap: '',
    ngayGioChieu: '',
    giaVe: 75000
  });

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const [showtimesData, moviesData, roomsData] = await Promise.all([
        adminLichChieuService.getAll(),
        adminMovieService.getAllMovies(),
        adminRapPhimService.getAll()
      ]);
      setShowtimes(showtimesData);
      setMovies(moviesData);
      setRooms(roomsData);
      setError('');
    } catch (err) {
      console.error('Error fetching initial data:', err);
      setError('Failed to load data. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const fetchShowtimes = async () => {
    try {
      const data = await adminLichChieuService.getAll();
      setShowtimes(data);
    } catch (err) {
      console.error('Error fetching showtimes:', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await adminLichChieuService.create({
        ...formData,
        maPhim: parseInt(formData.maPhim),
        maRap: parseInt(formData.maRap),
        giaVe: parseInt(formData.giaVe)
      });
      setSuccess('Showtime created successfully!');
      setShowForm(false);
      resetForm();
      await fetchShowtimes();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error creating showtime:', err);
      setError(err.response?.data?.message || 'Failed to create showtime');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await adminLichChieuService.update(editingShowtime.maLichChieu, {
        ...formData,
        maPhim: parseInt(formData.maPhim),
        maRap: parseInt(formData.maRap),
        giaVe: parseInt(formData.giaVe)
      });
      setSuccess('Showtime updated successfully!');
      setShowForm(false);
      setEditingShowtime(null);
      resetForm();
      await fetchShowtimes();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error updating showtime:', err);
      setError(err.response?.data?.message || 'Failed to update showtime');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this showtime? This will also cancel related bookings.')) {
      try {
        setLoading(true);
        await adminLichChieuService.delete(id);
        setSuccess('Showtime deleted successfully!');
        await fetchShowtimes();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        console.error('Error deleting showtime:', err);
        setError(err.response?.data?.message || 'Failed to delete showtime');
      } finally {
        setLoading(false);
      }
    }
  };

  const openEditForm = (showtime) => {
    setEditingShowtime(showtime);
    
    // Format datetime-local string (YYYY-MM-DDThh:mm)
    const dateObj = new Date(showtime.ngayGioChieu);
    // Pad local parts correctly
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    const hours = String(dateObj.getHours()).padStart(2, '0');
    const minutes = String(dateObj.getMinutes()).padStart(2, '0');
    
    const localDateTimeString = `${year}-${month}-${day}T${hours}:${minutes}`;

    setFormData({
      maPhim: showtime.maPhim,
      maRap: showtime.maRap,
      ngayGioChieu: localDateTimeString,
      giaVe: showtime.giaVe
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      maPhim: '',
      maRap: '',
      ngayGioChieu: '',
      giaVe: 75000
    });
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingShowtime(null);
    resetForm();
    setError('');
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('vi-VN');
  };

  const formatPrice = (price) => {
    return price.toLocaleString('vi-VN') + ' đ';
  };

  if (loading && !showtimes.length) {
    return <div className="admin-loading">Loading showtimes...</div>;
  }

  return (
    <div className="admin-showtimes">
      <div className="admin-header">
        <h1>🕒 Manage Showtimes</h1>
        <button 
          className="btn-primary" 
          onClick={() => {
            if (showForm) {
              handleCancelForm();
            } else {
              setShowForm(true);
              setEditingShowtime(null);
              resetForm();
            }
          }}
        >
          {showForm ? 'Hủy' : '➕ Thêm Lịch Chiếu'}
        </button>
      </div>

      {error && <div className="admin-error">{error}</div>}
      {success && <div className="admin-success">{success}</div>}

      {showForm && (
        <div className="showtime-form-container">
          <form className="showtime-form" onSubmit={editingShowtime ? handleUpdate : handleCreate}>
            <h2>{editingShowtime ? 'Edit Showtime' : 'Tạo Lịch Chiếu Mới'}</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label>Phim *</label>
                <select 
                  name="maPhim" 
                  value={formData.maPhim} 
                  onChange={handleInputChange} 
                  required
                >
                  <option value="">Chọn phim</option>
                  {movies.map(m => (
                    <option key={m.maPhim} value={m.maPhim}>{m.tenPhim}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Rạp Phim *</label>
                <select 
                  name="maRap" 
                  value={formData.maRap} 
                  onChange={handleInputChange} 
                  required
                >
                  <option value="">Chọn rạp phim</option>
                  {rooms.map(r => (
                    <option key={r.maRap} value={r.maRap}>
                      {r.tenRap} - {r.tenCumRap} ({r.tenHeThongRap})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Ngày Đặt & Time *</label>
                <input 
                  type="datetime-local" 
                  name="ngayGioChieu" 
                  value={formData.ngayGioChieu} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>

              <div className="form-group">
                <label>Ticket Price (VNĐ) *</label>
                <input 
                  type="number" 
                  name="giaVe" 
                  value={formData.giaVe} 
                  onChange={handleInputChange} 
                  min="0"
                  step="1000"
                  required 
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save" disabled={loading}>
                {loading ? 'Đang lưu...' : (editingShowtime ? 'Cập Nhật Lịch Chiếu' : 'Tạo Lịch Chiếu')}
              </button>
              <button type="button" className="btn-cancel" onClick={handleCancelForm} disabled={loading}>Hủy</button>
            </div>
          </form>
        </div>
      )}

      {!showForm && showtimes.length === 0 && !loading && (
        <div className="empty-state">
          <span>🎬</span>
          <p>Không tìm thấy lịch chiếu nào. Click "Add Showtime" to create one.</p>
        </div>
      )}

      {showtimes.length > 0 && (
        <div className="showtimes-table-container">
          <table className="showtimes-table">
            <thead>
              <tr>
                <th>Mã</th>
                <th>Phim</th>
                <th>Cinema & Room</th>
                <th>Ngày Đặt & Time</th>
                <th>Giá Vé</th>
                <th>Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {showtimes.map(st => (
                <tr key={st.maLichChieu}>
                  <td>{st.maLichChieu}</td>
                  <td className="movie-name">{st.tenPhim}</td>
                  <td>
                    {st.tenRap}<br/>
                    <small style={{color: '#888'}}>{st.tenCumRap} - {st.tenHeThongRap}</small>
                  </td>
                  <td className="date-time">{formatDateTime(st.ngayGioChieu)}</td>
                  <td className="price">{formatPrice(st.giaVe)}</td>
                  <td>
                    <div className="actions">
                      <button className="btn-edit" onClick={() => openEditForm(st)}>✏️ Sửa</button>
                      <button className="btn-delete" onClick={() => handleDelete(st.maLichChieu)}>🗑️ Xóa</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminShowtimes;
