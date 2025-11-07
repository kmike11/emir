using eMIR.Backend.Database.Models;

namespace eMIR.Backend.Repositories
{
    public interface ITeamRepository
    {
        public Task AddTeamAsync(Team team);

        public Task<Team> GetTeamByIdAsync(Guid id);

        public Task<List<Team>> GetTeamsAsync();

        public Task RemoveTeamByIdAsync(Guid id);

        public Task UpdateTeam(Team team);
        public Task<List<Team>> GetTeamsById(List<Guid> ids);

        public Task<List<User>> GetJoinedUsersFromTeam(Guid teamId);
    }
}
