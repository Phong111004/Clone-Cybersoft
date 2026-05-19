using aspnettech.src.dtos;
using aspnettech.src.entities;
using aspnettech.src.models;
using aspnettech.src.repositories;

namespace aspnettech.src.services
{
    public class UserService
    {
        private readonly IUserRepository _userRepository;
        private readonly IDatVeRepository _datVeRepository;
        private readonly JwtService _jwtService;

        public UserService(IUserRepository userRepository, IDatVeRepository datVeRepository, JwtService jwtService)
        {
            _userRepository = userRepository;
            _datVeRepository = datVeRepository;
            _jwtService = jwtService;
        }

        public async Task<(int userId, string email)> RegisterAsync(SignUpRequest request)
        {
            // Check if user exists
            var existingUser = await _userRepository.GetByEmailAsync(request.Email);
            if (existingUser != null)
                throw new InvalidOperationException("Email already exists");

            // Create new user
            var user = new NguoiDung
            {
                Email = request.Email,
                MatKhau = BCrypt.Net.BCrypt.HashPassword(request.Password),
                HoTen = request.HoTen,
                SoDt = request.SoDt,
                LoaiNguoiDung = "User"
            };

            await _userRepository.AddAsync(user);
            await _userRepository.SaveChangesAsync();

            return (user.TaiKhoan, user.Email);
        }

        public async Task<(string token, int userId, string email, string role)> LoginAsync(LoginRequest request)
        {
            var user = await _userRepository.GetByEmailAsync(request.Email);
            if (user == null)
                throw new UnauthorizedAccessException("Invalid credentials");

            // Verify password
            bool isPasswordValid = BCrypt.Net.BCrypt.Verify(request.Password, user.MatKhau);
            if (!isPasswordValid)
                throw new UnauthorizedAccessException("Invalid credentials");

            var token = _jwtService.GenerateToken(user.TaiKhoan, user.Email, user.LoaiNguoiDung);
            return (token, user.TaiKhoan, user.Email, user.LoaiNguoiDung);
        }

        public async Task<UserProfile> GetUserProfileAsync(int userId)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null)
                throw new KeyNotFoundException("User not found");

            // Load user's tickets
            var datVes = await _datVeRepository.GetByTaiKhoanAsync(userId);
            
            var userProfile = new UserProfile
            {
                User = user,
                DatVes = datVes.ToList()
            };

            return userProfile;
        }

        public async Task DeleteUserAsync(int userId)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null)
                throw new KeyNotFoundException("User not found");

            await _userRepository.RemoveAsync(user);
            await _userRepository.SaveChangesAsync();
        }

        // ⚠️ DEV/TESTING ONLY — Remove before production
        public async Task UpdateUserRoleAsync(int userId, string role)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null)
                throw new KeyNotFoundException("User not found");

            user.LoaiNguoiDung = role;
            await _userRepository.UpdateAsync(user);
            await _userRepository.SaveChangesAsync();
        }

        // Expose JWT generation for re-issuing tokens after role change
        public string GenerateTokenForUser(int userId, string email, string role)
        {
            return _jwtService.GenerateToken(userId, email, role);
        }
    }
}
