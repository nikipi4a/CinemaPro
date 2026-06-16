using Cinema.Api.Data;
using Cinema.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Cinema.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ShowtimesController : ControllerBase
{
    private readonly DataContext _context;

    public ShowtimesController(DataContext context)
    {
        _context = context;
    }

    
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Showtime>>> GetShowtimes()
    {
        var schedule = await GeneratePerfectInMemoryScheduleAsync();
        return Ok(schedule);
    }

   
    [HttpGet("{id}")]
    public async Task<ActionResult<Showtime>> GetShowtime(int id)
    {
        var schedule = await GeneratePerfectInMemoryScheduleAsync();
        var showtime = schedule.FirstOrDefault(s => s.Id == id);
        
        if (showtime == null) return NotFound();
        return Ok(showtime);
    }

    
    private async Task<List<Showtime>> GeneratePerfectInMemoryScheduleAsync()
    {
        var cinemas = await _context.Cinemas.ToListAsync();
        var movies = await _context.Movies.ToListAsync();
        var resultList = new List<Showtime>();

        if (!cinemas.Any() || !movies.Any()) return resultList;

        var today = DateTime.Today;

        string[] availableHalls = { 
            "Салон 1 - Standard", 
            "Салон 2 - 3D Dolby", 
            "Салон 3 - IMAX 4K", 
            "Салон 4 - VIP Lounge" 
        };

        (int H, int M)[] afternoonSlots = { (12, 0), (12, 45), (13, 15), (14, 0), (14, 30), (15, 15), (16, 0), (16, 45), (17, 15) };
        (int H, int M)[] eveningSlots = { (18, 0), (18, 45), (19, 15), (20, 0), (20, 30), (21, 15), (21, 45), (22, 0) };

        for (int d = 0; d < 7; d++)
        {
            var targetDate = today.AddDays(d);

            foreach (var cinema in cinemas)
            {
                foreach (var movie in movies)
                {
                    
                    int uniqueSeed = targetDate.Day + (cinema.Id * 7) + (movie.Id * 31);
                    var rnd = new Random(uniqueSeed);

                   
                    var aftSlot = afternoonSlots[rnd.Next(afternoonSlots.Length)];
                    var eveSlot = eveningSlots[rnd.Next(eveningSlots.Length)];

                    
                    string hall1 = availableHalls[rnd.Next(availableHalls.Length)];
                    string hall2 = availableHalls[rnd.Next(availableHalls.Length)];
                    while (hall2 == hall1) 
                    {
                        hall2 = availableHalls[rnd.Next(availableHalls.Length)];
                    }

                    decimal price1 = hall1.Contains("VIP") ? 17.00m : (hall1.Contains("IMAX") ? 14.50m : 11.50m);
                    decimal price2 = hall2.Contains("VIP") ? 19.50m : (hall2.Contains("IMAX") ? 16.00m : 13.00m);

                    int id1 = (d + 1) * 10000 + cinema.Id * 100 + movie.Id * 2 + 1;
                    var time1 = new DateTime(targetDate.Year, targetDate.Month, targetDate.Day, aftSlot.H, aftSlot.M, 0, DateTimeKind.Unspecified);
                    resultList.Add(new Showtime
                    {
                        Id = id1,
                        MovieId = movie.Id,
                        Movie = movie,
                        CinemaId = cinema.Id,
                        Cinema = cinema,
                        HallNumber = hall1,
                        StartTime = time1,
                        Price = price1
                    });

                    
                    int id2 = (d + 1) * 10000 + cinema.Id * 100 + movie.Id * 2 + 2;
                    var time2 = new DateTime(targetDate.Year, targetDate.Month, targetDate.Day, eveSlot.H, eveSlot.M, 0, DateTimeKind.Unspecified);
                    resultList.Add(new Showtime
                    {
                        Id = id2,
                        MovieId = movie.Id,
                        Movie = movie,
                        CinemaId = cinema.Id,
                        Cinema = cinema,
                        HallNumber = hall2,
                        StartTime = time2,
                        Price = price2
                    });
                }
            }
        }

        return resultList;
    }
}