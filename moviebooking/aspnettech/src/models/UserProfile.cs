using aspnettech.src.entities;

namespace aspnettech.src.models
{
    /// <summary>
    /// Simple model combining NguoiDung entity + List of DatVe entities
    /// </summary>
    public class UserProfile
    {
        public NguoiDung User { get; set; }                    // User info
        public List<DatVe> DatVes { get; set; } = new();       // Tickets purchased
    }
}
