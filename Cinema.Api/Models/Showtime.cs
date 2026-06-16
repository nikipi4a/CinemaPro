using System.ComponentModel.DataAnnotations;

using CinemaModel = global::Cinema.Api.Models.Cinema;

namespace Cinema.Api.Models
{
    public class Showtime
    {
        public int Id { get; set; }

        [Required]
        public int MovieId { get; set; }
        public Movie? Movie { get; set; }

        [Required]
        public int CinemaId { get; set; }
        public CinemaModel? Cinema { get; set; }

        
        [Required]
        public int RoomId { get; set; }
        public Room? Room { get; set; }

        [Required]
        public DateTime StartTime { get; set; }

        [Required]
        public string HallNumber { get; set; } = "Зала 1";

        [Required]
        public decimal Price { get; set; } = 15.00m;
    }
}