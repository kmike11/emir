using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace eMIR.Backend.DTOs.User
{
    public class ChangePasswordDto
    {
        public required Guid UserId { get; set; }
        public required string Email { get; set; }
        public required string OldPassword { get; set; }
        public required string NewPassword { get; set; }
    }
}