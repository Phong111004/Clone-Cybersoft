using aspnettech.src.config;
using aspnettech.src.entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace aspnettech.src.controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class QuanLyPhimAdminController : ControllerBase
{
    private readonly AppDbContext _dbContext;

    public QuanLyPhimAdminController(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    private bool IsAdmin()
    {
        var roleClaim = User.FindFirst(System.Security.Claims.ClaimTypes.Role);
        return roleClaim?.Value == "Admin";
    }

    [HttpPost("CreateMovie")]
    public async Task<IActionResult> CreateMovie([FromBody] CreateMovieRequest request)
    {
        try
        {
            if (!IsAdmin())
                return Forbid("Bạn không có quyền truy cập tài nguyên này");

            if (string.IsNullOrEmpty(request.TenPhim))
                return BadRequest(new { message = "Tên phim không được để trống" });

            var phim = new Phim
            {
                TenPhim = request.TenPhim,
                HinhAnh = request.HinhAnh,
                MoTa = request.MoTa,
                Trailer = request.YoutubeLink,
                NgayKhoiChieu = request.NgayKhoiChieu,
                DanhGia = request.DanhGia ?? 8,
                Hot = request.Hot ?? false,
                DangChieu = request.DangChieu ?? false,
                SapChieu = request.SapChieu ?? false
            };

            _dbContext.Phims.Add(phim);
            await _dbContext.SaveChangesAsync();

            return Ok(new { message = "Tạo phim thành công", maPhim = phim.MaPhim });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi tạo phim: " + ex.Message });
        }
    }

    [HttpPut("UpdateMovie/{id}")]
    public async Task<IActionResult> UpdateMovie(int id, [FromBody] UpdateMovieRequest request)
    {
        try
        {
            if (!IsAdmin())
                return Forbid("Bạn không có quyền truy cập tài nguyên này");

            var phim = await _dbContext.Phims.FirstOrDefaultAsync(p => p.MaPhim == id);
            if (phim == null)
                return NotFound(new { message = "Phim không tồn tại" });

            if (!string.IsNullOrEmpty(request.TenPhim))
                phim.TenPhim = request.TenPhim;

            if (!string.IsNullOrEmpty(request.HinhAnh))
                phim.HinhAnh = request.HinhAnh;

            if (!string.IsNullOrEmpty(request.MoTa))
                phim.MoTa = request.MoTa;

            if (!string.IsNullOrEmpty(request.YoutubeLink))
                phim.Trailer = request.YoutubeLink;

            if (request.NgayKhoiChieu.HasValue)
                phim.NgayKhoiChieu = request.NgayKhoiChieu.Value;

            if (request.DanhGia.HasValue)
                phim.DanhGia = request.DanhGia.Value;

            if (request.Hot.HasValue)
                phim.Hot = request.Hot.Value;

            if (request.DangChieu.HasValue)
                phim.DangChieu = request.DangChieu.Value;

            if (request.SapChieu.HasValue)
                phim.SapChieu = request.SapChieu.Value;

            await _dbContext.SaveChangesAsync();

            return Ok(new { message = "Cập nhật phim thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi cập nhật: " + ex.Message });
        }
    }

    [HttpDelete("DeleteMovie/{id}")]
    public async Task<IActionResult> DeleteMovie(int id)
    {
        try
        {
            if (!IsAdmin())
                return Forbid("Bạn không có quyền truy cập tài nguyên này");

            var phim = await _dbContext.Phims.FirstOrDefaultAsync(p => p.MaPhim == id);
            if (phim == null)
                return NotFound(new { message = "Phim không tồn tại" });

            _dbContext.Phims.Remove(phim);
            await _dbContext.SaveChangesAsync();

            return Ok(new { message = "Xóa phim thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi xóa: " + ex.Message });
        }
    }

    [HttpGet("GetMovieForAdmin/{id}")]
    public async Task<IActionResult> GetMovieForAdmin(int id)
    {
        try
        {
            if (!IsAdmin())
                return Forbid("Bạn không có quyền truy cập tài nguyên này");

            var phim = await _dbContext.Phims
                .Where(p => p.MaPhim == id)
                .Select(p => new
                {
                    p.MaPhim,
                    p.TenPhim,
                    p.HinhAnh,
                    p.MoTa,
                    YoutubeLink = p.Trailer,
                    p.NgayKhoiChieu,
                    p.DanhGia,
                    p.Hot,
                    p.DangChieu,
                    p.SapChieu
                })
                .FirstOrDefaultAsync();

            if (phim == null)
                return NotFound(new { message = "Phim không tồn tại" });

            return Ok(phim);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi: " + ex.Message });
        }
    }

    [HttpGet("GetAllMoviesForAdmin")]
    public async Task<IActionResult> GetAllMoviesForAdmin()
    {
        try
        {
            if (!IsAdmin())
                return Forbid("Bạn không có quyền truy cập tài nguyên này");

            var phims = await _dbContext.Phims
                .Select(p => new
                {
                    p.MaPhim,
                    p.TenPhim,
                    p.HinhAnh,
                    p.MoTa,
                    YoutubeLink = p.Trailer,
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
            return StatusCode(500, new { message = "Lỗi: " + ex.Message });
        }
    }
}

public class CreateMovieRequest
{
    public string TenPhim { get; set; }
    public string HinhAnh { get; set; }
    public string MoTa { get; set; }
    public string YoutubeLink { get; set; }
    public DateTime NgayKhoiChieu { get; set; }
    public int? DanhGia { get; set; }
    public bool? Hot { get; set; }
    public bool? DangChieu { get; set; }
    public bool? SapChieu { get; set; }
}

public class UpdateMovieRequest
{
    public string TenPhim { get; set; }
    public string HinhAnh { get; set; }
    public string MoTa { get; set; }
    public string YoutubeLink { get; set; }
    public DateTime? NgayKhoiChieu { get; set; }
    public int? DanhGia { get; set; }
    public bool? Hot { get; set; }
    public bool? DangChieu { get; set; }
    public bool? SapChieu { get; set; }
}
