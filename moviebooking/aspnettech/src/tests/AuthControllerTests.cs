using Xunit;
using Moq;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using aspnettech.src.controllers;
using aspnettech.src.dtos;
using aspnettech.src.entities;
using aspnettech.src.services;
using aspnettech.src.repositories;
using aspnettech.src.config;
using System.Collections.Generic;
using System.Linq;

namespace aspnettech.src.tests
{
    public class AuthControllerTests
    {
        private JwtService CreateJwtService()
        {
            // Setup mock IConfiguration for JwtService
            var mockConfig = new Moq.Mock<IConfiguration>();
            mockConfig.Setup(x => x["Jwt:SecretKey"]).Returns("your-super-secret-key-min-32-characters-long-here");
            mockConfig.Setup(x => x["Jwt:Issuer"]).Returns("MovieBookingApp");
            mockConfig.Setup(x => x["Jwt:Audience"]).Returns("MovieBookingUsers");
            mockConfig.Setup(x => x["Jwt:ExpirationMinutes"]).Returns("60");
            
            return new JwtService(mockConfig.Object);
        }

        private AppDbContext CreateRealDatabase()
        {
            // Connect to real MovieBooking database
            var connectionString = "Server=localhost;Port=3306;Database=MovieBooking;User=root;Password=12345;";
            var options = new DbContextOptionsBuilder<AppDbContext>()
                .UseMySql(connectionString, new MySqlServerVersion(new Version(8, 0, 23)))
                .Options;

            return new AppDbContext(options);
        }

        [Fact]
        public async Task CompleteUserLifecycle_RegisterLoginGetInfoDelete()
        {
            var context = CreateRealDatabase();
            var jwtService = CreateJwtService();
            var userRepository = new EFUserRepository(context);
            var mockDatVeRepository = new Mock<IDatVeRepository>();
            var userService = new UserService(userRepository, mockDatVeRepository.Object, jwtService);
            var mockEnvironment = new Mock<IWebHostEnvironment>();
            mockEnvironment.Setup(x => x.EnvironmentName).Returns("Development");
            var controller = new QuanLyNguoiDungController(userService, mockEnvironment.Object);
            controller.ControllerContext = new ControllerContext
            {
                HttpContext = new DefaultHttpContext()
            };

            // Generate unique test email
            var testEmail = $"testuser_{Guid.NewGuid().ToString().Substring(0, 8)}@example.com";
            var testPassword = "TestPassword123!";

            try
            {
                // ========== STEP 1: REGISTER ==========
                var signUpRequest = new SignUpRequest
                {
                    Email = testEmail,
                    Password = testPassword,
                    HoTen = "Integration Test User",
                    SoDt = "0987654321"
                };

                var registerResult = await controller.DangKy(signUpRequest);
                var okRegister = Assert.IsType<OkObjectResult>(registerResult);
                Assert.NotNull(okRegister.Value);

                // Get the created user ID from response
                var registerResponse = okRegister.Value as dynamic;
                int userId = registerResponse.userId;

                // ========== STEP 2: SIGN IN & GET TOKEN ==========
                var loginRequest = new LoginRequest
                {
                    Email = testEmail,
                    Password = testPassword
                };

                var loginResult = await controller.DangNhap(loginRequest);
                var okLogin = Assert.IsType<OkObjectResult>(loginResult);
                var loginResponse = okLogin.Value as dynamic;
                Assert.NotNull(loginResponse);

                // ========== STEP 3: GET USER INFO WITH TOKEN ==========
                // Setup controller context with auth claims from token
                var claims = new List<Claim>
                {
                    new Claim("UserId", userId.ToString()),
                    new Claim("Email", testEmail)
                };
                var claimsIdentity = new ClaimsIdentity(claims);
                var claimsPrincipal = new ClaimsPrincipal(claimsIdentity);

                controller.ControllerContext = new ControllerContext
                {
                    HttpContext = new DefaultHttpContext { User = claimsPrincipal }
                };

                var getUserResult = await controller.ThongTinTaiKhoan();
                var okGetUser = Assert.IsType<OkObjectResult>(getUserResult);
                var userInfo = okGetUser.Value as dynamic;
                Assert.NotNull(userInfo);
                Assert.Equal(testEmail, userInfo.User.Email);

                // ========== STEP 4: DELETE USER ==========
                var deleteResult = await controller.XoaNguoiDung(userId);
                var okDelete = Assert.IsType<OkObjectResult>(deleteResult);
                Assert.NotNull(okDelete.Value);

                // Verify user is deleted
                var deletedUser = await userRepository.GetByIdAsync(userId);
                Assert.Null(deletedUser);
            }
            finally
            {
                // Cleanup: Make sure test user is deleted even if test fails
                var existingUser = await userRepository.GetByEmailAsync(testEmail);
                if (existingUser != null)
                {
                    await userRepository.RemoveAsync(existingUser);
                    await userRepository.SaveChangesAsync();
                }
            }
        }
    }
}
