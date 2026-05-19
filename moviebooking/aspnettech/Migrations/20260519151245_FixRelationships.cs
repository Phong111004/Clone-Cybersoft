using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace aspnettech.Migrations
{
    /// <inheritdoc />
    public partial class FixRelationships : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("ALTER TABLE RapPhims DROP FOREIGN KEY FK_RapPhims_CumRaps_MaCumRap;");
            migrationBuilder.Sql("ALTER TABLE LichChieus DROP FOREIGN KEY FK_LichChieus_Phims_MaPhim;");
            migrationBuilder.Sql("ALTER TABLE LichChieus DROP FOREIGN KEY FK_LichChieus_RapPhims_MaRap;");
            migrationBuilder.Sql("ALTER TABLE Ghes DROP FOREIGN KEY FK_Ghes_RapPhims_MaRap;");
            migrationBuilder.Sql("ALTER TABLE DatVes DROP FOREIGN KEY FK_DatVes_Ghes_MaGhe;");
            migrationBuilder.Sql("ALTER TABLE DatVes DROP FOREIGN KEY FK_DatVes_LichChieus_MaLichChieu;");
            migrationBuilder.Sql("ALTER TABLE DatVes DROP FOREIGN KEY FK_DatVes_NguoiDungs_TaiKhoan;");
            migrationBuilder.Sql("ALTER TABLE CumRaps DROP FOREIGN KEY FK_CumRaps_HeThongRaps_MaHeThongRap;");
            migrationBuilder.Sql("ALTER TABLE Banners DROP FOREIGN KEY FK_Banners_Phims_MaPhim;");

            migrationBuilder.DropIndex(name: "IX_RapPhims_MaCumRap", table: "RapPhims");
            migrationBuilder.DropIndex(name: "IX_LichChieus_MaPhim", table: "LichChieus");
            migrationBuilder.DropIndex(name: "IX_LichChieus_MaRap", table: "LichChieus");
            migrationBuilder.DropIndex(name: "IX_Ghes_MaRap", table: "Ghes");
            migrationBuilder.DropIndex(name: "IX_DatVes_MaGhe", table: "DatVes");
            migrationBuilder.DropIndex(name: "IX_DatVes_MaLichChieu", table: "DatVes");
            migrationBuilder.DropIndex(name: "IX_DatVes_TaiKhoan", table: "DatVes");
            migrationBuilder.DropIndex(name: "IX_CumRaps_MaHeThongRap", table: "CumRaps");
            migrationBuilder.DropIndex(name: "IX_Banners_MaPhim", table: "Banners");

            migrationBuilder.CreateIndex(name: "IX_RapPhims_MaCumRap", table: "RapPhims", column: "MaCumRap");
            migrationBuilder.CreateIndex(name: "IX_LichChieus_MaPhim", table: "LichChieus", column: "MaPhim");
            migrationBuilder.CreateIndex(name: "IX_LichChieus_MaRap", table: "LichChieus", column: "MaRap");
            migrationBuilder.CreateIndex(name: "IX_Ghes_MaRap", table: "Ghes", column: "MaRap");
            migrationBuilder.CreateIndex(name: "IX_DatVes_MaGhe", table: "DatVes", column: "MaGhe");
            migrationBuilder.CreateIndex(name: "IX_DatVes_MaLichChieu", table: "DatVes", column: "MaLichChieu");
            migrationBuilder.CreateIndex(name: "IX_CumRaps_MaHeThongRap", table: "CumRaps", column: "MaHeThongRap");
            migrationBuilder.CreateIndex(name: "IX_Banners_MaPhim", table: "Banners", column: "MaPhim");

            migrationBuilder.Sql("ALTER TABLE RapPhims ADD CONSTRAINT FK_RapPhims_CumRaps_MaCumRap FOREIGN KEY (MaCumRap) REFERENCES CumRaps (MaCumRap);");
            migrationBuilder.Sql("ALTER TABLE LichChieus ADD CONSTRAINT FK_LichChieus_Phims_MaPhim FOREIGN KEY (MaPhim) REFERENCES Phims (MaPhim);");
            migrationBuilder.Sql("ALTER TABLE LichChieus ADD CONSTRAINT FK_LichChieus_RapPhims_MaRap FOREIGN KEY (MaRap) REFERENCES RapPhims (MaRap);");
            migrationBuilder.Sql("ALTER TABLE Ghes ADD CONSTRAINT FK_Ghes_RapPhims_MaRap FOREIGN KEY (MaRap) REFERENCES RapPhims (MaRap);");
            migrationBuilder.Sql("ALTER TABLE DatVes ADD CONSTRAINT FK_DatVes_Ghes_MaGhe FOREIGN KEY (MaGhe) REFERENCES Ghes (MaGhe);");
            migrationBuilder.Sql("ALTER TABLE DatVes ADD CONSTRAINT FK_DatVes_LichChieus_MaLichChieu FOREIGN KEY (MaLichChieu) REFERENCES LichChieus (MaLichChieu);");
            migrationBuilder.Sql("ALTER TABLE DatVes ADD CONSTRAINT FK_DatVes_NguoiDungs_TaiKhoan FOREIGN KEY (TaiKhoan) REFERENCES NguoiDungs (TaiKhoan);");
            migrationBuilder.Sql("ALTER TABLE CumRaps ADD CONSTRAINT FK_CumRaps_HeThongRaps_MaHeThongRap FOREIGN KEY (MaHeThongRap) REFERENCES HeThongRaps (MaHeThongRap);");
            migrationBuilder.Sql("ALTER TABLE Banners ADD CONSTRAINT FK_Banners_Phims_MaPhim FOREIGN KEY (MaPhim) REFERENCES Phims (MaPhim);");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
        }
    }
}
