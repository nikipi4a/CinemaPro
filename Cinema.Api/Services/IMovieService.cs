using Cinema.Api.Models;

namespace Cinema.Api.Services;

public interface IMovieService
{
    Task<IEnumerable<Movie>> GetAllMoviesAsync();
    Task<Movie?> GetMovieByIdAsync(int id);
    Task<Movie> CreateMovieAsync(Movie movie);
    Task UpdateMovieAsync(Movie movie);
    
    
    Task<IEnumerable<Movie>> GetFilteredMoviesAsync(string? city, string? search);
}