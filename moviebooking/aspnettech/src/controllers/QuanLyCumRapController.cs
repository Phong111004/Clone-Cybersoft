using aspnettech.src.config;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace aspnettech.src.controllers;

[ApiController]
[Route("api/[controller]")]
public class QuanLyCumRapController : ControllerBase
{
    private readonly AppDbContext _dbContext;

    public QuanLyCumRapController(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    [HttpGet("GetCumRap")]
    public async Task<IActionResult> GetCumRap()
    {
        try
        {
            var cumRaps = await _dbContext.CumRaps
                .Include(c => c.HeThongRap)
                .Select(c => new
                {
                    c.MaCumRap,
                    c.MaHeThongRap,
                    c.TenCumRap,
                    c.DiaChi,
                    HeThongRap = new { c.HeThongRap.TenHeThongRap }
                })
                .ToListAsync();

            return Ok(cumRaps);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy cụm rạp: " + ex.Message });
        }
    }

    [HttpGet("GetCumRap/{id}")]
    public async Task<IActionResult> GetCumRapById(int id)
    {
        try
        {
            var cumRap = await _dbContext.CumRaps
                .Include(c => c.HeThongRap)
                .FirstOrDefaultAsync(c => c.MaCumRap == id);

            if (cumRap == null)
                return NotFound(new { message = "Cụm rạp không tồn tại" });

            return Ok(new
            {
                cumRap.MaCumRap,
                cumRap.MaHeThongRap,
                cumRap.TenCumRap,
                cumRap.DiaChi,
                HeThongRap = new { cumRap.HeThongRap.TenHeThongRap }
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy thông tin cụm rạp: " + ex.Message });
        }
    }

    [HttpGet("GetCumRapByHeThongRap/{maHeThongRap}")]
    public async Task<IActionResult> GetCumRapByHeThongRap(int maHeThongRap)
    {
        try
        {
            var cumRaps = await _dbContext.CumRaps
                .Where(c => c.MaHeThongRap == maHeThongRap)
                .Select(c => new
                {
                    c.MaCumRap,
                    c.MaHeThongRap,
                    c.TenCumRap,
                    c.DiaChi
                })
                .ToListAsync();

            return Ok(cumRaps);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy cụm rạp theo hệ thống: " + ex.Message });
        }
    }
}
