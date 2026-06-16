using System.ComponentModel.DataAnnotations;

namespace Cinema.Api.Models
{
    public class Room
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; } = string.Empty;

        
        public int TotalSeats { get; set; } 

        [Required]
        public int CinemaId { get; set; }
        public global::Cinema.Api.Models.Cinema? Cinema { get; set; }

        
        public ICollection<Seat> Seats { get; set; } = new List<Seat>();
        public ICollection<Showtime> Showtimes { get; set; } = new List<Showtime>();
    }
}