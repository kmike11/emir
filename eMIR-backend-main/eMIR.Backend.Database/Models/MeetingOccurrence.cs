using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace eMIR.Backend.Database.Models
{
    public class MeetingOccurrence
    {
        public static MeetingOccurrence CreateMeetingOccurrence()
        {
            return new MeetingOccurrence
            {
                OccurrenceId = Guid.NewGuid()
            };
        }

        public MeetingOccurrence()
        {
        }

        [Key]
        public Guid OccurrenceId { get; set; }
        [ForeignKey(nameof(Team.TeamId))]
        public Guid TeamId { get; set; }
        public DateTime OccurrenceDate { get; set; }

        public List<User> Users { get; set; } = new();

    }
}
