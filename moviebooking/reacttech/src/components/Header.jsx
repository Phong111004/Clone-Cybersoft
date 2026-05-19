import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Header.css';

export const Header = ({ userName, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await onLogout();
    navigate('/signin');
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <div className="logo" onClick={() => navigate('/')}>
            <h2>CYBERSOFT</h2>
            <p>Đặt vé nhanh nhất</p>
          </div>
        </div>

        <nav className="header-nav">
          <a href="#/">Lịch Chiếu</a>
          <a href="#/">Cụm Rạp</a>
          <a href="#/">Tin Tức</a>
          <a href="#/">Ứng Dụng</a>
        </nav>

        <div className="header-right">
          {userName ? (
            <div className="user-menu">
              <span className="user-name">{userName}</span>
              <button 
                className="profile-btn" 
                onClick={() => navigate('/profile')}
              >
                👤 Profile
              </button>
              <button 
                className="admin-btn" 
                onClick={() => navigate('/admin')}
              >
                🔑 Admin
              </button>
              <button className="logout-btn" onClick={handleLogout}>
                Đăng Xuất
              </button>
            </div>
          ) : (
            <div className="auth-links">
              <button 
                className="signin-btn" 
                onClick={() => navigate('/signin')}
              >
                Đăng Nhập
              </button>
              <button 
                className="signup-btn" 
                onClick={() => navigate('/signup')}
              >
                Đăng Ký
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

