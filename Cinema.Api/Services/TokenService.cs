using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Cinema.Api.Models;
using Microsoft.IdentityModel.Tokens;

namespace Cinema.Api.Services;

public class TokenService : ITokenService 
{
    private readonly SymmetricSecurityKey _key;
    
    public TokenService(IConfiguration config) 
    {
        
        _key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(config["TokenKey"] ?? "Super_Secret_CinemaPro_Key_Which_Is_At_Least_64_Characters_Long_12345!"));
    }

    public string CreateToken(AppUser user) 
    {
        var claims = new List<Claim> 
        {
            new Claim(ClaimTypes.Name, user.UserName!),
            new Claim(ClaimTypes.NameIdentifier, user.Id),
            new Claim(ClaimTypes.Email, user.Email!)
        };

        var creds = new SigningCredentials(_key, SecurityAlgorithms.HmacSha512Signature);
        var tokenDescriptor = new SecurityTokenDescriptor 
        {
            Subject = new ClaimsIdentity(claims),
            Expires = DateTime.Now.AddDays(7),
            SigningCredentials = creds
        };

        var tokenHandler = new JwtSecurityTokenHandler();
        var token = tokenHandler.CreateToken(tokenDescriptor);
        
        return tokenHandler.WriteToken(token);
    }
}