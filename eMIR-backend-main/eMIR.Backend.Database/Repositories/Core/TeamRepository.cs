using eMIR.Backend.Database.DbContext;
using eMIR.Backend.Database.Models;
using Microsoft.EntityFrameworkCore;

namespace eMIR.Backend.Repositories
{
    public class TeamRepository : ITeamRepository
    {
        private readonly EmirContext myEmirContext;

        private readonly IUserRepository myUserRepository;

        public TeamRepository(EmirContext emirContext, IUserRepository userRepository)
        {
            myEmirContext = emirContext;
            myUserRepository = userRepository;
        }

        public async Task AddTeamAsync(Team team)
        {
            await myEmirContext.Teams.AddAsync(team);
            await myEmirContext.SaveChangesAsync();
        }

        public async Task<Team> GetTeamByIdAsync(Guid id)
        {
            var foundTeam = await myEmirContext.Teams.Include(t => t.Users).FirstOrDefaultAsync(x => x.TeamId == id);
            if (foundTeam is not null)
            {
                return foundTeam;
            }
            else
            {
                throw new Exception($"Team with ID: {id} cannot be found!");
            }
        }
        public async Task<List<Team>> GetTeamsAsync()
        {
            var teams = await myEmirContext.Teams.Include(t => t.Users).ToListAsync();
            return teams;
        }

        public async Task RemoveTeamByIdAsync(Guid id)
        {
            var foundTeam = await myEmirContext.Teams.FirstOrDefaultAsync(x => x.TeamId == id);

            if (foundTeam is not null)
            {
                myEmirContext.Teams.Remove(foundTeam);
                await myEmirContext.SaveChangesAsync();
            }
            else
            {
                throw new Exception($"Team with ID: {id} cannot be found!");
            }
        }

        public async Task UpdateTeam(Team team)
        {
            /*var foundTeam = myEmirContext.Teams.FirstOrDefault(x => x.TeamId == id);

            if (foundTeam is not null)
            {
                foundTeam.Name = updatedTeam.Name ?? foundTeam.Name;
                foundTeam.ProjectName = updatedTeam.ProjectName ?? foundTeam.ProjectName;
                foundTeam.ProjectDescription = updatedTeam.ProjectDescription ?? foundTeam.ProjectDescription;
                foundTeam.GithubLink = updatedTeam.GithubLink ?? foundTeam.GithubLink;

                foreach (var u in updatedTeam.JoinedUserIds)
                {
                    var result = myUserRepository.GetUserByIdAsync(u);
                }

                foundTeam.JoinedUserIds = updatedTeam.JoinedUserIds ?? foundTeam.JoinedUserIds;
            */
            myEmirContext.Update(team);
            await myEmirContext.SaveChangesAsync();
            /*}
            else
            {
                throw new Exception($"Team with ID: {id} cannot be found!");
            }*/
        }

        public async Task<List<User>> GetJoinedUsersFromTeam(Guid teamId)
        {
            var foundTeam = await GetTeamByIdAsync(teamId);

            if (foundTeam is null)
            {
                throw new Exception($"Team with given Team: {teamId} cannot be found!");
            }

            //var users = myUserRepository.GetUsersAsync().Result;

            //var foundUsersInTeam = users.Where(x => x.Team != null && x.Team.TeamId == teamId).ToList();
            return foundTeam.Users;
        }

        public async Task<List<Team>> GetTeamsById(List<Guid> ids)
        {
            return await myEmirContext.Teams.Where(x => ids.Contains(x.TeamId)).ToListAsync();
        }
    }
}
