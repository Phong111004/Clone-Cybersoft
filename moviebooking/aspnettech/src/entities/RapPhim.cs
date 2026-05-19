namespace aspnettech.src.entities
{
    public class RapPhim
    {
        public int MaRap { get; set; }
        public string TenRap { get; set; }
        public int MaCumRap { get; set; }

        public CumRap CumRap { get; set; }
    }
}
