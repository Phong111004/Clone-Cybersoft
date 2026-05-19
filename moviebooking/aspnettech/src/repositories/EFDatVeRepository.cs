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
    /// Entity Framework implementation of IDatVeRepository.
    /// Handles all ticket database operations using EF Core.
    /// </summary>
    public class EFDatVeRepository : IDatVeRepository
    {
        private readonly AppDbContext _context;
        private readonly DbSet<DatVe> _datVes;

        /// <summary>Constructor: Initialize repository with database context</summary>
        public EFDatVeRepository(AppDbContext context)
        {
            _context = context;
            _datVes = context.Set<DatVe>();
        }

        /// <summary>Retrieves all tickets for a specific user</summary>
        public async Task<IEnumerable<DatVe>> GetByTaiKhoanAsync(int taiKhoan)
        {
            return await _datVes.Where(d => d.TaiKhoan == taiKhoan).ToListAsync();
        }

        /// <summary>Retrieves all tickets</summary>
        public async Task<IEnumerable<DatVe>> GetAllAsync()
        {
            return await _datVes.ToListAsync();
        }

        /// <summary>Stages ticket for insert (must SaveChangesAsync to persist)</summary>
        public async Task AddAsync(DatVe datVe)
        {
            await _datVes.AddAsync(datVe);
        }

        /// <summary>Stages ticket for deletion (must SaveChangesAsync to persist)</summary>
        public async Task RemoveAsync(DatVe datVe)
        {
            _datVes.Remove(datVe);
            await Task.CompletedTask;
        }

        /// <summary>Commits all staged changes to database</summary>
        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}
