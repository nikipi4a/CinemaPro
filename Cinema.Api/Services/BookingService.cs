using Cinema.Api.Data;
using Cinema.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Cinema.Api.Services;

public class BookingService : IBookingService
{
    private readonly DataContext _context;

    public BookingService(DataContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Booking>> GetAllBookingsAsync()
    {
        return await _context.Bookings.ToListAsync();
    }

    public async Task<Booking?> CreateBookingAsync(Booking booking)
    {
        
        var existingBookings = await _context.Bookings
            .Where(b => b.ShowtimeId == booking.ShowtimeId)
            .ToListAsync();

        
        var requestedSeats = booking.SeatNumbers.Split(',');

        
        foreach (var existingBooking in existingBookings)
        {
            if (string.IsNullOrEmpty(existingBooking.SeatNumbers)) continue;

            var alreadyBookedSeats = existingBooking.SeatNumbers.Split(',');
            
            
            if (requestedSeats.Intersect(alreadyBookedSeats).Any())
            {
                return null; 
            }
        }

        
        _context.Bookings.Add(booking);
        await _context.SaveChangesAsync();

        return booking;
    }
}