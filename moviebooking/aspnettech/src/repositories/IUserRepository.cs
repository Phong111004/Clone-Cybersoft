using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using aspnettech.src.entities;

namespace aspnettech.src.repositories
{
    /// <summary>
    /// User-specific Repository Interface for database operations.
    /// Defines all user-related CRUD operations.
    /// </summary>
    public interface IUserRepository
    {
        /// <summary>Retrieves a user by ID</summary>
        Task<NguoiDung> GetByIdAsync(int id);

        /// <summary>Retrieves all users</summary>
        Task<IEnumerable<NguoiDung>> GetAllAsync();

        /// <summary>Finds a user by email</summary>
        Task<NguoiDung> GetByEmailAsync(string email);

        /// <summary>Adds a new user (must call SaveChangesAsync to persist)</summary>
        Task AddAsync(NguoiDung user);

        /// <summary>Deletes a user (must call SaveChangesAsync to persist)</summary>
        Task RemoveAsync(NguoiDung user);

        /// <summary>Updates a user (must call SaveChangesAsync to persist)</summary>
        Task UpdateAsync(NguoiDung user);

        /// <summary>Commits all staged changes to database</summary>
        Task SaveChangesAsync();
    }
}
