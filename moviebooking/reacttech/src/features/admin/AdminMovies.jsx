import React, { useState, useEffect } from 'react';
import { adminMovieService } from '../../services/api/adminService';
import './AdminMovies.css';

const AdminMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [formData, setFormData] = useState({
    tenPhim: '',
    hinhAnh: '',
    moTa: '',
    youtubeLink: '',
    ngayKhoiChieu: '',
    danhGia: 8,
    hot: false,
    dangChieu: false,
    sapChieu: false,
  });

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const data = await adminMovieService.getAllMovies();
      setMovies(data);
      setError('');
    } catch (err) {
      console.error('Error fetching movies:', err);
      setError('Failed to load movies');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleCreateMovie = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await adminMovieService.createMovie({
        ...formData,
        ngayKhoiChieu: new Date(formData.ngayKhoiChieu).toISOString(),
      });
      setFormData({
        tenPhim: '',
        hinhAnh: '',
        moTa: '',
        youtubeLink: '',
        ngayKhoiChieu: '',
        danhGia: 8,
        hot: false,
        dangChieu: false,
        sapChieu: false,
      });
      setShowForm(false);
      await fetchMovies();
      setError('');
    } catch (err) {
      console.error('Error creating movie:', err);
      setError('Failed to create movie');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateMovie = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await adminMovieService.updateMovie(editingMovie.maPhim, {
        ...formData,
        ngayKhoiChieu: formData.ngayKhoiChieu ? new Date(formData.ngayKhoiChieu).toISOString() : undefined,
      });
      setEditingMovie(null);
      setShowForm(false);
      await fetchMovies();
      setError('');
    } catch (err) {
      console.error('Error updating movie:', err);
      setError('Failed to update movie');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMovie = async (maPhim) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa phim này?')) {
      try {
        setLoading(true);
        await adminMovieService.deleteMovie(maPhim);
        await fetchMovies();
        setError('');
      } catch (err) {
        console.error('Error deleting movie:', err);
        setError('Failed to delete movie');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleEditMovie = (movie) => {
    setEditingMovie(movie);
    setFormData({
      tenPhim: movie.tenPhim,
      hinhAnh: movie.hinhAnh,
      moTa: movie.moTa,
      youtubeLink: movie.youtubeLink,
      ngayKhoiChieu: new Date(movie.ngayKhoiChieu).toISOString().split('T')[0],
      danhGia: movie.danhGia,
      hot: movie.hot,
      dangChieu: movie.dangChieu,
      sapChieu: movie.sapChieu,
    });
    setShowForm(true);
  };

  if (loading && !showForm) {
    return <div className="admin-loading">Loading movies...</div>;
  }

  return (
    <div className="admin-movies">
      <div className="admin-header">
        <h1>🎬 Manage Movies</h1>
        <button onClick={() => { setShowForm(!showForm); setEditingMovie(null); }} className="btn-primary">
          {showForm ? 'Hủy' : '➕ Add New Movie'}
        </button>
      </div>

      {error && <div className="admin-error">{error}</div>}

      {showForm && (
        <div className="movie-form-container">
          <form onSubmit={editingMovie ? handleUpdateMovie : handleCreateMovie} className="movie-form">
            <h2>{editingMovie ? 'Edit Movie' : 'Tạo Phim Mới'}</h2>

            <div className="form-row">
              <div className="form-group">
                <label>Phim Title *</label>
                <input
                  type="text"
                  name="tenPhim"
                  value={formData.tenPhim}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter movie title"
                />
              </div>

              <div className="form-group">
                <label>Ngày Khởi Chiếu *</label>
                <input
                  type="date"
                  name="ngayKhoiChieu"
                  value={formData.ngayKhoiChieu}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Đánh Giá (1-10)</label>
                <input
                  type="number"
                  name="danhGia"
                  min="1"
                  max="10"
                  value={formData.danhGia}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Duration (minutes)</label>
                <input type="text" placeholder="120" />
              </div>
            </div>

            <div className="form-group full-width">
              <label>Poster Image URL *</label>
              <input
                type="text"
                name="hinhAnh"
                value={formData.hinhAnh}
                onChange={handleInputChange}
                required
                placeholder="https://example.com/image.jpg"
              />
              {formData.hinhAnh && (
                <div className="image-preview">
                  <img src={formData.hinhAnh} alt="Preview" />
                </div>
              )}
            </div>

            <div className="form-group full-width">
              <label>YouTube Link</label>
              <input
                type="text"
                name="youtubeLink"
                value={formData.youtubeLink}
                onChange={handleInputChange}
                placeholder="https://youtube.com/watch?v=..."
              />
              {formData.youtubeLink && (
                <div className="youtube-preview">
                  <iframe
                    width="100%"
                    height="200"
                    src={formData.youtubeLink.replace('watch?v=', 'embed/').split('&')[0]}
                    frameBorder="0"
                    allowFullScreen
                    title="YouTube Preview"
                  />
                </div>
              )}
            </div>

            <div className="form-group full-width">
              <label>Mô tả</label>
              <textarea
                name="moTa"
                value={formData.moTa}
                onChange={handleInputChange}
                placeholder="Enter movie description"
                rows="4"
              />
            </div>

            <div className="checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="hot"
                  checked={formData.hot}
                  onChange={handleInputChange}
                />
                hot Movie
              </label>
              <label>
                <input
                  type="checkbox"
                  name="dangChieu"
                  checked={formData.dangChieu}
                  onChange={handleInputChange}
                />Đang Chiếu</label>
              <label>
                <input
                  type="checkbox"
                  name="sapChieu"
                  checked={formData.sapChieu}
                  onChange={handleInputChange}
                />Sắp Chiếu</label>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save">
                {editingMovie ? 'Cập Nhật Phim' : 'Tạo Phim'}
              </button>
              <button
                type="button"
                className="btn-cancel"
                onClick={() => {
                  setShowForm(false);
                  setEditingMovie(null);
                }}
              >Hủy</button>
            </div>
          </form>
        </div>
      )}

      <div className="movies-grid">
        {movies.map((movie) => (
          <div key={movie.maPhim} className="movie-card">
            <div className="movie-poster">
              <img src={movie.hinhAnh} alt={movie.tenPhim} />
              <div className="movie-overlay">
                <button
                  className="btn-edit"
                  onClick={() => handleEditMovie(movie)}
                >✏️ Sửa</button>
                <button
                  className="btn-delete"
                  onClick={() => handleDeleteMovie(movie.maPhim)}
                >🗑️ Xóa</button>
              </div>
            </div>
            <div className="movie-info">
              <h3>{movie.tenPhim}</h3>
              <p className="rating">⭐ {movie.danhGia}/10</p>
              <p className="description">{movie.moTa?.substring(0, 60)}...</p>
              <div className="movie-badges">
                {movie.hot && <span className="badge-hot">🔥 hot</span>}
                {movie.dangChieu && <span className="badge-showing">🎞️ Now</span>}
                {movie.sapChieu && <span className="badge-coming">⏰ Coming</span>}
              </div>
              {movie.youtubeLink && (
                <a href={movie.youtubeLink} target="_blank" rel="noopener noreferrer" className="youtube-link">
                  ▶️ Watch Trailer
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminMovies;
