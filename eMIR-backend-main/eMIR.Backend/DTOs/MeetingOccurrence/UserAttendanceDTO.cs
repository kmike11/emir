namespace eMIR.Backend.DTOs.MeetingOccurrence
{
    public class UserAttendanceDTO
    {
        public required DateTime Date { get; set; }
        public required bool Attended { get; set; }
    }
}
