using Cinema.Api.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

using CinemaModel = global::Cinema.Api.Models.Cinema;

namespace Cinema.Api.Data
{
    public class DataContext : IdentityDbContext<AppUser>
    {
        public DataContext(DbContextOptions<DataContext> options) : base(options)
        {
        }

        
        public DbSet<Movie> Movies { get; set; }
        public DbSet<CinemaModel> Cinemas { get; set; }
        public DbSet<Showtime> Showtimes { get; set; }

        
        public DbSet<Room> Rooms { get; set; }
        public DbSet<Seat> Seats { get; set; }
        public DbSet<Booking> Bookings { get; set; }
        public DbSet<Review> Reviews { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            
            base.OnModelCreating(builder);

            
            builder.Entity<Showtime>()
                .Property(s => s.Price)
                .HasPrecision(18, 2);
        }
    }
}