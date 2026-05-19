using aspnettech.src.config;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace aspnettech.src.controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class QuanLyRapPhimAdminController : ControllerBase
{
    private readonly AppDbContext _dbContext;

    public QuanLyRapPhimAdminController(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    private bool IsAdmin()
    {
        var roleClaim = User.FindFirst(ClaimTypes.Role);
        return roleClaim?.Value == "Admin";
    }

    [HttpGet("GetAllRapPhim")]
    public async Task<IActionResult> GetAllRapPhim()
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var raps = await _dbContext.RapPhims
                .Include(r => r.CumRap)
                    .ThenInclude(c => c.HeThongRap)
                .Select(r => new
                {
                    r.MaRap,
                    r.TenRap,
                    r.MaCumRap,
                    TenCumRap = r.CumRap.TenCumRap,
                    TenHeThongRap = r.CumRap.HeThongRap.TenHeThongRap,
                    SoGhe = _dbContext.Ghes.Count(g => g.MaRap == r.MaRap)
                })
                .ToListAsync();

            return Ok(raps);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    [HttpGet("GetRapPhimByCumRap/{maCumRap}")]
    public async Task<IActionResult> GetRapPhimByCumRap(int maCumRap)
    {
        try
        {
            var raps = await _dbContext.RapPhims
                .Where(r => r.MaCumRap == maCumRap)
                .Select(r => new { r.MaRap, r.TenRap, r.MaCumRap })
                .ToListAsync();

            return Ok(raps);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    [HttpPost("CreateRapPhim")]
    public async Task<IActionResult> CreateRapPhim([FromBody] RapPhimRequest request)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var branchExists = await _dbContext.CumRaps.AnyAsync(c => c.MaCumRap == request.MaCumRap);
            if (!branchExists) return BadRequest(new { message = "Cụm rạp không tồn tại" });

            var entity = new aspnettech.src.entities.RapPhim
            {
                TenRap = request.TenRap,
                MaCumRap = request.MaCumRap
            };

            _dbContext.RapPhims.Add(entity);
            await _dbContext.SaveChangesAsync();

            return Ok(new { message = "Tạo rạp phim thành công", id = entity.MaRap });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    [HttpPut("UpdateRapPhim/{id}")]
    public async Task<IActionResult> UpdateRapPhim(int id, [FromBody] RapPhimRequest request)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var entity = await _dbContext.RapPhims.FindAsync(id);
            if (entity == null) return NotFound(new { message = "Không tìm thấy rạp phim" });

            entity.TenRap = request.TenRap;
            entity.MaCumRap = request.MaCumRap;

            await _dbContext.SaveChangesAsync();
            return Ok(new { message = "Cập nhật thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    [HttpDelete("DeleteRapPhim/{id}")]
    public async Task<IActionResult> DeleteRapPhim(int id)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var entity = await _dbContext.RapPhims.FindAsync(id);
            if (entity == null) return NotFound(new { message = "Không tìm thấy rạp phim" });

            _dbContext.RapPhims.Remove(entity);
            await _dbContext.SaveChangesAsync();
            return Ok(new { message = "Xóa thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }
}

public class RapPhimRequest
{
    public string TenRap { get; set; }
    public int MaCumRap { get; set; }
}
