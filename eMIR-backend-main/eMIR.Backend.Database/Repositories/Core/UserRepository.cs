using eMIR.Backend.Database.DbContext;
using eMIR.Backend.Database.Models;
using eMIR.Backend.Repositories;
using Microsoft.EntityFrameworkCore;

public class UserRepository : IUserRepository
{
    private readonly EmirContext myEmirContext;

    public UserRepository(EmirContext emirContext)
    {
        myEmirContext = emirContext;
    }

    public async Task AddUserAsync(User user)
    {
        await myEmirContext.Users.AddAsync(user);
        await myEmirContext.SaveChangesAsync();

    }

    public async Task<User> GetUserByIdAsync(Guid id)
    {
        var foundUser = await myEmirContext.Users.Include(u => u.Teams).FirstOrDefaultAsync(x => x.UserId == id);

        if (foundUser is not null)
        {
            return foundUser;
        }
        else
        {
            throw new Exception("User cannot be found!");
        }
    }
    public async Task<List<User>> GetUsersByIds(List<Guid> ids)
    {
        return await myEmirContext.Users.Include(x => x.Teams).Where(x => ids.Contains(x.UserId)).ToListAsync();
    }

    public async Task<List<User>> GetUsersAsync()
    {
        return await myEmirContext.Users.Include(u => u.Teams).ToListAsync();
    }

    public async Task<List<User>> GetUsersByRoleAsync(string role)
    {
        List<User> filteredUsers = await myEmirContext.Users.Include(x => x.Teams).Include(x => x.Meetings).Where(x => x.Role == role).ToListAsync();

        if (filteredUsers.Count == 0 || filteredUsers is null)
        {
            throw new Exception($"Users with role: {role} cannot be found!");
        }

        return filteredUsers;
    }

    public async Task RemoveUserByIdAsync(Guid id)
    {
        var foundUser = await myEmirContext.Users.FirstOrDefaultAsync(x => x.UserId == id);

        if (foundUser is not null)
        {
            myEmirContext.Users.Remove(foundUser);
            await myEmirContext.SaveChangesAsync();
        }
        else
        {
            throw new Exception("User cannot be found!");
        }
    }

    public async Task UpdateUser(User updatedUser)
    {
        myEmirContext.Update(updatedUser);
        await myEmirContext.SaveChangesAsync();
    }

    public async Task<User?> GetUserByEmailAsync(string email)
    {
        return await myEmirContext.Users.FirstOrDefaultAsync(x => x.Email == email);
    }

}