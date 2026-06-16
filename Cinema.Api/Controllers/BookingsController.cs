#nullable disable

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Text.Json;
using System.Threading.Tasks;
using Cinema.Api.Data;
using Cinema.Api.Models;

namespace Cinema.Api.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class BookingsController : ControllerBase
    {
        private readonly DataContext _context; 

        public class BookingRequest
        {
            public int ShowtimeId { get; set; }
            public JsonElement Seats { get; set; } 
            public decimal TotalPrice { get; set; }
        }

        public BookingsController(DataContext context) 
        {
            _context = context;
        }

        
        [HttpPost]
        public async Task<IActionResult> CreateBooking([FromBody] BookingRequest request)
        {
            try
            {
                var customerName = User.FindFirst(ClaimTypes.Name)?.Value ?? User.Identity?.Name ?? "Иван Митрев";

                string seatNumbersString = "";
                if (request.Seats.ValueKind == JsonValueKind.Array)
                {
                    var seatsList = new List<string>();
                    foreach (var element in request.Seats.EnumerateArray())
                    {
                        var seatStr = element.GetString();
                        if (!string.IsNullOrEmpty(seatStr)) seatsList.Add(seatStr);
                    }
                    seatNumbersString = string.Join(",", seatsList);
                }
                else if (request.Seats.ValueKind == JsonValueKind.String)
                {
                    seatNumbersString = request.Seats.GetString() ?? "";
                }

                var booking = new Booking
                {
                    ShowtimeId = request.ShowtimeId,
                    SeatNumbers = seatNumbersString,
                    CustomerName = customerName,
                    BookingTime = DateTime.UtcNow
                };

                _context.Bookings.Add(booking);
                await _context.SaveChangesAsync();

                return Ok(new { message = "Покупката е успешна!", bookingId = booking.Id });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        
        [AllowAnonymous]
        [HttpGet("{showtimeId}")]
        public async Task<IActionResult> GetShowtimeDetails(int showtimeId)
        {
            try
            {
                var bookings = await _context.Bookings
                    .Where(b => b.ShowtimeId == showtimeId)
                    .ToListAsync();

                var reservedSeatsList = new List<string>();
                foreach (var b in bookings)
                {
                    if (!string.IsNullOrEmpty(b.SeatNumbers))
                    {
                        var splitSeats = b.SeatNumbers.Split(',').Select(s => s.Trim());
                        reservedSeatsList.AddRange(splitSeats);
                    }
                }

                return Ok(reservedSeatsList);
            }
            catch
            {
                return BadRequest(new List<string>());
            }
        }

        [HttpGet]
        public async Task<IActionResult> GetMyBookings()
        {
            try
            {
                var customerName = User.FindFirst(ClaimTypes.Name)?.Value ?? User.Identity?.Name ?? "Иван Митрев";

                var bookings = await _context.Bookings
                    .Where(b => b.CustomerName == customerName)
                    .OrderByDescending(b => b.BookingTime)
                    .ToListAsync();

                var allMovies = await _context.Movies.ToListAsync();
                var allCinemas = await _context.Cinemas.ToListAsync();

                string[] availableHalls = { 
                    "Салон 1 - Standard", 
                    "Салон 2 - 3D Dolby", 
                    "Салон 3 - IMAX 4K", 
                    "Салон 4 - VIP Lounge" 
                };

                (int H, int M)[] afternoonSlots = { (12, 0), (12, 45), (13, 15), (14, 0), (14, 30), (15, 15), (16, 0), (16, 45), (17, 15) };
                (int H, int M)[] eveningSlots = { (18, 0), (18, 45), (19, 15), (20, 0), (20, 30), (21, 15), (21, 45), (22, 0) };

                var result = bookings.Select(b => {
                    int showtimeId = b.ShowtimeId;

                    int dayIndex = (showtimeId / 10000) - 1;
                    int remainder = showtimeId % 10000;
                    int cinemaId = remainder / 100;
                    int movieRemainder = remainder % 100;
                    int sessionId = movieRemainder % 2 == 0 ? 2 : 1;
                    int movieId = (movieRemainder - sessionId) / 2;

                    var movie = allMovies.FirstOrDefault(m => m.Id == movieId) ?? allMovies.FirstOrDefault() ?? new Movie { Title = "Избран филм" };
                    var cinema = allCinemas.FirstOrDefault(c => c.Id == cinemaId) ?? allCinemas.FirstOrDefault() ?? new Cinema.Api.Models.Cinema { Name = "Кино Арена" };

                    
                    var bookingLocalDate = b.BookingTime.ToLocalTime().Date;
                    var targetDate = bookingLocalDate.AddDays(dayIndex >= 0 && dayIndex < 7 ? dayIndex : 0);

                    int uniqueSeed = targetDate.Day + (cinemaId * 7) + (movieId * 31);
                    var rnd = new Random(uniqueSeed);

                    var SampleAft = afternoonSlots[rnd.Next(afternoonSlots.Length)];
                    var SampleEve = eveningSlots[rnd.Next(eveningSlots.Length)];

                    string hall1 = availableHalls[rnd.Next(availableHalls.Length)];
                    string hall2 = availableHalls[rnd.Next(availableHalls.Length)];
                    while (hall2 == hall1)
                    {
                        hall2 = availableHalls[rnd.Next(availableHalls.Length)];
                    }

                    string exactTime = "19:30";
                    decimal pricePerSeat = 11.50m;

                    if (sessionId == 1)
                    {
                        exactTime = $"{SampleAft.H:D2}:{SampleAft.M:D2}";
                        pricePerSeat = hall1.Contains("VIP") ? 17.00m : (hall1.Contains("IMAX") ? 14.50m : 11.50m);
                    }
                    else
                    {
                        exactTime = $"{SampleEve.H:D2}:{SampleEve.M:D2}";
                        pricePerSeat = hall2.Contains("VIP") ? 19.50m : (hall2.Contains("IMAX") ? 16.00m : 13.00m);
                    }

                    int seatCount = string.IsNullOrEmpty(b.SeatNumbers) ? 1 : b.SeatNumbers.Split(',').Length;
                    decimal computedPrice = seatCount * pricePerSeat;

                    return new
                    {
                        id = b.Id,
                        showtimeId = b.ShowtimeId,
                        seats = b.SeatNumbers, 
                        totalPrice = computedPrice,
                        bookingDate = targetDate.ToString("dd.MM.yyyy г."),
                        movieTitle = movie.Title,
                        movieImageUrl = movie.ImageUrl,
                        cinemaName = cinema.Name,
                        cinemaAddress = cinema.Address,
                        time = exactTime
                    };
                });

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}