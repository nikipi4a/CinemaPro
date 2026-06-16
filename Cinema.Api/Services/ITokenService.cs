using Cinema.Api.Models;

namespace Cinema.Api.Services;

public interface ITokenService
{
    string CreateToken(AppUser user);
}