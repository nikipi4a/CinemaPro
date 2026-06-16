using Cinema.Api.Data;
using Cinema.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Cinema.Api.Services;

public class MovieService : IMovieService
{
    private readonly DataContext _context;

    public MovieService(DataContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Movie>> GetAllMoviesAsync()
    {
        return await _context.Movies.ToListAsync();
    }

    public async Task<Movie?> GetMovieByIdAsync(int id)
    {
        return await _context.Movies.FindAsync(id);
    }

    public async Task<Movie> CreateMovieAsync(Movie movie)
    {
        _context.Movies.Add(movie);
        await _context.SaveChangesAsync();
        return movie;
    }

    public async Task UpdateMovieAsync(Movie movie)
    {
        _context.Entry(movie).State = EntityState.Modified;
        await _context.SaveChangesAsync();
    }

    
    public async Task<IEnumerable<Movie>> GetFilteredMoviesAsync(string? city, string? search)
    {
        var query = _context.Movies.AsQueryable();

        
        if (!string.IsNullOrEmpty(search))
        {
            query = query.Where(m => m.Title.ToLower().Contains(search.ToLower()));
        }

        
        if (!string.IsNullOrEmpty(city))
        {
            query = query.Where(m => _context.Showtimes
                .Any(s => s.MovieId == m.Id && s.Room!.Cinema!.City.ToLower() == city.ToLower()));
        }

        return await query.ToListAsync();
    }
}