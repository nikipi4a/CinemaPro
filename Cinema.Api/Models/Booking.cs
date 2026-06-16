namespace Cinema.Api.Models;

public class Booking
{
    public int Id { get; set; }
    
    public int ShowtimeId { get; set; }
    
    
    public Showtime Showtime { get; set; } = null!;

    public string SeatNumbers { get; set; } = string.Empty;
    
    public string CustomerName { get; set; } = string.Empty;
    
    public DateTime BookingTime { get; set; }
}