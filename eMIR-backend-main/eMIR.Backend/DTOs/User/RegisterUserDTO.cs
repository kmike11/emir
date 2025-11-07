using System.ComponentModel.DataAnnotations;

namespace eMIR.Backend.DTOs.User
{
    public class RegisterUserDTO
    {
        public required string Name { get; set; }

        [EmailAddress]
        public required string Email { get; set; }

        public required string Password { get; set; }
    }
}
