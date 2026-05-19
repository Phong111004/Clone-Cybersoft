namespace aspnettech.src.entities
{
    public class LichChieu
    {
        public int MaLichChieu { get; set; }
        public int MaRap { get; set; }
        public int MaPhim { get; set; }
        public DateTime NgayGioChieu { get; set; }
        public int GiaVe { get; set; }

        public RapPhim RapPhim { get; set; }
        public Phim Phim { get; set; }
    }
}
