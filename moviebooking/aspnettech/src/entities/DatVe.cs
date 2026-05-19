namespace aspnettech.src.entities
{
    public class DatVe
    {
        public int TaiKhoan { get; set; }
        public int MaLichChieu { get; set; }
        public int MaGhe { get; set; }

        public NguoiDung NguoiDung { get; set; }
        public LichChieu LichChieu { get; set; }
        public Ghe Ghe { get; set; }
    }
}
