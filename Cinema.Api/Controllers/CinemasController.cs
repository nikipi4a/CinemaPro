using Cinema.Api.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Cinema.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CinemasController : ControllerBase
    {
        private readonly DataContext _context;

        public CinemasController(DataContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetCinemas([FromQuery] string? city)
        {
            
            var query = _context.Cinemas.AsQueryable();

            
            if (!string.IsNullOrEmpty(city))
            {
                query = query.Where(c => c.City.ToLower() == city.ToLower());
            }

            
            var cinemas = await query.ToListAsync();
            return Ok(cinemas);
        }
    }
}