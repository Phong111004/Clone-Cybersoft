using aspnettech.src.config;
using aspnettech.src.entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace aspnettech.src.controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class QuanLyLichChieuAdminController : ControllerBase
{
    private readonly AppDbContext _dbContext;

    public QuanLyLichChieuAdminController(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    private bool IsAdmin()
    {
        var roleClaim = User.FindFirst(ClaimTypes.Role);
        return roleClaim?.Value == "Admin";
    }

    [HttpGet("GetAllLichChieu")]
    public async Task<IActionResult> GetAllLichChieu()
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var lichChieus = await _dbContext.LichChieus
                .Include(l => l.Phim)
                .Include(l => l.RapPhim)
                    .ThenInclude(r => r.CumRap)
                        .ThenInclude(c => c.HeThongRap)
                .Select(l => new
                {
                    l.MaLichChieu,
                    l.MaPhim,
                    TenPhim = l.Phim.TenPhim,
                    l.MaRap,
                    TenRap = l.RapPhim.TenRap,
                    TenCumRap = l.RapPhim.CumRap.TenCumRap,
                    TenHeThongRap = l.RapPhim.CumRap.HeThongRap.TenHeThongRap,
                    l.NgayGioChieu,
                    l.GiaVe
                })
                .OrderByDescending(l => l.NgayGioChieu)
                .ToListAsync();

            return Ok(lichChieus);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    [HttpPost("CreateLichChieu")]
    public async Task<IActionResult> CreateLichChieu([FromBody] LichChieuRequest request)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var phimExists = await _dbContext.Phims.AnyAsync(p => p.MaPhim == request.MaPhim);
            if (!phimExists) return BadRequest(new { message = "Phim không tồn tại" });

            var rapExists = await _dbContext.RapPhims.AnyAsync(r => r.MaRap == request.MaRap);
            if (!rapExists) return BadRequest(new { message = "Rạp phim không tồn tại" });

            var entity = new LichChieu
            {
                MaPhim = request.MaPhim,
                MaRap = request.MaRap,
                NgayGioChieu = request.NgayGioChieu,
                GiaVe = request.GiaVe
            };

            _dbContext.LichChieus.Add(entity);
            await _dbContext.SaveChangesAsync();

            return Ok(new { message = "Tạo lịch chiếu thành công", id = entity.MaLichChieu });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    [HttpPut("UpdateLichChieu/{id}")]
    public async Task<IActionResult> UpdateLichChieu(int id, [FromBody] LichChieuRequest request)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var entity = await _dbContext.LichChieus.FindAsync(id);
            if (entity == null) return NotFound(new { message = "Không tìm thấy lịch chiếu" });

            entity.MaPhim = request.MaPhim;
            entity.MaRap = request.MaRap;
            entity.NgayGioChieu = request.NgayGioChieu;
            entity.GiaVe = request.GiaVe;

            await _dbContext.SaveChangesAsync();
            return Ok(new { message = "Cập nhật thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    [HttpDelete("DeleteLichChieu/{id}")]
    public async Task<IActionResult> DeleteLichChieu(int id)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var entity = await _dbContext.LichChieus.FindAsync(id);
            if (entity == null) return NotFound(new { message = "Không tìm thấy lịch chiếu" });

            // Remove related bookings first
            var bookings = _dbContext.DatVes.Where(d => d.MaLichChieu == id);
            _dbContext.DatVes.RemoveRange(bookings);

            _dbContext.LichChieus.Remove(entity);
            await _dbContext.SaveChangesAsync();
            return Ok(new { message = "Xóa thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }
}

public class LichChieuRequest
{
    public int MaPhim { get; set; }
    public int MaRap { get; set; }
    public DateTime NgayGioChieu { get; set; }
    public int GiaVe { get; set; }
}
