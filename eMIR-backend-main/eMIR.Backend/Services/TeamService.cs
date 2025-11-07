using eMIR.Backend.Database.DbContext;
using eMIR.Backend.Database.Models;
using eMIR.Backend.Repositories;
using Microsoft.EntityFrameworkCore;

namespace eMIR.Backend.Services
{
    public class TeamService
    {
        private readonly ITeamRepository myTeamRepository;
        private readonly EmirContext myEmirContext;
        private readonly IUserRepository myUserRepository;

        public TeamService(ITeamRepository teamRepository, IUserRepository userRepository, EmirContext emirContext)
        {
            myTeamRepository = teamRepository;
            myUserRepository = userRepository;
            myEmirContext = emirContext;
        }

        public async Task<bool> TeamWithIdExists(Guid teamId)
        {
            var foundTeamId = await myEmirContext.Teams
                .Where(x => x.TeamId == teamId)
                .Select(x => x.TeamId)
                .FirstOrDefaultAsync();

            return foundTeamId != Guid.Empty;
        }

        public async Task AddTeamAsync(Team team)
        {
            await myTeamRepository.AddTeamAsync(team);
        }
        public async Task<Team> GetTeamByIdAsync(Guid id)
        {
            return await myTeamRepository.GetTeamByIdAsync(id);
        }

        public async Task<List<Team>> GetTeamsAsync()
        {
            return await myTeamRepository.GetTeamsAsync();
        }

        public async Task RemoveTeamByIdAsync(Guid id)
        {
            await myTeamRepository.RemoveTeamByIdAsync(id);
        }

        public async Task UpdateTeam(Team team)
        {

            await myTeamRepository.UpdateTeam(team);
        }

        public async Task<List<User>> GetJoinedUsersFromTeam(Guid teamId)
        {
            return await myTeamRepository.GetJoinedUsersFromTeam(teamId);
        }

        public async Task<List<Team>> GetTeamsById(List<Guid> ids)
        {
            return await myTeamRepository.GetTeamsById(ids);
        }
    }
}
