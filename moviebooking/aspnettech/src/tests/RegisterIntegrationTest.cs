using Xunit;
using Moq;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using aspnettech.src.controllers;
using aspnettech.src.dtos;
using aspnettech.src.entities;
using aspnettech.src.services;
using aspnettech.src.repositories;
using aspnettech.src.config;

namespace aspnettech.src.tests
{
    public class RegisterIntegrationTest
    {
        private JwtService CreateJwtService()
        {
            // Setup mock IConfiguration for JwtService
            var mockConfig = new Mock<IConfiguration>();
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
        public async Task Register_CreateNewUser_IntoRealDatabase()
        {
            var context = CreateRealDatabase();
            var jwtService = CreateJwtService();
            var userRepository = new EFUserRepository(context);
            var mockDatVeRepository = new Mock<IDatVeRepository>();
            var userService = new UserService(userRepository, mockDatVeRepository.Object, jwtService);
            var mockEnvironment = new Mock<IWebHostEnvironment>();
            mockEnvironment.Setup(x => x.EnvironmentName).Returns("Development");
            var controller = new QuanLyNguoiDungController(userService, mockEnvironment.Object);

            // Generate unique test email
            var testEmail = $"testuser_{Guid.NewGuid().ToString().Substring(0, 8)}@example.com";
            var testPassword = "TestPassword123!";

            try
            {
                // ========== REGISTER ==========
                var signUpRequest = new SignUpRequest
                {
                    Email = testEmail,
                    Password = testPassword,
                    HoTen = "Integration Test User",
                    SoDt = "0987654321"
                };

                var registerResult = await controller.DangKy(signUpRequest);
                
                // Assert - Check response is OK
                var okRegister = Assert.IsType<OkObjectResult>(registerResult);
                Assert.NotNull(okRegister.Value);

                // Get the created user ID from response
                var registerResponse = okRegister.Value as dynamic;
                int userId = registerResponse.userId;
                
                // Assert - User ID is valid
                Assert.True(userId > 0);
                
                // Verify user exists in database
                var createdUser = await userRepository.GetByIdAsync(userId);
                Assert.NotNull(createdUser);
                Assert.Equal(testEmail, createdUser.Email);
                Assert.Equal("Integration Test User", createdUser.HoTen);
                Assert.Equal("0987654321", createdUser.SoDt);
                
                // Verify password is hashed (not plaintext)
                Assert.NotEqual(testPassword, createdUser.MatKhau);
                
                // Verify user type is set correctly
                Assert.Equal("User", createdUser.LoaiNguoiDung);
                
                // Print to console for manual verification
                System.Console.WriteLine($"✅ User created successfully!");
                System.Console.WriteLine($"   Email: {testEmail}");
                System.Console.WriteLine($"   UserId: {userId}");
                System.Console.WriteLine($"   Check your database: SELECT * FROM NguoiDung WHERE Email = '{testEmail}'");
            }
            finally
            {
                // NOTE: User is NOT deleted - you can verify it in the database manually!
                // Uncomment the code below if you want to clean up:
                /*
                var existingUser = await userRepository.GetByEmailAsync(testEmail);
                if (existingUser != null)
                {
                    await userRepository.RemoveAsync(existingUser);
                    await userRepository.SaveChangesAsync();
                }
                */
            }
        }
    }
}
