using Microsoft.AspNetCore.Identity;

namespace Cinema.Api.Models;

public class AppUser : IdentityUser
{
    
    public string DisplayName { get; set; } = string.Empty;
}