using aspnettech.src.config;
using aspnettech.src.entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace aspnettech.src.controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class QuanLyDatVeAdminController : ControllerBase
{
    private readonly AppDbContext _dbContext;

    public QuanLyDatVeAdminController(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    private bool IsAdmin()
    {
        var roleClaim = User.FindFirst(System.Security.Claims.ClaimTypes.Role);
        return roleClaim?.Value == "Admin";
    }

    [HttpGet("GetAllBookings")]
    public async Task<IActionResult> GetAllBookings()
    {
        try
        {
            if (!IsAdmin())
                return Forbid("Bạn không có quyền truy cập tài nguyên này");

            var bookings = await _dbContext.DatVes
                .Include(d => d.NguoiDung)
                .Include(d => d.LichChieu)
                    .ThenInclude(l => l.Phim)
                .Include(d => d.LichChieu)
                    .ThenInclude(l => l.RapPhim)
                        .ThenInclude(r => r.CumRap)
                            .ThenInclude(c => c.HeThongRap)
                .Include(d => d.Ghe)
                .Select(d => new
                {
                    d.TaiKhoan,
                    TenNguoiDung = d.NguoiDung.HoTen,
                    Email = d.NguoiDung.Email,
                    d.MaLichChieu,
                    TenPhim = d.LichChieu.Phim.TenPhim,
                    NgayGioChieu = d.LichChieu.NgayGioChieu,
                    CinemaSystem = d.LichChieu.RapPhim.CumRap.HeThongRap.TenHeThongRap,
                    CinemaBranch = d.LichChieu.RapPhim.CumRap.TenCumRap,
                    Theater = d.LichChieu.RapPhim.TenRap,
                    d.MaGhe,
                    TenGhe = d.Ghe.TenGhe,
                    GiaVe = d.LichChieu.GiaVe
                })
                .OrderByDescending(b => b.NgayGioChieu)
                .ToListAsync();

            return Ok(bookings);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy danh sách đặt vé: " + ex.Message });
        }
    }

    [HttpGet("GetBookingsByMovie/{maPhim}")]
    public async Task<IActionResult> GetBookingsByMovie(int maPhim)
    {
        try
        {
            if (!IsAdmin())
                return Forbid("Bạn không có quyền truy cập tài nguyên này");

            var bookings = await _dbContext.DatVes
                .Include(d => d.NguoiDung)
                .Include(d => d.LichChieu)
                    .ThenInclude(l => l.Phim)
                .Include(d => d.LichChieu)
                    .ThenInclude(l => l.RapPhim)
                        .ThenInclude(r => r.CumRap)
                            .ThenInclude(c => c.HeThongRap)
                .Include(d => d.Ghe)
                .Where(d => d.LichChieu.MaPhim == maPhim)
                .Select(d => new
                {
                    d.TaiKhoan,
                    TenNguoiDung = d.NguoiDung.HoTen,
                    Email = d.NguoiDung.Email,
                    d.MaLichChieu,
                    NgayGioChieu = d.LichChieu.NgayGioChieu,
                    CinemaSystem = d.LichChieu.RapPhim.CumRap.HeThongRap.TenHeThongRap,
                    CinemaBranch = d.LichChieu.RapPhim.CumRap.TenCumRap,
                    Theater = d.LichChieu.RapPhim.TenRap,
                    d.MaGhe,
                    TenGhe = d.Ghe.TenGhe,
                    GiaVe = d.LichChieu.GiaVe
                })
                .ToListAsync();

            return Ok(bookings);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi: " + ex.Message });
        }
    }

    [HttpGet("GetBookingsByUser/{taiKhoan}")]
    public async Task<IActionResult> GetBookingsByUser(int taiKhoan)
    {
        try
        {
            if (!IsAdmin())
                return Forbid("Bạn không có quyền truy cập tài nguyên này");

            var bookings = await _dbContext.DatVes
                .Include(d => d.NguoiDung)
                .Include(d => d.LichChieu)
                    .ThenInclude(l => l.Phim)
                .Include(d => d.LichChieu)
                    .ThenInclude(l => l.RapPhim)
                        .ThenInclude(r => r.CumRap)
                            .ThenInclude(c => c.HeThongRap)
                .Include(d => d.Ghe)
                .Where(d => d.TaiKhoan == taiKhoan)
                .Select(d => new
                {
                    d.TaiKhoan,
                    TenNguoiDung = d.NguoiDung.HoTen,
                    d.MaLichChieu,
                    TenPhim = d.LichChieu.Phim.TenPhim,
                    NgayGioChieu = d.LichChieu.NgayGioChieu,
                    CinemaSystem = d.LichChieu.RapPhim.CumRap.HeThongRap.TenHeThongRap,
                    CinemaBranch = d.LichChieu.RapPhim.CumRap.TenCumRap,
                    Theater = d.LichChieu.RapPhim.TenRap,
                    d.MaGhe,
                    TenGhe = d.Ghe.TenGhe,
                    GiaVe = d.LichChieu.GiaVe
                })
                .ToListAsync();

            return Ok(bookings);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi: " + ex.Message });
        }
    }

    [HttpGet("GetBookingStats")]
    public async Task<IActionResult> GetBookingStats()
    {
        try
        {
            if (!IsAdmin())
                return Forbid("Bạn không có quyền truy cập tài nguyên này");

            var totalBookings = await _dbContext.DatVes.CountAsync();
            var totalRevenue = await _dbContext.DatVes
                .Include(d => d.LichChieu)
                .SumAsync(d => (decimal?)d.LichChieu.GiaVe) ?? 0;

            var topMovies = await _dbContext.DatVes
                .Include(d => d.LichChieu)
                    .ThenInclude(l => l.Phim)
                .GroupBy(d => new { d.LichChieu.MaPhim, d.LichChieu.Phim.TenPhim })
                .Select(g => new
                {
                    MaPhim = g.Key.MaPhim,
                    TenPhim = g.Key.TenPhim,
                    SoVe = g.Count()
                })
                .OrderByDescending(x => x.SoVe)
                .Take(10)
                .ToListAsync();

            return Ok(new
            {
                totalBookings,
                totalRevenue,
                topMovies
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi: " + ex.Message });
        }
    }

    [HttpDelete("CancelBooking")]
    public async Task<IActionResult> CancelBooking([FromBody] CancelBookingRequest request)
    {
        try
        {
            if (!IsAdmin())
                return Forbid("Bạn không có quyền truy cập tài nguyên này");

            var booking = await _dbContext.DatVes.FirstOrDefaultAsync(d =>
                d.TaiKhoan == request.TaiKhoan &&
                d.MaLichChieu == request.MaLichChieu &&
                d.MaGhe == request.MaGhe);

            if (booking == null)
                return NotFound(new { message = "Đặt vé không tồn tại" });

            _dbContext.DatVes.Remove(booking);
            await _dbContext.SaveChangesAsync();

            return Ok(new { message = "Hủy đặt vé thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi: " + ex.Message });
        }
    }
}

public class CancelBookingRequest
{
    public int TaiKhoan { get; set; }
    public int MaLichChieu { get; set; }
    public int MaGhe { get; set; }
}
