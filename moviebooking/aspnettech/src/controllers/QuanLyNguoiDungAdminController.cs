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
public class QuanLyNguoiDungAdminController : ControllerBase
{
    private readonly AppDbContext _dbContext;

    public QuanLyNguoiDungAdminController(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    private bool IsAdmin()
    {
        var roleClaim = User.FindFirst(ClaimTypes.Role);
        return roleClaim?.Value == "Admin";
    }

    [HttpGet("GetAllUsers")]
    public async Task<IActionResult> GetAllUsers()
    {
        try
        {
            if (!IsAdmin())
                return Forbid("Bạn không có quyền truy cập tài nguyên này");

            var users = await _dbContext.NguoiDungs
                .Select(u => new
                {
                    u.TaiKhoan,
                    u.HoTen,
                    u.Email,
                    u.SoDt
                })
                .ToListAsync();

            return Ok(users);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi khi lấy danh sách người dùng: " + ex.Message });
        }
    }

    [HttpGet("GetUser/{taiKhoan}")]
    public async Task<IActionResult> GetUser(int taiKhoan)
    {
        try
        {
            if (!IsAdmin())
                return Forbid("Bạn không có quyền truy cập tài nguyên này");

            var user = await _dbContext.NguoiDungs
                .Where(u => u.TaiKhoan == taiKhoan)
                .Select(u => new
                {
                    u.TaiKhoan,
                    u.HoTen,
                    u.Email,
                    u.SoDt
                })
                .FirstOrDefaultAsync();

            if (user == null)
                return NotFound(new { message = "Người dùng không tồn tại" });

            return Ok(user);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi: " + ex.Message });
        }
    }

    [HttpPut("UpdateUser/{taiKhoan}")]
    public async Task<IActionResult> UpdateUser(int taiKhoan, [FromBody] UpdateUserRequest request)
    {
        try
        {
            if (!IsAdmin())
                return Forbid("Bạn không có quyền truy cập tài nguyên này");

            var user = await _dbContext.NguoiDungs.FirstOrDefaultAsync(u => u.TaiKhoan == taiKhoan);
            if (user == null)
                return NotFound(new { message = "Người dùng không tồn tại" });

            if (!string.IsNullOrEmpty(request.HoTen))
                user.HoTen = request.HoTen;

            if (!string.IsNullOrEmpty(request.Email))
                user.Email = request.Email;

            if (!string.IsNullOrEmpty(request.SoDt))
                user.SoDt = request.SoDt;

            await _dbContext.SaveChangesAsync();

            return Ok(new { message = "Cập nhật người dùng thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi cập nhật: " + ex.Message });
        }
    }

    [HttpDelete("DeleteUser/{taiKhoan}")]
    public async Task<IActionResult> DeleteUser(int taiKhoan)
    {
        try
        {
            if (!IsAdmin())
                return Forbid("Bạn không có quyền truy cập tài nguyên này");

            var user = await _dbContext.NguoiDungs.FirstOrDefaultAsync(u => u.TaiKhoan == taiKhoan);
            if (user == null)
                return NotFound(new { message = "Người dùng không tồn tại" });

            _dbContext.NguoiDungs.Remove(user);
            await _dbContext.SaveChangesAsync();

            return Ok(new { message = "Xóa người dùng thành công" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi xóa: " + ex.Message });
        }
    }

    [HttpPost("SearchUsers")]
    public async Task<IActionResult> SearchUsers([FromBody] SearchUserRequest request)
    {
        try
        {
            if (!IsAdmin())
                return Forbid("Bạn không có quyền truy cập tài nguyên này");

            var query = _dbContext.NguoiDungs.AsQueryable();

            if (!string.IsNullOrEmpty(request.HoTen))
                query = query.Where(u => u.HoTen.Contains(request.HoTen));

            if (!string.IsNullOrEmpty(request.Email))
                query = query.Where(u => u.Email.Contains(request.Email));

            var users = await query
                .Select(u => new
                {
                    u.TaiKhoan,
                    u.HoTen,
                    u.Email,
                    u.SoDt,
                    
                })
                .ToListAsync();

            return Ok(users);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Lỗi tìm kiếm: " + ex.Message });
        }
    }
}

public class UpdateUserRequest
{
    public string HoTen { get; set; }
    public string Email { get; set; }
    public string SoDt { get; set; }
}

public class SearchUserRequest
{
    public string HoTen { get; set; }
    public string Email { get; set; }
}
