import React, { useState, useEffect } from 'react';
import { adminCumRapService, adminHeThongRapService } from '../../services/api/adminService';
import './AdminTheaterBranches.css';

const AdminTheaterBranches = () => {
  const [branches, setBranches] = useState([]);
  const [chains, setChains] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [showForm, setShowForm] = useState(false);
  const [editingBranch, setEditingBranch] = useState(null);
  
  const [formData, setFormData] = useState({
    tenCumRap: '',
    diaChi: '',
    maHeThongRap: ''
  });

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const [branchesData, chainsData] = await Promise.all([
        adminCumRapService.getAll(),
        adminHeThongRapService.getAll()
      ]);
      setBranches(branchesData);
      setChains(chainsData);
      setError('');
    } catch (err) {
      console.error('Error fetching initial data:', err);
      setError('Failed to load data. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const fetchBranches = async () => {
    try {
      const data = await adminCumRapService.getAll();
      setBranches(data);
    } catch (err) {
      console.error('Error fetching branches:', err);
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
      await adminCumRapService.create({
        ...formData,
        maHeThongRap: parseInt(formData.maHeThongRap)
      });
      setSuccess('Theater branch created successfully!');
      setShowForm(false);
      resetForm();
      await fetchBranches();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error creating branch:', err);
      setError(err.response?.data?.message || 'Failed to create branch');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await adminCumRapService.update(editingBranch.maCumRap, {
        ...formData,
        maHeThongRap: parseInt(formData.maHeThongRap)
      });
      setSuccess('Theater branch updated successfully!');
      setShowForm(false);
      setEditingBranch(null);
      resetForm();
      await fetchBranches();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error updating branch:', err);
      setError(err.response?.data?.message || 'Failed to update branch');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa cụm rạp này? Toàn bộ rạp phim bên trong cũng sẽ bị xóa.')) {
      try {
        setLoading(true);
        await adminCumRapService.delete(id);
        setSuccess('Theater branch deleted successfully!');
        await fetchBranches();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        console.error('Error deleting branch:', err);
        setError(err.response?.data?.message || 'Failed to delete branch');
      } finally {
        setLoading(false);
      }
    }
  };

  const openEditForm = (branch) => {
    setEditingBranch(branch);
    setFormData({
      tenCumRap: branch.tenCumRap,
      diaChi: branch.diaChi,
      maHeThongRap: branch.maHeThongRap
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      tenCumRap: '',
      diaChi: '',
      maHeThongRap: ''
    });
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingBranch(null);
    resetForm();
    setError('');
  };

  if (loading && !branches.length) {
    return <div className="admin-loading">Loading theater branches...</div>;
  }

  return (
    <div className="admin-theater-branches">
      <div className="admin-header">
        <h1>🏢 Manage Theater Branches</h1>
        <button 
          className="btn-primary" 
          onClick={() => {
            if (showForm) {
              handleCancelForm();
            } else {
              setShowForm(true);
              setEditingBranch(null);
              resetForm();
            }
          }}
        >
          {showForm ? 'Hủy' : '➕ Thêm Cụm Rạp'}
        </button>
      </div>

      {error && <div className="admin-error">{error}</div>}
      {success && <div className="admin-success">{success}</div>}

      {showForm && (
        <div className="branch-form-container">
          <form className="branch-form" onSubmit={editingBranch ? handleUpdate : handleCreate}>
            <h2>{editingBranch ? 'Edit Branch' : 'Tạo Cụm Rạp Mới'}</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label>Tên Cụm Rạp *</label>
                <input 
                  type="text" 
                  name="tenCumRap" 
                  value={formData.tenCumRap} 
                  onChange={handleInputChange} 
                  placeholder="e.g. BHD Star Cineplex - 3/2"
                  required 
                />
              </div>

              <div className="form-group">
                <label>Hệ Thống Rạp *</label>
                <select 
                  name="maHeThongRap" 
                  value={formData.maHeThongRap} 
                  onChange={handleInputChange} 
                  required
                >
                  <option value="">Chọn hệ thống rạp</option>
                  {chains.map(c => (
                    <option key={c.maHeThongRap} value={c.maHeThongRap}>
                      {c.tenHeThongRap}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group full-width">
              <label>Địa Chỉ *</label>
              <textarea 
                name="diaChi" 
                value={formData.diaChi} 
                onChange={handleInputChange} 
                placeholder="Enter full address"
                rows="2"
                required 
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save" disabled={loading}>
                {loading ? 'Đang lưu...' : (editingBranch ? 'Cập Nhật Cụm Rạp' : 'Tạo Cụm Rạp')}
              </button>
              <button type="button" className="btn-cancel" onClick={handleCancelForm} disabled={loading}>Hủy</button>
            </div>
          </form>
        </div>
      )}

      {!showForm && branches.length === 0 && !loading && (
        <div className="empty-state">
          <span>🏢</span>
          <p>Không tìm thấy cụm rạp nào. Click "Add Branch" to create one.</p>
        </div>
      )}

      {branches.length > 0 && (
        <div className="branches-table-container">
          <table className="branches-table">
            <thead>
              <tr>
                <th>Mã</th>
                <th>Tên Cụm Rạp</th>
                <th>Hệ Thống Rạp</th>
                <th>Địa Chỉ</th>
                <th>Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {branches.map(b => (
                <tr key={b.maCumRap}>
                  <td>{b.maCumRap}</td>
                  <td className="branch-name">{b.tenCumRap}</td>
                  <td>{b.heThongRap?.tenHeThongRap}</td>
                  <td>{b.diaChi}</td>
                  <td>
                    <div className="actions">
                      <button className="btn-edit" onClick={() => openEditForm(b)}>✏️ Sửa</button>
                      <button className="btn-delete" onClick={() => handleDelete(b.maCumRap)}>🗑️ Xóa</button>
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

export default AdminTheaterBranches;
