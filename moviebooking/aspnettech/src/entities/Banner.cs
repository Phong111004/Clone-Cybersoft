namespace aspnettech.src.entities
{
    public class Banner
    {
        public int MaBanner { get; set; }
        public int MaPhim { get; set; }
        public string HinhAnh { get; set; }

        public Phim Phim { get; set; }
    }
}
