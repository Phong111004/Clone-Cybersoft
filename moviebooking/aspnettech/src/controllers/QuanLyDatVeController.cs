using aspnettech.src.config;
using aspnettech.src.entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace aspnettech.src.controllers;

[ApiController]
[Route("api/[controller]")]
public class QuanLyDatVeController : ControllerBase
{
    private readonly AppDbContext _dbContext;

    public QuanLyDatVeController(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    [HttpGet("GetDatVe")]
    public async Task<IActionResult> GetDatVe()
    {
        try
        {
            var datVes = await _dbContext.DatVes
                .Include(d => d.NguoiDung)
                .Include(d => d.Ghe)
                .Include(d => d.LichChieu)
                .Select(d => new
                {
                    d.TaiKhoan,
                    d.MaLichChieu,
                    d.MaGhe,
                    NguoiDung = new { d.NguoiDung.Email },
                    Ghe = new { d.Ghe.TenGhe },
                    LichChieu = new { d.LichChieu.NgayGioChieu }
                })
                .ToListAsync();

            return Ok(datVes);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy danh sách đặt vé: " + ex.Message });
        }
    }

    [Authorize]
    [HttpGet("GetDatVeByTaiKhoan")]
    public async Task<IActionResult> GetDatVeByTaiKhoan()
    {
        try
        {
            var taiKhoan = int.Parse(User.FindFirst("UserId")?.Value ?? "0");
            
            var datVes = await _dbContext.DatVes
                .Where(d => d.TaiKhoan == taiKhoan)
                .Include(d => d.Ghe)
                .Include(d => d.LichChieu)
                    .ThenInclude(l => l.Phim)
                .Include(d => d.LichChieu)
                    .ThenInclude(l => l.RapPhim)
                .Select(d => new
                {
                    d.TaiKhoan,
                    d.MaLichChieu,
                    d.MaGhe,
                    Ghe = new
                    {
                        d.Ghe.TenGhe,
                        d.Ghe.LoaiGhe
                    },
                    LichChieu = new
                    {
                        d.LichChieu.NgayGioChieu,
                        d.LichChieu.GiaVe,
                        Phim = new
                        {
                            d.LichChieu.Phim.TenPhim
                        },
                        RapPhim = new
                        {
                            d.LichChieu.RapPhim.TenRap
                        }
                    }
                })
                .ToListAsync();

            return Ok(datVes);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy danh sách đặt vé của người dùng: " + ex.Message });
        }
    }

    [Authorize]
    [HttpPost("DatVe")]
    public async Task<IActionResult> DatVe([FromBody] CreateDatVeRequest request)
    {
        try
        {
            var taiKhoan = int.Parse(User.FindFirst("UserId")?.Value ?? "0");

            // Validate ghế exists
            var ghe = await _dbContext.Ghes.FirstOrDefaultAsync(g => g.MaGhe == request.MaGhe);
            if (ghe == null)
                return BadRequest(new { message = "Ghế không tồn tại" });

            // Validate lịch chiếu exists
            var lichChieu = await _dbContext.LichChieus.FirstOrDefaultAsync(l => l.MaLichChieu == request.MaLichChieu);
            if (lichChieu == null)
                return BadRequest(new { message = "Lịch chiếu không tồn tại" });

            // Check if seat is already booked for this showtime
            var existingBooking = await _dbContext.DatVes
                .FirstOrDefaultAsync(d => d.MaGhe == request.MaGhe && d.MaLichChieu == request.MaLichChieu);
            
            if (existingBooking != null)
                return BadRequest(new { message = "Ghế này đã được đặt cho suất chiếu này" });

            // Use raw SQL to bypass EF Core composite PK/FK tracking issue
            await _dbContext.Database.ExecuteSqlRawAsync(
                "INSERT INTO DatVes (TaiKhoan, MaLichChieu, MaGhe) VALUES ({0}, {1}, {2})",
                taiKhoan, request.MaLichChieu, request.MaGhe);

            return Ok(new { message = "Đặt vé thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi đặt vé: " + ex.Message });
        }
    }

    [Authorize]
    [HttpDelete("XoaDatVe")]
    public async Task<IActionResult> XoaDatVe([FromBody] CancelDatVeRequest request)
    {
        try
        {
            var taiKhoan = int.Parse(User.FindFirst("UserId")?.Value ?? "0");

            var datVe = await _dbContext.DatVes
                .FirstOrDefaultAsync(d => d.TaiKhoan == taiKhoan && 
                                        d.MaGhe == request.MaGhe && 
                                        d.MaLichChieu == request.MaLichChieu);

            if (datVe == null)
                return NotFound(new { message = "Đặt vé không tồn tại" });

            _dbContext.DatVes.Remove(datVe);
            await _dbContext.SaveChangesAsync();

            return Ok(new { message = "Xóa đặt vé thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi xóa đặt vé: " + ex.Message });
        }
    }
}

public class CreateDatVeRequest
{
    public int MaGhe { get; set; }
    public int MaLichChieu { get; set; }
}

public class CancelDatVeRequest
{
    public int MaGhe { get; set; }
    public int MaLichChieu { get; set; }
}
