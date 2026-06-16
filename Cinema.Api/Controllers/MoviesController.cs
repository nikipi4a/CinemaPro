using Cinema.Api.Models;
using Cinema.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Cinema.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MoviesController : ControllerBase
{
    private readonly IMovieService _movieService;
    private readonly IFileService _fileService;

    public MoviesController(IMovieService movieService, IFileService fileService)
    {
        _movieService = movieService;
        _fileService = fileService;
    }

    
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Movie>>> GetMovies([FromQuery] string? city, [FromQuery] string? search)
    {
        var movies = await _movieService.GetFilteredMoviesAsync(city, search);
        return Ok(movies);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Movie>> GetMovie(int id)
    {
        var movie = await _movieService.GetMovieByIdAsync(id);
        if (movie == null) return NotFound();
        return Ok(movie);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<Movie>> CreateMovie(Movie movie)
    {
        var createdMovie = await _movieService.CreateMovieAsync(movie);
        return CreatedAtAction(nameof(GetMovie), new { id = createdMovie.Id }, createdMovie);
    }

    [HttpPost("{id}/upload-poster")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UploadPoster(int id, IFormFile file)
    {
        var movie = await _movieService.GetMovieByIdAsync(id);
        if (movie == null) return NotFound("Филмът не е намерен!");

        if (file == null || file.Length == 0) return BadRequest("Няма избран файл.");

        if (!string.IsNullOrEmpty(movie.ImageUrl))
        {
            _fileService.DeleteFile(movie.ImageUrl, "posters");
        }

        var filePath = await _fileService.SaveFileAsync(file, "posters");
        movie.ImageUrl = filePath;
        await _movieService.UpdateMovieAsync(movie);

        return Ok(new { ImageUrl = filePath });
    }
}