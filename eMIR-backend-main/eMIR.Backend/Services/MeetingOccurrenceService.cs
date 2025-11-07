using eMIR.Backend.DTOs.MeetingOccurrence;
using eMIR.Backend.Database.Models;
using eMIR.Backend.Repositories;

namespace eMIR.Backend.Services
{
    public class MeetingOccurrenceService
    {
        private readonly IMeetingOccurrenceRepository myMeetingOccurrenceRepository;

        public MeetingOccurrenceService(IMeetingOccurrenceRepository meetingOccurrenceRepository)
        {
            myMeetingOccurrenceRepository = meetingOccurrenceRepository;
        }

        public async Task AddMeetingOccurrenceForTeam(Guid teamId, MeetingOccurrence meetingOccurrence)
        {
            await myMeetingOccurrenceRepository.AddMeetingOccurrenceForTeam(teamId, meetingOccurrence);
        }

        public async Task AddUsersToSpecificOccurrence(Guid teamId, DateTime occurrence, List<Guid> userIds)
        {
            await myMeetingOccurrenceRepository.AddUsersToSpecificOccurrence(teamId, occurrence, userIds);
        }

        public async Task DeleteMeetingOccurranceForTeam(Guid teamId, DateTime occurrence)
        {
            await myMeetingOccurrenceRepository.DeleteMeetingOccurranceForTeam(teamId, occurrence);
        }

        public async Task EditMeetingOccurrenceForTeam(Guid teamId, DateTime occurrence, DateTime newOccurrence)
        {
            await myMeetingOccurrenceRepository.EditMeetingOccurrenceForTeam(teamId, occurrence, newOccurrence);
        }

        public async Task<Dictionary<DateTime, bool>> GetSpecificUserAttendances(Guid userId, Guid teamId)
        {
            return await myMeetingOccurrenceRepository.GetSpecificUserAttendancesForTeam(userId, teamId);
        }

        public async Task<List<MeetingOccurrence>> GetMeetingOccurrencesWithUsersForTeam(Guid teamId)
        {
            return await myMeetingOccurrenceRepository.GetMeetingOccurrencesWithUsersForTeam(teamId);
        }

        public async Task RemoveUsersFromSpecificOccurrance(Guid teamId, DateTime occurrence, List<Guid> userIds)
        {
            await myMeetingOccurrenceRepository.RemoveUsersFromSpecificOccurrance(teamId, occurrence, userIds);
        }
    }
}
