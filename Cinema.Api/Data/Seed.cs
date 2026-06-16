using Cinema.Api.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using CinemaModel = global::Cinema.Api.Models.Cinema;

namespace Cinema.Api.Data
{
    public static class Seed
    {
        public static async Task SeedData(UserManager<AppUser> userManager, RoleManager<IdentityRole> roleManager, DataContext context)
        {
            
            if (!await roleManager.RoleExistsAsync("Admin"))
            {
                await roleManager.CreateAsync(new IdentityRole("Admin"));
                await roleManager.CreateAsync(new IdentityRole("User"));
            }

            
            if (!await context.Movies.AnyAsync())
            {
                var movies = new List<Movie>
                {
                    new Movie { Title = "Gladiator II", Genre = "Екшън, Драма", Description = "Години след смъртта на Максимус, Луций влиза в Колизеума.", ImageUrl = "/uploads/posters/gladiator2.jpg" },
                    new Movie { Title = "Dune: Part Two", Genre = "Sci-Fi, Приключенски", Description = "Пол Атреид търси отмъщение срещу заговорниците.", ImageUrl = "/uploads/posters/dune2.jpg" },
                    new Movie { Title = "Oppenheimer", Genre = "Биографичен, Драма", Description = "Историята на създаването на първата атомна бомба.", ImageUrl = "/uploads/posters/oppenheimer.jpg" },
                    new Movie { Title = "The Batman", Genre = "Екшън, Криминален", Description = "Батман разкрива корупцията в Готъм Сити.", ImageUrl = "/uploads/posters/batman.jpg" },
                    new Movie { Title = "Inception", Genre = "Sci-Fi, Екшън", Description = "Крадец на тайни влиза в сънищата на хората.", ImageUrl = "/uploads/posters/inception.jpg" },
                    new Movie { Title = "Interstellar", Genre = "Sci-Fi, Драма", Description = "Пътуване през червейна дупка в търсене на нов дом.", ImageUrl = "/uploads/posters/interstellar.jpg" },
                    new Movie { Title = "Joker", Genre = "Драма, Трилър", Description = "Психологическото пропадане на Артър Флек.", ImageUrl = "/uploads/posters/joker.jpg" },
                    new Movie { Title = "Spider-Man", Genre = "Анимация, Екшън", Description = "Майлс Моралес пътува през Мултивселената.", ImageUrl = "/uploads/posters/spiderman.jpg" },
                    new Movie { Title = "Poor Things", Genre = "Комедия, Фентъзи", Description = "Еволюцията на Бела Бакстър.", ImageUrl = "/uploads/posters/poorthings.jpg" },
                    new Movie { Title = "The Godfather", Genre = "Криминален, Драма", Description = "Историята на фамилия Корлеоне.", ImageUrl = "/uploads/posters/godfather.jpg" }
                };
                await context.Movies.AddRangeAsync(movies);
                await context.SaveChangesAsync();
            }

            
            if (!await context.Cinemas.AnyAsync())
            {
                var cinemas = new List<CinemaModel>
                {
                    new CinemaModel { Name = "Cinema City Paradise", City = "sofia", Address = "Paradise Center" },
                    new CinemaModel { Name = "Arena Mall of Sofia", City = "sofia", Address = "Mall of Sofia" },
                    new CinemaModel { Name = "Cinema City Mall Plovdiv", City = "plovdiv", Address = "Mall Plovdiv" },
                    new CinemaModel { Name = "Cinema City Panorama", City = "pleven", Address = "Panorama Mall" },
                    new CinemaModel { Name = "Кино Арена Плевен", City = "pleven", Address = "ул. Цар Борис III" },
                    new CinemaModel { Name = "Cinema City Delta Planet", City = "varna", Address = "Delta Planet Mall" }
                };
                await context.Cinemas.AddRangeAsync(cinemas);
                await context.SaveChangesAsync();
            }

            
            if (!await context.Rooms.AnyAsync())
            {
                var cinemas = await context.Cinemas.ToListAsync();
                foreach (var c in cinemas)
                {
                    context.Rooms.Add(new Room { Name = "Зала 1 - IMAX", CinemaId = c.Id, TotalSeats = 120 });
                    context.Rooms.Add(new Room { Name = "Зала 2 - Standard", CinemaId = c.Id, TotalSeats = 80 });
                    context.Rooms.Add(new Room { Name = "Зала 3 - VIP", CinemaId = c.Id, TotalSeats = 40 });
                }
                await context.SaveChangesAsync();
            }

            
            if (!await context.Showtimes.AnyAsync())
            {
                var movies = await context.Movies.ToListAsync();
                var cinemas = await context.Cinemas.ToListAsync();
                var random = new Random();

                foreach (var movie in movies)
                {
                    foreach (var cinema in cinemas)
                    {
                        
                        var roomsInCinema = await context.Rooms.Where(r => r.CinemaId == cinema.Id).ToListAsync();
                        
                        
                        int[] baseHours = { 13, 17, 21 };

                        for (int i = 0; i < baseHours.Length; i++)
                        {
                            
                            var room = roomsInCinema[i % roomsInCinema.Count];
                            
                            int randomMinutes = random.Next(0, 4) * 15;
                            DateTime showTime = DateTime.UtcNow.Date.AddHours(baseHours[i]).AddMinutes(randomMinutes);

                            if (showTime < DateTime.UtcNow) showTime = showTime.AddDays(1);

                            context.Showtimes.Add(new Showtime 
                            { 
                                MovieId = movie.Id, 
                                CinemaId = cinema.Id, 
                                RoomId = room.Id, 
                                StartTime = showTime, 
                                HallNumber = room.Name, 
                                Price = room.Name.Contains("VIP") ? 25.00m : (room.Name.Contains("IMAX") ? 20.00m : 14.00m)
                            });
                        }
                    }
                }
                await context.SaveChangesAsync();
            }
        }
    }
}