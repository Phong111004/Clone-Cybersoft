import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { SignIn } from './features/auth/SignIn';
import { SignUp } from './features/auth/SignUp';
import { Profile } from './features/dashboard/Profile';
import HomePage from './features/home/HomePage';
import SelectCinema from './features/booking/SelectCinema';
import SelectSeats from './features/booking/SelectSeats';
import AdminDashboard from './features/admin/AdminDashboard';
import AdminMovies from './features/admin/AdminMovies';
import AdminUsers from './features/admin/AdminUsers';
import AdminBookings from './features/admin/AdminBookings';
import AdminShowtimes from './features/admin/AdminShowtimes';
import AdminTheaterChains from './features/admin/AdminTheaterChains';
import AdminCinemaRooms from './features/admin/AdminCinemaRooms';
import AdminTheaterBranches from './features/admin/AdminTheaterBranches';
import AdminSeats from './features/admin/AdminSeats';
import { authService } from './services/api/authService';
import './App.css';

function App() {
  const [userName, setUserName] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try to fetch user profile on app load to check if user is logged in
    const checkAuth = async () => {
      try {
        const profile = await authService.getUserProfile();
        setUserName(profile.user.hoTen);
        setIsAuthenticated(true);
        setIsAdmin(profile.user.loaiNguoiDung === 'Admin');
      } catch (err) {
        // User not logged in
        setUserName(null);
        setIsAuthenticated(false);
        setIsAdmin(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await authService.logout();
      setUserName(null);
      setIsAuthenticated(false);
      setIsAdmin(false);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  if (loading) {
    return <div className="loading">Đang tải...</div>;
  }

  return (
    <Router>
      <Header userName={userName} onLogout={handleLogout} />
      <Routes>
        {/* Auth Routes */}
        <Route path="/signin" element={isAuthenticated ? <Navigate to="/" /> : <SignIn onLoginSuccess={(name, role) => { setUserName(name); setIsAuthenticated(true); setIsAdmin(role === 'Admin'); }} />} />
        <Route path="/signup" element={isAuthenticated ? <Navigate to="/" /> : <SignUp />} />

        {/* Main Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/detail/:maPhim" element={<SelectCinema />} />
        <Route path="/booking/:maLichChieu/:maPhim" element={isAuthenticated ? <SelectSeats /> : <Navigate to="/signin" replace />} />

        {/* Profile Route */}
        <Route path="/profile" element={isAuthenticated ? <Profile userName={userName} /> : <Navigate to="/signin" replace />} />

        {/* Admin Routes - Only accessible to Admin role users */}
        <Route path="/admin" element={isAdmin ? <AdminDashboard userName={userName} /> : isAuthenticated ? <Navigate to="/" replace /> : <Navigate to="/signin" replace />} />
        <Route path="/admin/movies" element={isAdmin ? <AdminMovies /> : isAuthenticated ? <Navigate to="/" replace /> : <Navigate to="/signin" replace />} />
        <Route path="/admin/users" element={isAdmin ? <AdminUsers /> : isAuthenticated ? <Navigate to="/" replace /> : <Navigate to="/signin" replace />} />
        <Route path="/admin/bookings" element={isAdmin ? <AdminBookings /> : isAuthenticated ? <Navigate to="/" replace /> : <Navigate to="/signin" replace />} />
        <Route path="/admin/showtimes" element={isAdmin ? <AdminShowtimes /> : isAuthenticated ? <Navigate to="/" replace /> : <Navigate to="/signin" replace />} />
        <Route path="/admin/chains" element={isAdmin ? <AdminTheaterChains /> : isAuthenticated ? <Navigate to="/" replace /> : <Navigate to="/signin" replace />} />
        <Route path="/admin/rooms" element={isAdmin ? <AdminCinemaRooms /> : isAuthenticated ? <Navigate to="/" replace /> : <Navigate to="/signin" replace />} />
        <Route path="/admin/branches" element={isAdmin ? <AdminTheaterBranches /> : isAuthenticated ? <Navigate to="/" replace /> : <Navigate to="/signin" replace />} />
        <Route path="/admin/seats" element={isAdmin ? <AdminSeats /> : isAuthenticated ? <Navigate to="/" replace /> : <Navigate to="/signin" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
