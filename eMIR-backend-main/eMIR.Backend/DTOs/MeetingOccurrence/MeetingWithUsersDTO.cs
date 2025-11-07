using eMIR.Backend.DTOs.User;

namespace eMIR.Backend.DTOs.MeetingOccurrence
{
    public class MeetingWithUsersDTO
    {
        public required DateTime Occurance { get; set; }
        public required List<GetUserDTO> Users { get; set; } = new();
    }
}
