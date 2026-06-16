using Cinema.Api.Models;

namespace Cinema.Api.Services;

public interface IBookingService
{
    Task<IEnumerable<Booking>> GetAllBookingsAsync();
    
    Task<Booking?> CreateBookingAsync(Booking booking);
}