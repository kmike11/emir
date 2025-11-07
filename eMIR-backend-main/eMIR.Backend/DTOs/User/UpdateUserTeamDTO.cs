using System.ComponentModel.DataAnnotations;

namespace eMIR.Backend.DTOs.User
{
        public class UpdateUserTeamDTO
        {
                public Guid UserId { get; set; }
                public List<Guid>? TeamIds { get; set; }
        }
}
