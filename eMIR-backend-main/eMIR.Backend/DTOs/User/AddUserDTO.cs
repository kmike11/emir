using System.ComponentModel.DataAnnotations;

namespace eMIR.Backend.DTOs.User
{
    public class AddUserDTO
    {
        public required string Name { get; set; }

        public required string Role { get; set; }

        [EmailAddress]
        public required string Email { get; set; }

        public required string Password { get; set; }

        public string? PhoneNumber { get; set; }

        public bool? HasScholarship { get; set; }
        public int? NumberOfSemesters { get; set; }
        public byte[]? ProfilePic { get; set; }

        public List<Guid>? TeamIds { get; set; }
    }
}
