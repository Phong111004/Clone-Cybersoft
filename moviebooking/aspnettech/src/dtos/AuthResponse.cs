namespace aspnettech.src.dtos
{
    public class AuthResponse
    {
        public string Message { get; set; }
        public string Token { get; set; }
        public int UserId { get; set; }
        public string Email { get; set; }
    }
}
