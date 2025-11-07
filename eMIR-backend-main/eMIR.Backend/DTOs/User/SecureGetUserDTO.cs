using System.ComponentModel.DataAnnotations;

namespace eMIR.Backend.DTOs.User
{
    public class SecureGetUserDTO
    {
        public required Guid UserId { get; set; }
        public required string Name { get; set; }

        public required string Role { get; set; }

        public required string Email { get; set; }
        public byte[]? ProfilePic { get; set; }
    }
}
