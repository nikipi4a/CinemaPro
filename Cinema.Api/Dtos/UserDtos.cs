using System.ComponentModel.DataAnnotations;

namespace Cinema.Api.Dtos;

public class RegisterDto
{
    [Required(ErrorMessage = "Имейлът е задължителен!")]
    [EmailAddress(ErrorMessage = "Невалиден имейл формат!")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Паролата е задължителна!")]
    [MinLength(6, ErrorMessage = "Паролата трябва да е поне 6 символа.")]
    public string Password { get; set; } = string.Empty;

    [Required(ErrorMessage = "Името е задължително!")]
    public string FirstName { get; set; } = string.Empty;

    [Required(ErrorMessage = "Фамилията е задължителна!")]
    public string LastName { get; set; } = string.Empty;
}

public class LoginDto
{
    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    public string Password { get; set; } = string.Empty;
}

public class UserDto
{
    public string Email { get; set; } = string.Empty;
    public string Token { get; set; } = string.Empty;
}