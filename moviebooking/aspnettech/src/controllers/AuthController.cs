using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using aspnettech.src.services;
using aspnettech.src.dtos;

namespace aspnettech.src.controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class QuanLyNguoiDungController : ControllerBase
    {
        private readonly UserService _userService;
        private readonly IWebHostEnvironment _environment;

        public QuanLyNguoiDungController(UserService userService, IWebHostEnvironment environment)
        {
            _userService = userService;
            _environment = environment;
        }

        [HttpPost("DangKy")]
        public async Task<IActionResult> DangKy([FromBody] SignUpRequest request)
        {
            try
            {
                var (userId, email) = await _userService.RegisterAsync(request);
                return Ok(new 
                { 
                    message = "Registration successful. Please login to continue.",
                    userId = userId,
                    email = email
                });
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpPost("DangNhap")]
        public async Task<IActionResult> DangNhap([FromBody] LoginRequest request)
        {
            try
            {
                var (token, userId, email, role) = await _userService.LoginAsync(request);
                
                // Set httpOnly cookie (Secure only in production)
                Response.Cookies.Append("token", token, new Microsoft.AspNetCore.Http.CookieOptions
                {
                    HttpOnly = true,
                    Secure = !_environment.IsDevelopment(),
                    SameSite = Microsoft.AspNetCore.Http.SameSiteMode.Lax,
                    Expires = DateTime.UtcNow.AddHours(1)
                });
                
                return Ok(new 
                { 
                    message = "Login successful",
                    userId = userId,
                    email = email,
                    role = role
                });
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(new { message = ex.Message });
            }
        }

        [Authorize]
        [HttpGet("ThongTinTaiKhoan")]
        public async Task<IActionResult> ThongTinTaiKhoan()
        {
            try
            {
                var userId = User.FindFirst("UserId")?.Value;
                var userProfile = await _userService.GetUserProfileAsync(int.Parse(userId));
                return Ok(userProfile);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        [Authorize]
        [HttpDelete("XoaNguoiDung/{id}")]
        public async Task<IActionResult> XoaNguoiDung(int id)
        {
            try
            {
                await _userService.DeleteUserAsync(id);
                return Ok(new { message = "User deleted successfully" });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        [HttpPost("DangXuat")]
        public IActionResult DangXuat()
        {
            // Clear the token cookie
            Response.Cookies.Delete("token");
            return Ok(new { message = "Logout successful" });
        }

        // ⚠️ DEV/TESTING ONLY — Remove before production
        [Authorize]
        [HttpPost("BecomeAdmin")]
        public async Task<IActionResult> BecomeAdmin()
        {
            try
            {
                var userId = User.FindFirst("UserId")?.Value;
                var email = User.FindFirst("Email")?.Value;
                if (userId == null) return Unauthorized();

                var userProfile = await _userService.GetUserProfileAsync(int.Parse(userId));
                var user = userProfile.User;

                // Update role to Admin
                user.LoaiNguoiDung = "Admin";
                await _userService.UpdateUserRoleAsync(int.Parse(userId), "Admin");

                // Issue a new token with the Admin role
                var newToken = _userService.GenerateTokenForUser(user.TaiKhoan, user.Email, "Admin");

                Response.Cookies.Append("token", newToken, new Microsoft.AspNetCore.Http.CookieOptions
                {
                    HttpOnly = true,
                    Secure = !_environment.IsDevelopment(),
                    SameSite = Microsoft.AspNetCore.Http.SameSiteMode.Lax,
                    Expires = DateTime.UtcNow.AddHours(1)
                });

                return Ok(new { message = "Role updated to Admin", role = "Admin" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
    }
}
