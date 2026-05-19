import React, { useState, useEffect } from 'react';
import { adminHeThongRapService } from '../../services/api/adminService';
import './AdminTheaterChains.css';

const AdminTheaterChains = () => {
  const [chains, setChains] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [showForm, setShowForm] = useState(false);
  const [editingChain, setEditingChain] = useState(null);
  
  const [formData, setFormData] = useState({
    tenHeThongRap: '',
    logo: ''
  });

  useEffect(() => {
    fetchChains();
  }, []);

  const fetchChains = async () => {
    try {
      setLoading(true);
      const data = await adminHeThongRapService.getAll();
      setChains(data);
      setError('');
    } catch (err) {
      console.error('Error fetching chains:', err);
      setError('Failed to load theater chains.');
    } finally {
      setLoading(false);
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
      await adminHeThongRapService.create(formData);
      setSuccess('Theater chain created successfully!');
      setShowForm(false);
      resetForm();
      await fetchChains();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error creating chain:', err);
      setError(err.response?.data?.message || 'Failed to create theater chain');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await adminHeThongRapService.update(editingChain.maHeThongRap, formData);
      setSuccess('Theater chain updated successfully!');
      setShowForm(false);
      setEditingChain(null);
      resetForm();
      await fetchChains();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error updating chain:', err);
      setError(err.response?.data?.message || 'Failed to update theater chain');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa hệ thống rạp này? Toàn bộ cụm rạp và rạp phim bên trong cũng sẽ bị xóa.')) {
      try {
        setLoading(true);
        await adminHeThongRapService.delete(id);
        setSuccess('Theater chain deleted successfully!');
        await fetchChains();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        console.error('Error deleting chain:', err);
        setError(err.response?.data?.message || 'Failed to delete theater chain');
      } finally {
        setLoading(false);
      }
    }
  };

  const openEditForm = (chain) => {
    setEditingChain(chain);
    setFormData({
      tenHeThongRap: chain.tenHeThongRap,
      logo: chain.logo || ''
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      tenHeThongRap: '',
      logo: ''
    });
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingChain(null);
    resetForm();
    setError('');
  };

  if (loading && !chains.length) {
    return <div className="admin-loading">Loading theater chains...</div>;
  }

  return (
    <div className="admin-theater-chains">
      <div className="admin-header">
        <h1>🎞️ Manage Theater Chains</h1>
        <button 
          className="btn-primary" 
          onClick={() => {
            if (showForm) {
              handleCancelForm();
            } else {
              setShowForm(true);
              setEditingChain(null);
              resetForm();
            }
          }}
        >
          {showForm ? 'Hủy' : '➕ Thêm HT Rạp'}
        </button>
      </div>

      {error && <div className="admin-error">{error}</div>}
      {success && <div className="admin-success">{success}</div>}

      {showForm && (
        <div className="chain-form-container">
          <form className="chain-form" onSubmit={editingChain ? handleUpdate : handleCreate}>
            <h2>{editingChain ? 'Edit Chain' : 'Tạo Hệ Thống Rạp Mới'}</h2>
            
            <div className="form-row">
              <div className="form-group full-width">
                <label>Tên Hệ Thống Rạp *</label>
                <input 
                  type="text" 
                  name="tenHeThongRap" 
                  value={formData.tenHeThongRap} 
                  onChange={handleInputChange} 
                  placeholder="e.g. CGV, BHD Star Cineplex"
                  required 
                />
              </div>

              <div className="form-group full-width">
                <label>logo URL</label>
                <input 
                  type="text" 
                  name="logo" 
                  value={formData.logo} 
                  onChange={handleInputChange} 
                  placeholder="https://example.com/logo.png"
                />
                {formData.logo && (
                  <div className="logo-preview">
                    <img src={formData.logo} alt="logo preview" onError={(e) => e.target.style.display = 'none'} onLoad={(e) => e.target.style.display = 'block'} />
                  </div>
                )}
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save" disabled={loading}>
                {loading ? 'Đang lưu...' : (editingChain ? 'Cập Nhật Hệ Thống Rạp' : 'Tạo Hệ Thống Rạp')}
              </button>
              <button type="button" className="btn-cancel" onClick={handleCancelForm} disabled={loading}>Hủy</button>
            </div>
          </form>
        </div>
      )}

      {!showForm && chains.length === 0 && !loading && (
        <div className="empty-state">
          <span>🎞️</span>
          <p>Không tìm thấy hệ thống rạp nào. Click "Add Chain" to create one.</p>
        </div>
      )}

      {chains.length > 0 && (
        <div className="chains-table-container">
          <table className="chains-table">
            <thead>
              <tr>
                <th>Mã</th>
                <th>logo</th>
                <th>Tên Hệ Thống Rạp</th>
                <th>Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {chains.map(c => (
                <tr key={c.maHeThongRap}>
                  <td>{c.maHeThongRap}</td>
                  <td>
                    {c.logo ? (
                      <img className="chain-logo" src={c.logo} alt={c.tenHeThongRap} />
                    ) : (
                      <div className="chain-logo" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#333'}}>
                        N/A
                      </div>
                    )}
                  </td>
                  <td className="chain-name">{c.tenHeThongRap}</td>
                  <td>
                    <div className="actions">
                      <button className="btn-edit" onClick={() => openEditForm(c)}>✏️ Sửa</button>
                      <button className="btn-delete" onClick={() => handleDelete(c.maHeThongRap)}>🗑️ Xóa</button>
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

export default AdminTheaterChains;
