using System.ComponentModel.DataAnnotations;

namespace Cinema.Api.Models;

public class Review
{
    public int Id { get; set; }
    
    public int MovieId { get; set; }
    
    
    public Movie Movie { get; set; } = null!;
    
    public string CustomerName { get; set; } = string.Empty;
    
    [Range(1, 5)]
    public int Rating { get; set; } 
    
    public string Comment { get; set; } = string.Empty;
    
    public int Likes { get; set; } = 0; 
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}