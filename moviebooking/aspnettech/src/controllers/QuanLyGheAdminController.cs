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
public class QuanLyGheAdminController : ControllerBase
{
    private readonly AppDbContext _dbContext;

    public QuanLyGheAdminController(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    private bool IsAdmin()
    {
        var roleClaim = User.FindFirst(ClaimTypes.Role);
        return roleClaim?.Value == "Admin";
    }

    [HttpGet("GetGheByRap/{maRap}")]
    public async Task<IActionResult> GetGheByRap(int maRap)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var ghes = await _dbContext.Ghes
                .Where(g => g.MaRap == maRap)
                .Select(g => new { g.MaGhe, g.TenGhe, g.LoaiGhe, g.MaRap })
                .OrderBy(g => g.TenGhe)
                .ToListAsync();

            return Ok(ghes);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    [HttpPost("CreateGhe")]
    public async Task<IActionResult> CreateGhe([FromBody] GheRequest request)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var entity = new Ghe
            {
                TenGhe = request.TenGhe,
                LoaiGhe = request.LoaiGhe,
                MaRap = request.MaRap
            };

            _dbContext.Ghes.Add(entity);
            await _dbContext.SaveChangesAsync();

            return Ok(new { message = "Tạo ghế thành công", id = entity.MaGhe });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    [HttpPost("BulkCreateGhe")]
    public async Task<IActionResult> BulkCreateGhe([FromBody] BulkGheRequest request)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var rapExists = await _dbContext.RapPhims.AnyAsync(r => r.MaRap == request.MaRap);
            if (!rapExists) return BadRequest(new { message = "Rạp phim không tồn tại" });

            // Remove existing seats for this room first
            var existing = await _dbContext.Ghes.Where(g => g.MaRap == request.MaRap).ToListAsync();
            if (existing.Any())
            {
                var existingIds = existing.Select(g => g.MaGhe).ToList();
                var hasBookings = await _dbContext.DatVes.AnyAsync(d => existingIds.Contains(d.MaGhe));
                if (hasBookings)
                {
                    return BadRequest(new { message = "Không thể tạo lại lưới ghế vì rạp này đã có vé được đặt." });
                }
                _dbContext.Ghes.RemoveRange(existing);
            }

            // Generate seats: A1, A2... rows × cols
            var seats = new List<Ghe>();
            string[] rowLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".Select(c => c.ToString()).ToArray();

            for (int row = 0; row < request.SoHang; row++)
            {
                for (int col = 1; col <= request.SoCot; col++)
                {
                    seats.Add(new Ghe
                    {
                        TenGhe = $"{rowLetters[row]}{col}",
                        LoaiGhe = request.LoaiGhe,
                        MaRap = request.MaRap
                    });
                }
            }

            await _dbContext.Ghes.AddRangeAsync(seats);
            await _dbContext.SaveChangesAsync();

            return Ok(new { message = $"Tạo thành công {seats.Count} ghế", count = seats.Count });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    [HttpPut("UpdateGhe/{id}")]
    public async Task<IActionResult> UpdateGhe(int id, [FromBody] GheRequest request)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var entity = await _dbContext.Ghes.FindAsync(id);
            if (entity == null) return NotFound(new { message = "Không tìm thấy ghế" });

            entity.TenGhe = request.TenGhe;
            entity.LoaiGhe = request.LoaiGhe;

            await _dbContext.SaveChangesAsync();
            return Ok(new { message = "Cập nhật thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }

    [HttpDelete("DeleteGhe/{id}")]
    public async Task<IActionResult> DeleteGhe(int id)
    {
        try
        {
            if (!IsAdmin()) return Forbid();

            var entity = await _dbContext.Ghes.FindAsync(id);
            if (entity == null) return NotFound(new { message = "Không tìm thấy ghế" });

            var hasBooking = await _dbContext.DatVes.AnyAsync(d => d.MaGhe == id);
            if (hasBooking) return BadRequest(new { message = "Không thể xóa ghế đã có người đặt." });

            _dbContext.Ghes.Remove(entity);
            await _dbContext.SaveChangesAsync();
            return Ok(new { message = "Xóa thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = ex.Message });
        }
    }
}

public class GheRequest
{
    public string TenGhe { get; set; }
    public string LoaiGhe { get; set; }
    public int MaRap { get; set; }
}

public class BulkGheRequest
{
    public int MaRap { get; set; }
    public int SoHang { get; set; }
    public int SoCot { get; set; }
    public string LoaiGhe { get; set; } = "Thuong";
}
