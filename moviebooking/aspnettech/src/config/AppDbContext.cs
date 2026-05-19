using Microsoft.EntityFrameworkCore;
using aspnettech.src.entities;

namespace aspnettech.src.config
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Phim> Phims { get; set; }
        public DbSet<Banner> Banners { get; set; }
        public DbSet<HeThongRap> HeThongRaps { get; set; }
        public DbSet<CumRap> CumRaps { get; set; }
        public DbSet<RapPhim> RapPhims { get; set; }
        public DbSet<LichChieu> LichChieus { get; set; }
        public DbSet<Ghe> Ghes { get; set; }
        public DbSet<NguoiDung> NguoiDungs { get; set; }
        public DbSet<DatVe> DatVes { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure primary keys
            modelBuilder.Entity<Banner>()
                .HasKey(b => b.MaBanner);

            modelBuilder.Entity<Phim>()
                .HasKey(p => p.MaPhim);

            modelBuilder.Entity<HeThongRap>()
                .HasKey(h => h.MaHeThongRap);

            modelBuilder.Entity<CumRap>()
                .HasKey(c => c.MaCumRap);

            modelBuilder.Entity<RapPhim>()
                .HasKey(r => r.MaRap);

            modelBuilder.Entity<LichChieu>()
                .HasKey(l => l.MaLichChieu);

            modelBuilder.Entity<Ghe>()
                .HasKey(g => g.MaGhe);

            modelBuilder.Entity<NguoiDung>()
                .HasKey(n => n.TaiKhoan);

            // Configure DatVe composite key
            modelBuilder.Entity<DatVe>()
                .HasKey(x => new { x.TaiKhoan, x.MaLichChieu, x.MaGhe });

            // Configure foreign keys
            modelBuilder.Entity<Banner>()
                .HasOne(b => b.Phim)
                .WithMany()
                .HasForeignKey(b => b.MaPhim)
                .IsRequired(false);

            modelBuilder.Entity<CumRap>()
                .HasOne(c => c.HeThongRap)
                .WithMany()
                .HasForeignKey(c => c.MaHeThongRap)
                .IsRequired(false);

            modelBuilder.Entity<RapPhim>()
                .HasOne(r => r.CumRap)
                .WithMany()
                .HasForeignKey(r => r.MaCumRap)
                .IsRequired(false);

            modelBuilder.Entity<LichChieu>()
                .HasOne(l => l.RapPhim)
                .WithMany()
                .HasForeignKey(l => l.MaRap)
                .IsRequired(false);

            modelBuilder.Entity<LichChieu>()
                .HasOne(l => l.Phim)
                .WithMany()
                .HasForeignKey(l => l.MaPhim)
                .IsRequired(false);

            modelBuilder.Entity<Ghe>()
                .HasOne(g => g.RapPhim)
                .WithMany()
                .HasForeignKey(g => g.MaRap)
                .IsRequired(false);

            modelBuilder.Entity<DatVe>()
                .HasOne(d => d.NguoiDung)
                .WithMany()
                .HasForeignKey(d => d.TaiKhoan)
                .OnDelete(DeleteBehavior.ClientNoAction);

            modelBuilder.Entity<DatVe>()
                .HasOne(d => d.LichChieu)
                .WithMany()
                .HasForeignKey(d => d.MaLichChieu)
                .OnDelete(DeleteBehavior.ClientNoAction);

            modelBuilder.Entity<DatVe>()
                .HasOne(d => d.Ghe)
                .WithMany()
                .HasForeignKey(d => d.MaGhe)
                .OnDelete(DeleteBehavior.ClientNoAction);
        }
    }
}