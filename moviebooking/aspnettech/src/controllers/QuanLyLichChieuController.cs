using aspnettech.src.config;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace aspnettech.src.controllers;

[ApiController]
[Route("api/[controller]")]
public class QuanLyLichChieuController : ControllerBase
{
    private readonly AppDbContext _dbContext;

    public QuanLyLichChieuController(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    [HttpGet("GetLichChieu")]
    public async Task<IActionResult> GetLichChieu()
    {
        try
        {
            var lichChieus = await _dbContext.LichChieus
                .Include(l => l.RapPhim)
                .Include(l => l.Phim)
                .Select(l => new
                {
                    l.MaLichChieu,
                    l.MaPhim,
                    l.MaRap,
                    l.NgayGioChieu,
                    l.GiaVe,
                    Phim = new { l.Phim.TenPhim },
                    RapPhim = new { l.RapPhim.TenRap }
                })
                .ToListAsync();

            return Ok(lichChieus);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy lịch chiếu: " + ex.Message });
        }
    }

    [HttpGet("GetLichChieu/{id}")]
    public async Task<IActionResult> GetLichChieuById(int id)
    {
        try
        {
            var lichChieu = await _dbContext.LichChieus
                .Include(l => l.RapPhim)
                .Include(l => l.Phim)
                .FirstOrDefaultAsync(l => l.MaLichChieu == id);

            if (lichChieu == null)
                return NotFound(new { message = "Lịch chiếu không tồn tại" });

            return Ok(new
            {
                lichChieu.MaLichChieu,
                lichChieu.MaPhim,
                lichChieu.MaRap,
                lichChieu.NgayGioChieu,
                lichChieu.GiaVe,
                Phim = new { lichChieu.Phim.TenPhim },
                RapPhim = new { lichChieu.RapPhim.TenRap }
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy thông tin lịch chiếu: " + ex.Message });
        }
    }

    [HttpGet("GetLichChieuByPhim/{maPhim}")]
    public async Task<IActionResult> GetLichChieuByPhim(int maPhim)
    {
        try
        {
            var lichChieus = await _dbContext.LichChieus
                .Where(l => l.MaPhim == maPhim)
                .Include(l => l.RapPhim)
                .Select(l => new
                {
                    l.MaLichChieu,
                    l.MaPhim,
                    l.MaRap,
                    l.NgayGioChieu,
                    l.GiaVe,
                    RapPhim = new { l.RapPhim.TenRap }
                })
                .ToListAsync();

            return Ok(lichChieus);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy lịch chiếu theo phim: " + ex.Message });
        }
    }

    [HttpGet("GetLichChieuByCumRap/{maCumRap}")]
    public async Task<IActionResult> GetLichChieuByCumRap(int maCumRap)
    {
        try
        {
            var lichChieus = await _dbContext.LichChieus
                .Where(l => l.RapPhim.MaCumRap == maCumRap)
                .Include(l => l.RapPhim)
                .Include(l => l.Phim)
                .Select(l => new
                {
                    l.MaLichChieu,
                    l.MaPhim,
                    l.MaRap,
                    l.NgayGioChieu,
                    l.GiaVe,
                    Phim = new { l.Phim.TenPhim },
                    RapPhim = new { l.RapPhim.TenRap }
                })
                .ToListAsync();

            return Ok(lichChieus);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy lịch chiếu theo cụm rạp: " + ex.Message });
        }
    }

    [HttpGet("GetLichChieuByPhimAndCumRap")]
    public async Task<IActionResult> GetLichChieuByPhimAndCumRap([FromQuery] int maPhim, [FromQuery] int maCumRap)
    {
        try
        {
            var lichChieus = await _dbContext.LichChieus
                .Where(l => l.MaPhim == maPhim && l.RapPhim.MaCumRap == maCumRap)
                .Include(l => l.RapPhim)
                .Select(l => new
                {
                    l.MaLichChieu,
                    l.MaPhim,
                    l.MaRap,
                    l.NgayGioChieu,
                    l.GiaVe,
                    RapPhim = new { l.RapPhim.TenRap }
                })
                .ToListAsync();

            return Ok(lichChieus);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy lịch chiếu theo phim và cụm rạp: " + ex.Message });
        }
    }
}
