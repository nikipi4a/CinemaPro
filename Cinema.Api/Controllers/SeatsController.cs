using Cinema.Api.Data;
using Cinema.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Cinema.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SeatsController : ControllerBase
{
    private readonly DataContext _context;

    public SeatsController(DataContext context)
    {
        _context = context;
    }

    
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Seat>>> GetSeats()
    {
        return await _context.Seats.ToListAsync();
    }

    
    [HttpPost]
    public async Task<ActionResult<Seat>> CreateSeat(Seat seat)
    {
        _context.Seats.Add(seat);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetSeats), new { id = seat.Id }, seat);
    }

    
    [HttpPost("generate-for-room")]
    public async Task<IActionResult> GenerateSeatsForRoom(int roomId, int rows, int seatsPerRow)
    {
        
        var roomExists = await _context.Rooms.AnyAsync(r => r.Id == roomId);
        if (!roomExists) 
        {
            return NotFound($"Зала с ID {roomId} не беше намерена!");
        }

        
        var existingSeats = await _context.Seats.AnyAsync(s => s.RoomId == roomId);
        if (existingSeats)
        {
            return BadRequest("Тази зала вече има генерирани места!");
        }

        
        for (int row = 1; row <= rows; row++)
        {
            for (int seatNum = 1; seatNum <= seatsPerRow; seatNum++)
            {
                var seat = new Seat
                {
                    Row = row,
                    Number = seatNum,
                    RoomId = roomId
                };
                _context.Seats.Add(seat);
            }
        }

        await _context.SaveChangesAsync();
        return Ok($"Успешно генерирани {rows * seatsPerRow} места за зала {roomId} ({rows} реда по {seatsPerRow} места).");
    }
}