using System.Security.Claims;
using Cinema.Api.Data;
using Cinema.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Cinema.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ReviewsController : ControllerBase
{
    private readonly DataContext _context;

    public ReviewsController(DataContext context)
    {
        _context = context;
    }

    
    [HttpGet("movie/{movieId}")]
    public async Task<ActionResult<IEnumerable<Review>>> GetReviewsForMovie(int movieId)
    {
        var reviews = await _context.Reviews
            .Where(r => r.MovieId == movieId)
            .OrderByDescending(r => r.CreatedAt) 
            .ToListAsync();

        return Ok(reviews);
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<Review>> CreateReview([FromBody] ReviewRequest request)
    {
        var userEmail = User.FindFirstValue(ClaimTypes.Email);
        var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == userEmail);
        if (user == null) return Unauthorized("Невалиден потребител.");

        if (request.Rating < 1 || request.Rating > 5)
            return BadRequest("Оценката трябва да бъде между 1 и 5 звезди.");

        var review = new Review
        {
            MovieId = request.MovieId,
            CustomerName = user.DisplayName,
            Rating = request.Rating,
            Comment = request.Comment,
            CreatedAt = DateTime.UtcNow
        };

        _context.Reviews.Add(review);
        await _context.SaveChangesAsync();

        return Ok(review);
    }

    
    [Authorize]
    [HttpPost("{id}/like")]
    public async Task<IActionResult> LikeReview(int id)
    {
        var review = await _context.Reviews.FindAsync(id);
        if (review == null) return NotFound("Коментарът не е намерен.");

        review.Likes += 1; 
        await _context.SaveChangesAsync();

        return Ok(new { likes = review.Likes });
    }
}


public class ReviewRequest
{
    public int MovieId { get; set; }
    public int Rating { get; set; }
    public string Comment { get; set; } = string.Empty;
}