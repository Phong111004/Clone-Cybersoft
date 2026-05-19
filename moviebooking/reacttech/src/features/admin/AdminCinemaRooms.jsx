import React, { useState, useEffect } from 'react';
import { adminRapPhimService, adminCumRapService } from '../../services/api/adminService';
import './AdminCinemaRooms.css';

const AdminCinemaRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [branches, setBranches] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [showForm, setShowForm] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  
  const [formData, setFormData] = useState({
    tenRap: '',
    maCumRap: ''
  });

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const [roomsData, branchesData] = await Promise.all([
        adminRapPhimService.getAll(),
        adminCumRapService.getAll()
      ]);
      setRooms(roomsData);
      setBranches(branchesData);
      setError('');
    } catch (err) {
      console.error('Error fetching initial data:', err);
      setError('Failed to load data. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const fetchRooms = async () => {
    try {
      const data = await adminRapPhimService.getAll();
      setRooms(data);
    } catch (err) {
      console.error('Error fetching rooms:', err);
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
      await adminRapPhimService.create({
        ...formData,
        maCumRap: parseInt(formData.maCumRap)
      });
      setSuccess('Cinema room created successfully!');
      setShowForm(false);
      resetForm();
      await fetchRooms();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error creating room:', err);
      setError(err.response?.data?.message || 'Failed to create room');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await adminRapPhimService.update(editingRoom.maRap, {
        ...formData,
        maCumRap: parseInt(formData.maCumRap)
      });
      setSuccess('Cinema room updated successfully!');
      setShowForm(false);
      setEditingRoom(null);
      resetForm();
      await fetchRooms();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error updating room:', err);
      setError(err.response?.data?.message || 'Failed to update room');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this room? This will also delete all seats and showtimes in this room.')) {
      try {
        setLoading(true);
        await adminRapPhimService.delete(id);
        setSuccess('Cinema room deleted successfully!');
        await fetchRooms();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        console.error('Error deleting room:', err);
        setError(err.response?.data?.message || 'Failed to delete room');
      } finally {
        setLoading(false);
      }
    }
  };

  const openEditForm = (room) => {
    setEditingRoom(room);
    setFormData({
      tenRap: room.tenRap,
      maCumRap: room.maCumRap
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      tenRap: '',
      maCumRap: ''
    });
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingRoom(null);
    resetForm();
    setError('');
  };

  if (loading && !rooms.length) {
    return <div className="admin-loading">Loading cinema rooms...</div>;
  }

  return (
    <div className="admin-cinema-rooms">
      <div className="admin-header">
        <h1>🚪 Manage Cinema Rooms</h1>
        <button 
          className="btn-primary" 
          onClick={() => {
            if (showForm) {
              handleCancelForm();
            } else {
              setShowForm(true);
              setEditingRoom(null);
              resetForm();
            }
          }}
        >
          {showForm ? 'Hủy' : '➕ Thêm Rạp Phim'}
        </button>
      </div>

      {error && <div className="admin-error">{error}</div>}
      {success && <div className="admin-success">{success}</div>}

      {showForm && (
        <div className="room-form-container">
          <form className="room-form" onSubmit={editingRoom ? handleUpdate : handleCreate}>
            <h2>{editingRoom ? 'Edit Room' : 'Tạo Rạp Phim Mới'}</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label>Tên Rạp *</label>
                <input 
                  type="text" 
                  name="tenRap" 
                  value={formData.tenRap} 
                  onChange={handleInputChange} 
                  placeholder="e.g. Rạp 1"
                  required 
                />
              </div>

              <div className="form-group">
                <label>Cụm Rạp *</label>
                <select 
                  name="maCumRap" 
                  value={formData.maCumRap} 
                  onChange={handleInputChange} 
                  required
                >
                  <option value="">Chọn cụm rạp</option>
                  {branches.map(b => (
                    <option key={b.maCumRap} value={b.maCumRap}>
                      {b.tenCumRap}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save" disabled={loading}>
                {loading ? 'Đang lưu...' : (editingRoom ? 'Cập Nhật Rạp Phim' : 'Tạo Rạp Phim')}
              </button>
              <button type="button" className="btn-cancel" onClick={handleCancelForm} disabled={loading}>Hủy</button>
            </div>
          </form>
        </div>
      )}

      {!showForm && rooms.length === 0 && !loading && (
        <div className="empty-state">
          <span>🚪</span>
          <p>Không tìm thấy rạp phim nào. Click "Add Room" to create one.</p>
        </div>
      )}

      {rooms.length > 0 && (
        <div className="rooms-table-container">
          <table className="rooms-table">
            <thead>
              <tr>
                <th>Mã</th>
                <th>Tên Rạp</th>
                <th>Cụm Rạp</th>
                <th>Hệ Thống Rạp</th>
                <th>Total Seats</th>
                <th>Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map(r => (
                <tr key={r.maRap}>
                  <td>{r.maRap}</td>
                  <td className="room-name">{r.tenRap}</td>
                  <td>{r.tenCumRap}</td>
                  <td>{r.tenHeThongRap}</td>
                  <td>
                    <span className="seat-count">{r.soGhe || 0} seats</span>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="btn-edit" onClick={() => openEditForm(r)}>✏️ Sửa</button>
                      <button className="btn-delete" onClick={() => handleDelete(r.maRap)}>🗑️ Xóa</button>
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

export default AdminCinemaRooms;
