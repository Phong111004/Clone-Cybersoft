using aspnettech.src.config;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace aspnettech.src.controllers;

[ApiController]
[Route("api/[controller]")]
public class QuanLyHeThongRapController : ControllerBase
{
    private readonly AppDbContext _dbContext;

    public QuanLyHeThongRapController(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    [HttpGet("GetHeThongRap")]
    public async Task<IActionResult> GetHeThongRap()
    {
        try
        {
            var heThongRaps = await _dbContext.HeThongRaps
                .Select(h => new
                {
                    h.MaHeThongRap,
                    h.TenHeThongRap,
                    h.Logo
                })
                .ToListAsync();

            return Ok(heThongRaps);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy hệ thống rạp: " + ex.Message });
        }
    }

    [HttpGet("GetHeThongRap/{id}")]
    public async Task<IActionResult> GetHeThongRapById(int id)
    {
        try
        {
            var heThongRap = await _dbContext.HeThongRaps
                .FirstOrDefaultAsync(h => h.MaHeThongRap == id);

            if (heThongRap == null)
                return NotFound(new { message = "Hệ thống rạp không tồn tại" });

            return Ok(new
            {
                heThongRap.MaHeThongRap,
                heThongRap.TenHeThongRap,
                heThongRap.Logo
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy thông tin hệ thống rạp: " + ex.Message });
        }
    }
}
