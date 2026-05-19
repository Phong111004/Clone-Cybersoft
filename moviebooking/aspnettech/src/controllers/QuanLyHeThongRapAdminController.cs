using aspnettech.src.config;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace aspnettech.src.controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class QuanLyHeThongRapAdminController : ControllerBase
{
    private readonly AppDbContext _dbContext;

    public QuanLyHeThongRapAdminController(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    private bool IsAdmin()
    {
        var roleClaim = User.FindFirst(ClaimTypes.Role);
        return roleClaim?.Value == "Admin";
    }

    [HttpPost("CreateHeThongRap")]
    public async Task<IActionResult> CreateHeThongRap([FromBody] HeThongRapRequest request)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var entity = new aspnettech.src.entities.HeThongRap
            {
                TenHeThongRap = request.TenHeThongRap,
                Logo = request.Logo ?? ""
            };

            _dbContext.HeThongRaps.Add(entity);
            await _dbContext.SaveChangesAsync();

            return Ok(new { message = "Tạo hệ thống rạp thành công", id = entity.MaHeThongRap });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    [HttpPut("UpdateHeThongRap/{id}")]
    public async Task<IActionResult> UpdateHeThongRap(int id, [FromBody] HeThongRapRequest request)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var entity = await _dbContext.HeThongRaps.FindAsync(id);
            if (entity == null) return NotFound(new { message = "Không tìm thấy hệ thống rạp" });

            entity.TenHeThongRap = request.TenHeThongRap;
            if (request.Logo != null) entity.Logo = request.Logo;

            await _dbContext.SaveChangesAsync();
            return Ok(new { message = "Cập nhật thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    [HttpDelete("DeleteHeThongRap/{id}")]
    public async Task<IActionResult> DeleteHeThongRap(int id)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var entity = await _dbContext.HeThongRaps.FindAsync(id);
            if (entity == null) return NotFound(new { message = "Không tìm thấy hệ thống rạp" });

            _dbContext.HeThongRaps.Remove(entity);
            await _dbContext.SaveChangesAsync();
            return Ok(new { message = "Xóa thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }
}

public class HeThongRapRequest
{
    public string TenHeThongRap { get; set; }
    public string? Logo { get; set; }
}
