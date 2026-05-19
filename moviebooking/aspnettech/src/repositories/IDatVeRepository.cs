using System.Collections.Generic;
using System.Threading.Tasks;
using aspnettech.src.entities;

namespace aspnettech.src.repositories
{
    /// <summary>
    /// Ticket (DatVe) Repository Interface for database operations.
    /// Defines all ticket-related CRUD operations.
    /// </summary>
    public interface IDatVeRepository
    {
        /// <summary>Retrieves all tickets for a specific user by TaiKhoan (UserId)</summary>
        Task<IEnumerable<DatVe>> GetByTaiKhoanAsync(int taiKhoan);

        /// <summary>Retrieves all tickets</summary>
        Task<IEnumerable<DatVe>> GetAllAsync();

        /// <summary>Adds a new ticket (must call SaveChangesAsync to persist)</summary>
        Task AddAsync(DatVe datVe);

        /// <summary>Deletes a ticket (must call SaveChangesAsync to persist)</summary>
        Task RemoveAsync(DatVe datVe);

        /// <summary>Commits all staged changes to database</summary>
        Task SaveChangesAsync();
    }
}
