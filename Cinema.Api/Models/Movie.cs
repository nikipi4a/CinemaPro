using System.ComponentModel.DataAnnotations;

namespace Cinema.Api.Models;

public class Movie
{
    public int Id { get; set; } 

    [Required(ErrorMessage = "Заглавието е задължително!")]
    [StringLength(100, MinimumLength = 2, ErrorMessage = "Заглавието трябва да е между 2 и 100 символа.")]
    public string Title { get; set; } = string.Empty; 

    [StringLength(1000, ErrorMessage = "Описанието не може да бъде по-дълго от 1000 символа.")]
    public string Description { get; set; } = string.Empty; 

    [Range(1, 600, ErrorMessage = "Продължителността трябва да е между 1 и 600 минути.")]
    public int DurationMinutes { get; set; } 

    [Required(ErrorMessage = "Жанрът е задължителен!")]
    public string Genre { get; set; } = string.Empty; 

    public string ImageUrl { get; set; } = string.Empty; 

    [Range(0, 10, ErrorMessage = "Рейтингът трябва да е между 0 и 10.")]
    public double Rating { get; set; } 
}