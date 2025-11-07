using AutoMapper;
using eMIR.Backend.Database.DbContext;
using eMIR.Backend.Database.Models;
using Microsoft.EntityFrameworkCore;


namespace eMIR.Backend.Repositories.Core
{
    public class MeetingOccurenceRepository : IMeetingOccurrenceRepository
    {
        private readonly EmirContext myEmirContext;
        private readonly ITeamRepository myTeamRepository;
        private readonly IUserRepository myUserRepository;
        private readonly IMapper _mapper;
        public MeetingOccurenceRepository(EmirContext emirContext, ITeamRepository teamRepository, IUserRepository userRepository, IMapper mapper)
        {
            myEmirContext = emirContext;
            myTeamRepository = teamRepository;
            myUserRepository = userRepository;
            _mapper = mapper;
        }

        public async Task AddMeetingOccurrenceForTeam(Guid teamId, MeetingOccurrence meetingOccurence)
        {
            var users = await myTeamRepository.GetJoinedUsersFromTeam(teamId);
            var newMeetingOccurence = MeetingOccurrence.CreateMeetingOccurrence();

            newMeetingOccurence.TeamId = teamId;

            newMeetingOccurence.OccurrenceDate = meetingOccurence.OccurrenceDate;

            myEmirContext.MeetingOccurrences.Add(newMeetingOccurence);

            await myEmirContext.SaveChangesAsync();
        }


        public async Task EditMeetingOccurrenceForTeam(Guid teamId, DateTime occurrence, DateTime newOccurrence)
        {
            var foundMeetingOccurrence = await myEmirContext.MeetingOccurrences.Where(x => x.TeamId == teamId && x.OccurrenceDate == occurrence).FirstOrDefaultAsync();

            if (foundMeetingOccurrence is null)
            {
                throw new Exception("There are no meeting occurences for the given team or occurence!");
            }

            foundMeetingOccurrence.OccurrenceDate = newOccurrence;

            await myEmirContext.SaveChangesAsync();
        }

        public async Task DeleteMeetingOccurranceForTeam(Guid teamId, DateTime occurrence)
        {
            var foundMeetingOccurrence = await myEmirContext.MeetingOccurrences.Where(x => x.TeamId == teamId && x.OccurrenceDate == occurrence).FirstOrDefaultAsync();

            if (foundMeetingOccurrence is null)
            {
                throw new Exception("There are no meeting occurences for the given team or occurence!");
            }

            myEmirContext.MeetingOccurrences.Remove(foundMeetingOccurrence);

            await myEmirContext.SaveChangesAsync();

        }

        public async Task AddUsersToSpecificOccurrence(Guid teamId, DateTime occurrence, List<Guid> userIds)
        {
            var foundMeetingOccurrence = await myEmirContext.MeetingOccurrences
                .Include(x => x.Users)
                .Where(x => x.TeamId == teamId && x.OccurrenceDate == occurrence)
                .FirstOrDefaultAsync();

            if (foundMeetingOccurrence == null)
            {
                throw new Exception("There are no meeting occurrences for the given team or occurrence!");
            }

            var users = await myUserRepository.GetUsersByIds(userIds);

            if (users.Count == 0)
            {
                throw new Exception($"No users found with given userIds!");
            }

            foreach (var user in users)
            {

                if (!user.Teams.Any(team => team.TeamId == teamId))
                {
                    throw new Exception($"User is not assigned to the given team! (teamId: {teamId})");
                }

                foundMeetingOccurrence.Users.Add(user);
            }

            await myEmirContext.SaveChangesAsync();
        }

        public async Task RemoveUsersFromSpecificOccurrance(Guid teamId, DateTime occurrence, List<Guid> userIds)
        {
            var foundMeetingOccurrence = await myEmirContext.MeetingOccurrences.Include(x => x.Users).Where(x => x.TeamId == teamId && x.OccurrenceDate == occurrence).FirstOrDefaultAsync();

            if (foundMeetingOccurrence is null)
            {
                throw new Exception("There are no meeting occurences for the given team or occurence!");
            }
            var users = await myUserRepository.GetUsersByIds(userIds);

            if (users.Count != userIds.Count)
            {
                throw new Exception("Invalid user id");
            }
            foundMeetingOccurrence.Users = foundMeetingOccurrence.Users.Except(users).ToList();
            await myEmirContext.SaveChangesAsync();

        }

        public async Task<Dictionary<DateTime, bool>> GetSpecificUserAttendancesForTeam(Guid userId, Guid teamId)
        {
            var foundUser = await myUserRepository.GetUserByIdAsync(userId);

            if (foundUser is null)
            {
                throw new Exception($"User with UserID: {userId} is not a valid user!");
            }

            var attendances = new Dictionary<DateTime, bool>();

            var meetingOccurrences = await myEmirContext.MeetingOccurrences.Include(x => x.Users).ToListAsync();

            meetingOccurrences = meetingOccurrences.Where(x => x.TeamId == teamId).ToList();

            foreach (var meetingOccurrence in meetingOccurrences)
            {
                if (meetingOccurrence.Users.Count == 0)
                {
                    attendances[meetingOccurrence.OccurrenceDate] = false;
                    continue;
                }
                if (meetingOccurrence.Users.Contains(foundUser))
                {
                    attendances[meetingOccurrence.OccurrenceDate] = true;
                    continue;
                }
                attendances[meetingOccurrence.OccurrenceDate] = false;
            }

            return attendances;
        }

        public async Task<List<MeetingOccurrence>> GetMeetingOccurrencesWithUsersForTeam(Guid teamId)
        {

            var foundTeam = await myTeamRepository.GetTeamByIdAsync(teamId);

            if (foundTeam is null)
            {
                throw new Exception("Team cannot be found");
            }

            return await myEmirContext.MeetingOccurrences.Include(x => x.Users).Where(x => x.TeamId == teamId).ToListAsync();

        }

    }
}