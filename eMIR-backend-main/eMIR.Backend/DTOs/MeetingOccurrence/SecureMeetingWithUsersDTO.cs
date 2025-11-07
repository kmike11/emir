using eMIR.Backend.DTOs.User;

namespace eMIR.Backend.DTOs.MeetingOccurrence
{
    public class SecureMeetingWithUsersDTO
    {
        public required DateTime Occurance { get; set; }
        public List<SecureGetUserDTO>? Users { get; set; } = new();
    }
}
