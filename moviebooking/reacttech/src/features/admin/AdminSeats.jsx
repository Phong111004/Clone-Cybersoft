import React, { useState, useEffect } from 'react';
import { adminGheService, adminRapPhimService } from '../../services/api/adminService';
import './AdminSeats.css';

const AdminSeats = () => {
  const [seats, setSeats] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState('');
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [showSingleForm, setShowSingleForm] = useState(false);
  const [showBulkForm, setShowBulkForm] = useState(false);
  const [editingSeat, setEditingSeat] = useState(null);
  
  const [singleFormData, setSingleFormData] = useState({
    tenGhe: '',
    loaiGhe: 'Thuong'
  });

  const [bulkFormData, setBulkFormData] = useState({
    soHang: 10,
    soCot: 10,
    loaiGhe: 'Thuong'
  });

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const roomsData = await adminRapPhimService.getAll();
      setRooms(roomsData);
      
      if (roomsData.length > 0) {
        setSelectedRoom(roomsData[0].maRap.toString());
        await fetchSeats(roomsData[0].maRap);
      }
      setError('');
    } catch (err) {
      console.error('Error fetching initial data:', err);
      setError('Failed to load data. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const fetchSeats = async (maRap) => {
    try {
      setLoading(true);
      const data = await adminGheService.getByRap(maRap);
      setSeats(data);
    } catch (err) {
      console.error('Error fetching seats:', err);
      setError('Failed to load seats for this room.');
    } finally {
      setLoading(false);
    }
  };

  const handleRoomChange = async (e) => {
    const maRap = e.target.value;
    setSelectedRoom(maRap);
    if (maRap) {
      await fetchSeats(maRap);
    } else {
      setSeats([]);
    }
  };

  const handleSingleInputChange = (e) => {
    const { name, value } = e.target;
    setSingleFormData({
      ...singleFormData,
      [name]: value
    });
  };

  const handleBulkInputChange = (e) => {
    const { name, value } = e.target;
    setBulkFormData({
      ...bulkFormData,
      [name]: value
    });
  };

  const handleCreateSingle = async (e) => {
    e.preventDefault();
    if (!selectedRoom) {
      setError('Please select a room first');
      return;
    }

    try {
      setLoading(true);
      await adminGheService.create({
        ...singleFormData,
        maRap: parseInt(selectedRoom)
      });
      setSuccess('Seat created successfully!');
      setShowSingleForm(false);
      setSingleFormData({ tenGhe: '', loaiGhe: 'Thuong' });
      await fetchSeats(selectedRoom);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error creating seat:', err);
      setError(err.response?.data?.message || 'Failed to create seat');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateSingle = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await adminGheService.update(editingSeat.maGhe, {
        tenGhe: singleFormData.tenGhe,
        loaiGhe: singleFormData.loaiGhe,
        maRap: editingSeat.maRap
      });
      setSuccess('Seat updated successfully!');
      setShowSingleForm(false);
      setEditingSeat(null);
      setSingleFormData({ tenGhe: '', loaiGhe: 'Thuong' });
      await fetchSeats(selectedRoom);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error updating seat:', err);
      setError(err.response?.data?.message || 'Failed to update seat');
    } finally {
      setLoading(false);
    }
  };

  const handleBulkCreate = async (e) => {
    e.preventDefault();
    if (!selectedRoom) {
      setError('Please select a room first');
      return;
    }

    if (window.confirm('CẢNH BÁO: Thao tác này sẽ xóa TẤT CẢ ghế hiện tại trong rạp này và tạo một lưới mới. Bạn có chắc chắn?')) {
      try {
        setLoading(true);
        const res = await adminGheService.bulkCreate({
          ...bulkFormData,
          maRap: parseInt(selectedRoom),
          soHang: parseInt(bulkFormData.soHang),
          soCot: parseInt(bulkFormData.soCot)
        });
        setSuccess(res.message || 'Seats generated successfully!');
        setShowBulkForm(false);
        await fetchSeats(selectedRoom);
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        console.error('Error generating seats:', err);
        setError(err.response?.data?.message || 'Failed to generate seats');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa ghế này?')) {
      try {
        setLoading(true);
        await adminGheService.delete(id);
        setSuccess('Seat deleted successfully!');
        await fetchSeats(selectedRoom);
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        console.error('Error deleting seat:', err);
        setError(err.response?.data?.message || 'Failed to delete seat');
      } finally {
        setLoading(false);
      }
    }
  };

  const openEditForm = (seat) => {
    setEditingSeat(seat);
    setSingleFormData({
      tenGhe: seat.tenGhe,
      loaiGhe: seat.loaiGhe || 'Thuong'
    });
    setShowSingleForm(true);
    setShowBulkForm(false);
  };

  const cancelForms = () => {
    setShowSingleForm(false);
    setShowBulkForm(false);
    setEditingSeat(null);
    setSingleFormData({ tenGhe: '', loaiGhe: 'Thuong' });
    setError('');
  };

  if (loading && rooms.length === 0) {
    return <div className="admin-loading">Loading seats...</div>;
  }

  return (
    <div className="admin-seats">
      <div className="admin-header">
        <h1>🪑 Manage Cinema Seats</h1>
        <div className="header-actions">
          <button 
            className="btn-secondary" 
            onClick={() => {
              cancelForms();
              setShowSingleForm(!showSingleForm);
            }}
          >
            {showSingleForm ? 'Hủy Sửa' : '➕ Thêm Ghế Đơn'}
          </button>
          <button 
            className="btn-primary" 
            onClick={() => {
              cancelForms();
              setShowBulkForm(!showBulkForm);
            }}
          >
            {showBulkForm ? 'Hủy Tạo' : '🎲 Tạo Lưới Ghế'}
          </button>
        </div>
      </div>

      {error && <div className="admin-error">{error}</div>}
      {success && <div className="admin-success">{success}</div>}

      <div className="room-filter">
        <label>Chọn Rạp Phim:</label>
        <select value={selectedRoom} onChange={handleRoomChange} disabled={loading}>
          <option value="">-- Chọn rạp phim --</option>
          {rooms.map(r => (
            <option key={r.maRap} value={r.maRap}>
              {r.tenRap} - {r.tenCumRap} ({r.tenHeThongRap})
            </option>
          ))}
        </select>
      </div>

      {showSingleForm && (
        <div className="seat-form-container">
          <form className="seat-form" onSubmit={editingSeat ? handleUpdateSingle : handleCreateSingle}>
            <h2>{editingSeat ? 'Edit Seat' : 'Thêm Ghế Đơn'}</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label>Tên Ghế *</label>
                <input 
                  type="text" 
                  name="tenGhe" 
                  value={singleFormData.tenGhe} 
                  onChange={handleSingleInputChange} 
                  placeholder="e.g. A1, B5"
                  required 
                />
              </div>

              <div className="form-group">
                <label>Loại Ghế *</label>
                <select 
                  name="loaiGhe" 
                  value={singleFormData.loaiGhe} 
                  onChange={handleSingleInputChange} 
                  required
                >
                  <option value="Thuong">Thường (Regular)</option>
                  <option value="Vip">VIP</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save" disabled={loading || !selectedRoom}>
                {loading ? 'Đang lưu...' : (editingSeat ? 'Cập Nhật Ghế' : 'Thêm Ghế')}
              </button>
              <button type="button" className="btn-cancel" onClick={cancelForms} disabled={loading}>Hủy</button>
            </div>
          </form>
        </div>
      )}

      {showBulkForm && (
        <div className="seat-form-container bulk-mode">
          <form className="seat-form" onSubmit={handleBulkCreate}>
            <h2>Tạo Lưới Ghế</h2>
            
            <div className="bulk-warning">
              ⚠️ Warning: Generating a new grid will permanently delete all existing seats in the currently selected room.
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Số Hàng (A, B, C...) *</label>
                <input 
                  type="number" 
                  name="soHang" 
                  value={bulkFormData.soHang} 
                  onChange={handleBulkInputChange} 
                  min="1"
                  max="26"
                  required 
                />
              </div>

              <div className="form-group">
                <label>Số Cột (1, 2, 3...) *</label>
                <input 
                  type="number" 
                  name="soCot" 
                  value={bulkFormData.soCot} 
                  onChange={handleBulkInputChange} 
                  min="1"
                  max="50"
                  required 
                />
              </div>
            </div>

            <div className="form-group" style={{ maxWidth: '50%' }}>
              <label>Loại Ghế Mặc Định *</label>
              <select 
                name="loaiGhe" 
                value={bulkFormData.loaiGhe} 
                onChange={handleBulkInputChange} 
                required
              >
                <option value="Thuong">Thường (Regular)</option>
                <option value="Vip">VIP</option>
              </select>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save" disabled={loading || !selectedRoom}>
                {loading ? 'Đang tạo...' : `Generate ${bulkFormData.soHang * bulkFormData.soCot} Seats`}
              </button>
              <button type="button" className="btn-cancel" onClick={cancelForms} disabled={loading}>Hủy</button>
            </div>
          </form>
        </div>
      )}

      {!selectedRoom ? (
        <div className="empty-state">
          <span>👆</span>
          <p>Vui lòng chọn rạp phim để xem và quản lý ghế.</p>
        </div>
      ) : seats.length === 0 && !loading ? (
        <div className="empty-state">
          <span>🪑</span>
          <p>Rạp này chưa có ghế nào. Use "Generate Grid" to create seats automatically.</p>
        </div>
      ) : (
        <div className="seats-table-container">
          <table className="seats-table">
            <thead>
              <tr>
                <th>Mã</th>
                <th>Tên Ghế</th>
                <th>Loại Ghế</th>
                <th>Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {seats.map(s => (
                <tr key={s.maGhe}>
                  <td>{s.maGhe}</td>
                  <td className="seat-name">{s.tenGhe}</td>
                  <td>
                    <span className={`seat-type ${s.loaiGhe.toLowerCase()}`}>
                      {s.loaiGhe === 'Thuong' ? 'Thường' : 'VIP'}
                    </span>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="btn-edit" onClick={() => openEditForm(s)}>✏️ Sửa</button>
                      <button className="btn-delete" onClick={() => handleDelete(s.maGhe)}>🗑️ Xóa</button>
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

export default AdminSeats;
