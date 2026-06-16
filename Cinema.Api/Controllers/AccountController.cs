using Cinema.Api.Models;
using Cinema.Api.Services;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Cinema.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AccountController : ControllerBase {
    private readonly UserManager<AppUser> _userManager;
    private readonly SignInManager<AppUser> _signInManager;
    private readonly ITokenService _tokenService;

    public AccountController(UserManager<AppUser> userManager, SignInManager<AppUser> signInManager, ITokenService tokenService) {
        _userManager = userManager;
        _signInManager = signInManager;
        _tokenService = tokenService;
    }

    [HttpPost("login")]
    public async Task<ActionResult<UserDto>> Login(LoginDto loginDto) {
        var user = await _userManager.FindByEmailAsync(loginDto.Email);
        if (user == null) return Unauthorized("Невалиден имейл или парола.");

        var result = await _signInManager.CheckPasswordSignInAsync(user, loginDto.Password, false);
        if (result.Succeeded) {
            return new UserDto {
                DisplayName = user.DisplayName,
                Token = _tokenService.CreateToken(user),
                Email = user.Email!
            };
        }
        return Unauthorized("Невалиден имейл или парола.");
    }

    [HttpPost("register")]
    public async Task<ActionResult<UserDto>> Register(RegisterDto registerDto) {
        if (await _userManager.Users.AnyAsync(x => x.Email == registerDto.Email))
            return BadRequest("Имейлът вече е зает.");

        var user = new AppUser {
            DisplayName = registerDto.DisplayName,
            Email = registerDto.Email,
            UserName = registerDto.Email
        };

        var result = await _userManager.CreateAsync(user, registerDto.Password);
        if (result.Succeeded) {
            return new UserDto {
                DisplayName = user.DisplayName,
                Token = _tokenService.CreateToken(user),
                Email = user.Email!
            };
        }
        return BadRequest(result.Errors);
    }
}


public class LoginDto { public string Email { get; set; } = ""; public string Password { get; set; } = ""; }
public class RegisterDto { public string DisplayName { get; set; } = ""; public string Email { get; set; } = ""; public string Password { get; set; } = ""; }
public class UserDto { public string DisplayName { get; set; } = ""; public string Token { get; set; } = ""; public string Email { get; set; } = ""; }