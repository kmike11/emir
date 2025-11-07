using eMIR.Backend.Database.Models;

namespace eMIR.Backend.Repositories
{
    public interface IUserRepository
    {
        public Task<List<User>> GetUsersAsync();

        public Task<User> GetUserByIdAsync(Guid id);

        public Task<List<User>> GetUsersByIds(List<Guid> ids);

        public Task<List<User>> GetUsersByRoleAsync(string role);

        public Task AddUserAsync(User user);

        public Task RemoveUserByIdAsync(Guid id);

        public Task UpdateUser(User updatedUser);

        public Task<User?> GetUserByEmailAsync(string email);

    }
}