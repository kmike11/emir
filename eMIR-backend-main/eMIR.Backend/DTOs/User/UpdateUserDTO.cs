using System.ComponentModel.DataAnnotations;

namespace eMIR.Backend.DTOs.User
{
        public class UpdateUserDTO
        {
                public Guid UserId { get; set; }

                public string? Name { get; set; }

                public string? Role { get; set; }

                [EmailAddress]
                public string? Email { get; set; }

                public string? PhoneNumber { get; set; }
                public byte[]? ProfilePic { get; set; }
                public bool? HasScholarship { get; set; }
                public int? NumberOfSemesters { get; set; }
                public List<Guid>? TeamIds { get; set; }
        }
}
