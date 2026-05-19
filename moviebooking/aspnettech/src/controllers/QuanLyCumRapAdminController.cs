using aspnettech.src.config;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace aspnettech.src.controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class QuanLyCumRapAdminController : ControllerBase
{
    private readonly AppDbContext _dbContext;

    public QuanLyCumRapAdminController(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    private bool IsAdmin()
    {
        var roleClaim = User.FindFirst(ClaimTypes.Role);
        return roleClaim?.Value == "Admin";
    }

    [HttpPost("CreateCumRap")]
    public async Task<IActionResult> CreateCumRap([FromBody] CumRapRequest request)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var chainExists = await _dbContext.HeThongRaps.AnyAsync(h => h.MaHeThongRap == request.MaHeThongRap);
            if (!chainExists) return BadRequest(new { message = "Hệ thống rạp không tồn tại" });

            var entity = new aspnettech.src.entities.CumRap
            {
                TenCumRap = request.TenCumRap,
                DiaChi = request.DiaChi,
                MaHeThongRap = request.MaHeThongRap
            };

            _dbContext.CumRaps.Add(entity);
            await _dbContext.SaveChangesAsync();

            return Ok(new { message = "Tạo cụm rạp thành công", id = entity.MaCumRap });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    [HttpPut("UpdateCumRap/{id}")]
    public async Task<IActionResult> UpdateCumRap(int id, [FromBody] CumRapRequest request)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var entity = await _dbContext.CumRaps.FindAsync(id);
            if (entity == null) return NotFound(new { message = "Không tìm thấy cụm rạp" });

            entity.TenCumRap = request.TenCumRap;
            entity.DiaChi = request.DiaChi;
            entity.MaHeThongRap = request.MaHeThongRap;

            await _dbContext.SaveChangesAsync();
            return Ok(new { message = "Cập nhật thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    [HttpDelete("DeleteCumRap/{id}")]
    public async Task<IActionResult> DeleteCumRap(int id)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var entity = await _dbContext.CumRaps.FindAsync(id);
            if (entity == null) return NotFound(new { message = "Không tìm thấy cụm rạp" });

            _dbContext.CumRaps.Remove(entity);
            await _dbContext.SaveChangesAsync();
            return Ok(new { message = "Xóa thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }
}

public class CumRapRequest
{
    public string TenCumRap { get; set; }
    public string DiaChi { get; set; }
    public int MaHeThongRap { get; set; }
}
