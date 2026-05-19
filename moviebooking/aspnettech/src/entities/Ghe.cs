namespace aspnettech.src.entities
{
    public class Ghe
    {
        public int MaGhe { get; set; }
        public string TenGhe { get; set; }
        public string LoaiGhe { get; set; }
        public int MaRap { get; set; }

        public RapPhim RapPhim { get; set; }
    }
}
