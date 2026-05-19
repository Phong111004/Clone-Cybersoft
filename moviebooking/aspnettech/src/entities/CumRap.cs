namespace aspnettech.src.entities
{
    public class CumRap
    {
        public int MaCumRap { get; set; }
        public string TenCumRap { get; set; }
        public string DiaChi { get; set; }
        public int MaHeThongRap { get; set; }

        public HeThongRap HeThongRap { get; set; }
    }
}
