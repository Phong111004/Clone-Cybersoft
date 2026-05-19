using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using aspnettech.src.config;
using aspnettech.src.entities;

namespace aspnettech.src.repositories
{
    /// <summary>
    /// Entity Framework implementation of IUserRepository.
    /// Handles all user database operations using EF Core.
    /// </summary>
    public class EFUserRepository : IUserRepository
    {
        private readonly AppDbContext _context;
        private readonly DbSet<NguoiDung> _users;

        /// <summary>Constructor: Initialize repository with database context</summary>
        public EFUserRepository(AppDbContext context)
        {
            _context = context;
            _users = context.Set<NguoiDung>();
        }

        /// <summary>Retrieves user by primary key</summary>
        public async Task<NguoiDung> GetByIdAsync(int id)
        {
            return await _users.FindAsync(id);
        }

        /// <summary>Retrieves all users</summary>
        public async Task<IEnumerable<NguoiDung>> GetAllAsync()
        {
            return await _users.ToListAsync();
        }

        /// <summary>Gets user by email</summary>
        public async Task<NguoiDung> GetByEmailAsync(string email)
        {
            return await _users.FirstOrDefaultAsync(u => u.Email == email);
        }

        /// <summary>Stages user for insert (must SaveChangesAsync to persist)</summary>
        public async Task AddAsync(NguoiDung user)
        {
            await _users.AddAsync(user);
        }

        /// <summary>Stages user for deletion (must SaveChangesAsync to persist)</summary>
        public async Task RemoveAsync(NguoiDung user)
        {
            _users.Remove(user);
            await Task.CompletedTask;
        }

        /// <summary>Stages user for update (must SaveChangesAsync to persist)</summary>
        public async Task UpdateAsync(NguoiDung user)
        {
            _users.Update(user);
            await Task.CompletedTask;
        }

        /// <summary>Commits all staged changes to database</summary>
        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}
