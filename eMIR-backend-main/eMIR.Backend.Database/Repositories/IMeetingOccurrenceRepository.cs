using eMIR.Backend.Database.Models;

namespace eMIR.Backend.Repositories
{
    public interface IMeetingOccurrenceRepository
    {
        public Task AddMeetingOccurrenceForTeam(Guid teamId, MeetingOccurrence meetingOccurence);

        public Task EditMeetingOccurrenceForTeam(Guid teamId, DateTime occurrence, DateTime newOccurrence);

        public Task DeleteMeetingOccurranceForTeam(Guid teamId, DateTime occurrence);
        public Task AddUsersToSpecificOccurrence(Guid teamId, DateTime occurrence, List<Guid> userIds);

        public Task RemoveUsersFromSpecificOccurrance(Guid teamId, DateTime occurrence, List<Guid> userIds);

        public Task<Dictionary<DateTime, bool>> GetSpecificUserAttendancesForTeam(Guid userId, Guid teamId);

        public Task<List<MeetingOccurrence>> GetMeetingOccurrencesWithUsersForTeam(Guid teamId);
    }
}
