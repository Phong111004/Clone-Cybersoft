using System;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace aspnettech.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterDatabase()
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "HeThongRaps",
                columns: table => new
                {
                    MaHeThongRap = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    TenHeThongRap = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Logo = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_HeThongRaps", x => x.MaHeThongRap);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "NguoiDungs",
                columns: table => new
                {
                    TaiKhoan = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    HoTen = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Email = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    SoDt = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    MatKhau = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    LoaiNguoiDung = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_NguoiDungs", x => x.TaiKhoan);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "Phims",
                columns: table => new
                {
                    MaPhim = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    TenPhim = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Trailer = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    HinhAnh = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    MoTa = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    NgayKhoiChieu = table.Column<DateTime>(type: "datetime(6)", nullable: false),
                    DanhGia = table.Column<int>(type: "int", nullable: false),
                    Hot = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    DangChieu = table.Column<bool>(type: "tinyint(1)", nullable: false),
                    SapChieu = table.Column<bool>(type: "tinyint(1)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Phims", x => x.MaPhim);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "CumRaps",
                columns: table => new
                {
                    MaCumRap = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    TenCumRap = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    DiaChi = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    MaHeThongRap = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CumRaps", x => x.MaCumRap);
                    table.ForeignKey(
                        name: "FK_CumRaps_HeThongRaps_MaHeThongRap",
                        column: x => x.MaHeThongRap,
                        principalTable: "HeThongRaps",
                        principalColumn: "MaHeThongRap");
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "Banners",
                columns: table => new
                {
                    MaBanner = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    MaPhim = table.Column<int>(type: "int", nullable: false),
                    HinhAnh = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Banners", x => x.MaBanner);
                    table.ForeignKey(
                        name: "FK_Banners_Phims_MaPhim",
                        column: x => x.MaPhim,
                        principalTable: "Phims",
                        principalColumn: "MaPhim");
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "RapPhims",
                columns: table => new
                {
                    MaRap = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    TenRap = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    MaCumRap = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RapPhims", x => x.MaRap);
                    table.ForeignKey(
                        name: "FK_RapPhims_CumRaps_MaCumRap",
                        column: x => x.MaCumRap,
                        principalTable: "CumRaps",
                        principalColumn: "MaCumRap");
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "Ghes",
                columns: table => new
                {
                    MaGhe = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    TenGhe = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    LoaiGhe = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    MaRap = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Ghes", x => x.MaGhe);
                    table.ForeignKey(
                        name: "FK_Ghes_RapPhims_MaRap",
                        column: x => x.MaRap,
                        principalTable: "RapPhims",
                        principalColumn: "MaRap");
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "LichChieus",
                columns: table => new
                {
                    MaLichChieu = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    MaRap = table.Column<int>(type: "int", nullable: false),
                    MaPhim = table.Column<int>(type: "int", nullable: false),
                    NgayGioChieu = table.Column<DateTime>(type: "datetime(6)", nullable: false),
                    GiaVe = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LichChieus", x => x.MaLichChieu);
                    table.ForeignKey(
                        name: "FK_LichChieus_Phims_MaPhim",
                        column: x => x.MaPhim,
                        principalTable: "Phims",
                        principalColumn: "MaPhim");
                    table.ForeignKey(
                        name: "FK_LichChieus_RapPhims_MaRap",
                        column: x => x.MaRap,
                        principalTable: "RapPhims",
                        principalColumn: "MaRap");
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "DatVes",
                columns: table => new
                {
                    TaiKhoan = table.Column<int>(type: "int", nullable: false),
                    MaLichChieu = table.Column<int>(type: "int", nullable: false),
                    MaGhe = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DatVes", x => new { x.TaiKhoan, x.MaLichChieu, x.MaGhe });
                    table.ForeignKey(
                        name: "FK_DatVes_Ghes_MaGhe",
                        column: x => x.MaGhe,
                        principalTable: "Ghes",
                        principalColumn: "MaGhe");
                    table.ForeignKey(
                        name: "FK_DatVes_LichChieus_MaLichChieu",
                        column: x => x.MaLichChieu,
                        principalTable: "LichChieus",
                        principalColumn: "MaLichChieu");
                    table.ForeignKey(
                        name: "FK_DatVes_NguoiDungs_TaiKhoan",
                        column: x => x.TaiKhoan,
                        principalTable: "NguoiDungs",
                        principalColumn: "TaiKhoan");
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateIndex(
                name: "IX_Banners_MaPhim",
                table: "Banners",
                column: "MaPhim",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_CumRaps_MaHeThongRap",
                table: "CumRaps",
                column: "MaHeThongRap",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_DatVes_MaGhe",
                table: "DatVes",
                column: "MaGhe",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_DatVes_MaLichChieu",
                table: "DatVes",
                column: "MaLichChieu",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_DatVes_TaiKhoan",
                table: "DatVes",
                column: "TaiKhoan",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Ghes_MaRap",
                table: "Ghes",
                column: "MaRap",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_LichChieus_MaPhim",
                table: "LichChieus",
                column: "MaPhim",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_LichChieus_MaRap",
                table: "LichChieus",
                column: "MaRap",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_RapPhims_MaCumRap",
                table: "RapPhims",
                column: "MaCumRap",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Banners");

            migrationBuilder.DropTable(
                name: "DatVes");

            migrationBuilder.DropTable(
                name: "Ghes");

            migrationBuilder.DropTable(
                name: "LichChieus");

            migrationBuilder.DropTable(
                name: "NguoiDungs");

            migrationBuilder.DropTable(
                name: "Phims");

            migrationBuilder.DropTable(
                name: "RapPhims");

            migrationBuilder.DropTable(
                name: "CumRaps");

            migrationBuilder.DropTable(
                name: "HeThongRaps");
        }
    }
}
