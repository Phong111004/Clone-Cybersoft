using aspnettech.src.config;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace aspnettech.src.controllers;

[ApiController]
[Route("api/[controller]")]
public class QuanLyGheController : ControllerBase
{
    private readonly AppDbContext _dbContext;

    public QuanLyGheController(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    [HttpGet("GetGhe")]
    public async Task<IActionResult> GetGhe()
    {
        try
        {
            var ghes = await _dbContext.Ghes
                .Include(g => g.RapPhim)
                .Select(g => new
                {
                    g.MaGhe,
                    g.MaRap,
                    g.TenGhe,
                    g.LoaiGhe
                })
                .ToListAsync();

            return Ok(ghes);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy danh sách ghế: " + ex.Message });
        }
    }

    [HttpGet("GetGhe/{id}")]
    public async Task<IActionResult> GetGheById(int id)
    {
        try
        {
            var ghe = await _dbContext.Ghes
                .FirstOrDefaultAsync(g => g.MaGhe == id);

            if (ghe == null)
                return NotFound(new { message = "Ghế không tồn tại" });

            return Ok(new
            {
                ghe.MaGhe,
                ghe.MaRap,
                ghe.TenGhe,
                ghe.LoaiGhe
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy thông tin ghế: " + ex.Message });
        }
    }

    [HttpGet("GetGheByLichChieu/{maLichChieu}")]
    public async Task<IActionResult> GetGheByLichChieu(int maLichChieu)
    {
        try
        {
            // Get the showtime to find the theater (MaRap)
            var lichChieu = await _dbContext.LichChieus.FirstOrDefaultAsync(l => l.MaLichChieu == maLichChieu);
            if (lichChieu == null)
                return NotFound(new { message = "Lịch chiếu không tồn tại" });

            // Get booked seats for this showtime
            var bookedSeatIds = await _dbContext.DatVes
                .Where(d => d.MaLichChieu == maLichChieu)
                .Select(d => d.MaGhe)
                .ToListAsync();

            var ghes = await _dbContext.Ghes
                .Where(g => g.MaRap == lichChieu.MaRap)
                .Select(g => new
                {
                    g.MaGhe,
                    g.MaRap,
                    g.TenGhe,
                    g.LoaiGhe,
                    TrangThaiGhe = bookedSeatIds.Contains(g.MaGhe) ? "Đã đặt" : "Trống"
                })
                .ToListAsync();

            return Ok(ghes);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy ghế theo lịch chiếu: " + ex.Message });
        }
    }

}

public class UpdateGheStatusRequest
{
    public string TrangThaiGhe { get; set; }
}
