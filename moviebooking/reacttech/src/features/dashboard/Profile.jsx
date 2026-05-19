import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/api/authService';
import './Profile.css';

export const Profile = ({ userName }) => {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [datVes, setDatVes] = useState([]);
  const [devLoading, setDevLoading] = useState(false);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      const response = await authService.getUserProfile();
      setUserInfo(response.user);
      setDatVes(response.datVes || []);
      setError('');
    } catch (err) {
      setError('Cannot load user information');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const handleBecomeAdmin = async () => {
    try {
      setDevLoading(true);
      await authService.becomeAdmin();
      window.location.reload();
    } catch (err) {
      console.error('Failed to elevate to Admin', err);
      alert('Failed to become Admin: ' + (err.response?.data?.message || err.message));
    } finally {
      setDevLoading(false);
    }
  };

  if (loading) {
    return <div className="profile-loading">Loading...</div>;
  }

  if (error) {
    return (
      <div className="profile-error-container">
        <div className="profile-error-card">
          <p>{error}</p>
          <button onClick={fetchUserProfile} className="retry-btn">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-wrapper">
        <div className="profile-header">
          <div className="profile-title">
            <h1>Account Settings</h1>
            <p>Information can be changed</p>
          </div>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>

        {userInfo && (
          <div className="profile-content">
            <div className="profile-section">
              <h2 className="section-title">Account Information</h2>
              <div className="info-grid">
                <div className="info-item">
                  <label>Full Name</label>
                  <p className="info-value">{userInfo.hoTen}</p>
                </div>
                <div className="info-item">
                  <label>Email</label>
                  <p className="info-value">{userInfo.email}</p>
                </div>
                <div className="info-item">
                  <label>Phone Number</label>
                  <p className="info-value">{userInfo.soDT}</p>
                </div>
              </div>
            </div>

            {userInfo.loaiNguoiDung !== 'Admin' && (
              <div className="profile-section dev-section" style={{
                background: 'linear-gradient(135deg, rgba(251, 66, 38, 0.05) 0%, rgba(255, 107, 53, 0.05) 100%)',
                border: '2px dashed #fb4226',
                borderRadius: '0.5rem',
                padding: '1.5rem',
                marginBottom: '2.5rem'
              }}>
                <h2 className="section-title" style={{ borderColor: '#ff6b35', margin: 0, paddingBottom: '0.5rem' }}>🧪 Testing Panel</h2>
                <p style={{ margin: '1rem 0', color: '#666', fontSize: '0.9rem' }}>
                  You are currently a regular user. Click the button below to elevate your role to <strong>Admin</strong>. This is for local testing purposes only.
                </p>
                <button 
                  onClick={handleBecomeAdmin} 
                  disabled={devLoading}
                  style={{
                    padding: '0.75rem 1.5rem',
                    background: '#fb4226',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '0.25rem',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '0.9rem',
                    transition: 'all 0.3s ease'
                  }}
                  className="become-admin-btn"
                >
                  {devLoading ? '⏳ Elevating...' : '👑 Become Admin'}
                </button>
              </div>
            )}


            {datVes && datVes.length > 0 && (
              <div className="profile-section">
                <h2 className="section-title">Booking History</h2>
                <div className="tickets-grid">
                  {datVes.map((ticket, index) => (
                    <div key={index} className="ticket-card">
                      <div className="ticket-header">
                        <h3>{ticket.tenPhim}</h3>
                        <span className="ticket-status">
                          {ticket.ngayDat ? 'Confirmed' : 'Unconfirmed'}
                        </span>
                      </div>
                      <div className="ticket-body">
                        <p>
                          <strong>Booking Date:</strong> {' '}
                          {new Date(ticket.ngayDat).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(!datVes || datVes.length === 0) && (
              <div className="profile-section">
                <div className="no-tickets-message">
                  <p>No tickets booked yet</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};