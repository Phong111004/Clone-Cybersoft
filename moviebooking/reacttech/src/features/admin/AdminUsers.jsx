import React, { useState, useEffect } from 'react';
import { adminUserService } from '../../services/api/adminService';
import './AdminUsers.css';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    HoTen: '',
    Email: '',
    SoDienThoai: '',
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredUsers(users);
    } else {
      const filtered = users.filter(
        (user) =>
          user.HoTen.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.Email.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredUsers(filtered);
    }
  }, [searchQuery, users]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await adminUserService.getAllUsers();
      setUsers(data);
      setFilteredUsers(data);
      setError('');
    } catch (err) {
      console.error('Error fetching users:', err);
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleEditClick = (user) => {
    setEditingUser(user.TaiKhoan);
    setFormData({
      HoTen: user.HoTen,
      Email: user.Email,
      SoDienThoai: user.SoDienThoai,
    });
  };

  const handleUpdateUser = async () => {
    if (!editingUser) return;

    try {
      setLoading(true);
      await adminUserService.updateUser(editingUser, formData);
      setEditingUser(null);
      setFormData({ HoTen: '', Email: '', SoDienThoai: '' });
      await fetchUsers();
      setError('');
    } catch (err) {
      console.error('Error updating user:', err);
      setError('Failed to update user');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (taiKhoan) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa người dùng này?')) {
      try {
        setLoading(true);
        await adminUserService.deleteUser(taiKhoan);
        await fetchUsers();
        setError('');
      } catch (err) {
        console.error('Error deleting user:', err);
        setError('Failed to delete user');
      } finally {
        setLoading(false);
      }
    }
  };

  if (loading && users.length === 0) {
    return <div className="admin-loading">Loading users...</div>;
  }

  return (
    <div className="admin-users">
      <div className="admin-header">
        <h1>👥 Manage Users</h1>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <span className="user-count">Total: {users.length} users</span>
        </div>
      </div>

      {error && <div className="admin-error">{error}</div>}

      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>Tài Khoản</th>
              <th>Họ Tên</th>
              <th>Email</th>
              <th>Số ĐT</th>
              <th>Joined</th>
              <th>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.TaiKhoan} className={editingUser === user.TaiKhoan ? 'editing' : ''}>
                <td className="username">@{user.TaiKhoan}</td>
                <td>
                  {editingUser === user.TaiKhoan ? (
                    <input
                      type="text"
                      name="HoTen"
                      value={formData.HoTen}
                      onChange={handleInputChange}
                      className="edit-input"
                    />
                  ) : (
                    user.HoTen
                  )}
                </td>
                <td>
                  {editingUser === user.TaiKhoan ? (
                    <input
                      type="email"
                      name="Email"
                      value={formData.Email}
                      onChange={handleInputChange}
                      className="edit-input"
                    />
                  ) : (
                    user.Email
                  )}
                </td>
                <td>
                  {editingUser === user.TaiKhoan ? (
                    <input
                      type="text"
                      name="SoDienThoai"
                      value={formData.SoDienThoai}
                      onChange={handleInputChange}
                      className="edit-input"
                    />
                  ) : (
                    user.SoDienThoai || 'N/A'
                  )}
                </td>
                <td>{new Date(user.NgayTao).toLocaleDateString()}</td>
                <td className="actions">
                  {editingUser === user.TaiKhoan ? (
                    <>
                      <button
                        className="btn-save-small"
                        onClick={handleUpdateUser}
                        disabled={loading}
                      >
                        ✓ Save
                      </button>
                      <button
                        className="btn-cancel-small"
                        onClick={() => setEditingUser(null)}
                        disabled={loading}
                      >
                        ✕ Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="btn-edit-small"
                        onClick={() => handleEditClick(user)}
                      >✏️ Sửa</button>
                      <button
                        className="btn-delete-small"
                        onClick={() => handleDeleteUser(user.TaiKhoan)}
                      >🗑️ Xóa</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredUsers.length === 0 && (
        <div className="no-results">
          <p>No users found</p>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
