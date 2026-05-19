using aspnettech.src.config;
using aspnettech.src.entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace aspnettech.src.controllers;

[ApiController]
[Route("api/[controller]")]
public class QuanLyPhimController : ControllerBase
{
    private readonly AppDbContext _dbContext;

    public QuanLyPhimController(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    [HttpGet("GetPhim")]
    public async Task<IActionResult> GetPhim()
    {
        try
        {
            var phims = await _dbContext.Phims
                .Select(p => new
                {
                    p.MaPhim,
                    p.TenPhim,
                    p.HinhAnh,
                    p.MoTa,
                    p.NgayKhoiChieu,
                    p.DanhGia,
                    p.Hot,
                    p.DangChieu,
                    p.SapChieu
                })
                .ToListAsync();

            return Ok(phims);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy danh sách phim: " + ex.Message });
        }
    }

    [HttpGet("GetPhim/{id}")]
    public async Task<IActionResult> GetPhimById(int id)
    {
        try
        {
            var phim = await _dbContext.Phims
                .FirstOrDefaultAsync(p => p.MaPhim == id);

            if (phim == null)
                return NotFound(new { message = "Phim không tồn tại" });

            return Ok(new
            {
                phim.MaPhim,
                phim.TenPhim,
                phim.HinhAnh,
                phim.MoTa,
                phim.NgayKhoiChieu,
                phim.DanhGia,
                phim.Hot,
                phim.DangChieu,
                phim.SapChieu
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy thông tin phim: " + ex.Message });
        }
    }

    [HttpGet("GetPhimByName")]
    public async Task<IActionResult> GetPhimByName([FromQuery] string tenPhim)
    {
        try
        {
            var phims = await _dbContext.Phims
                .Where(p => p.TenPhim.Contains(tenPhim))
                .Select(p => new
                {
                    p.MaPhim,
                    p.TenPhim,
                    p.HinhAnh,
                    p.MoTa,
                    p.NgayKhoiChieu,
                    p.DanhGia
                })
                .ToListAsync();

            return Ok(phims);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi tìm kiếm phim: " + ex.Message });
        }
    }

    [HttpGet("GetPhimHot")]
    public async Task<IActionResult> GetPhimHot()
    {
        try
        {
            var phimHot = await _dbContext.Phims
                .Where(p => p.Hot == true)
                .Select(p => new
                {
                    p.MaPhim,
                    p.TenPhim,
                    p.HinhAnh,
                    p.MoTa,
                    p.NgayKhoiChieu,
                    p.DanhGia
                })
                .ToListAsync();

            return Ok(phimHot);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy phim hot: " + ex.Message });
        }
    }

    [HttpGet("GetPhimSapChieu")]
    public async Task<IActionResult> GetPhimSapChieu()
    {
        try
        {
            var phimSapChieu = await _dbContext.Phims
                .Where(p => p.SapChieu == true)
                .Select(p => new
                {
                    p.MaPhim,
                    p.TenPhim,
                    p.HinhAnh,
                    p.MoTa,
                    p.NgayKhoiChieu,
                    p.DanhGia
                })
                .ToListAsync();

            return Ok(phimSapChieu);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy phim sắp chiếu: " + ex.Message });
        }
    }
}
