using eMIR.Backend.Database.DbContext;
using eMIR.Backend.Database.Models;
using eMIR.Backend.DTOs.User;
using eMIR.Backend.Repositories;
using Microsoft.AspNetCore.Cryptography.KeyDerivation;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;


namespace eMIR.Backend.Services
{
    public class UserService
    {
        private readonly IUserRepository myUserRepository;
        private readonly IConfiguration myConfiguration;
        private readonly EmirContext myEmirContext;

        public UserService(IUserRepository userRepository, IConfiguration configuration, EmirContext emirContext)
        {
            myUserRepository = userRepository;
            myConfiguration = configuration;
            myEmirContext = emirContext;
        }

        public async Task<bool> UserWithIdExists(Guid userId)
        {
            var foundUserId = await myEmirContext.Users
                .Where(x => x.UserId == userId)
                .Select(x => x.UserId)
                .FirstOrDefaultAsync();

            return foundUserId != Guid.Empty;
        }

        public async Task<string> LoginAsync(LoginDTO loginModel)
        {
            var user = await GetUserByEmailAsync(loginModel.Email);

            if (user == null || !VerifyPassword(loginModel.Password, user.Password))
            {
                throw new Exception("Unauthorized");
            }

            var jwtKey = myConfiguration["AppSettings:Jwt:Key"];
            var jwtIssuer = myConfiguration["AppSettings:Jwt:Issuer"];
            var jwtAudience = myConfiguration["AppSettings:Jwt:Audience"];

            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, user.UserId.ToString()),
                new Claim(ClaimTypes.Email, user.Email),
                new Claim(ClaimTypes.Role, user.Role)
                // Add other claims as needed
            };

            if (string.IsNullOrWhiteSpace(jwtKey))
            {
                throw new Exception("jwtKey cannot be found in appsettings!");
            }

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: jwtIssuer,
                audience: jwtAudience,
                claims: claims,
                expires: DateTimeOffset.UtcNow.AddDays(7).DateTime,
                signingCredentials: creds
            );

            var tokenString = new JwtSecurityTokenHandler().WriteToken(token);

            return tokenString;
        }



        private bool VerifyPassword(string enteredPassword, string hashedPassword)
        {
            // Extract the salt from the stored hashed password
            var parts = hashedPassword.Split('.', 2);
            if (parts.Length != 2)
            {
                return false;
            }

            var salt = Convert.FromBase64String(parts[0]);
            var storedHash = Convert.FromBase64String(parts[1]);

            // Hash the entered password using the stored salt
            var enteredHash = KeyDerivation.Pbkdf2(
                password: enteredPassword,
                salt: salt,
                prf: KeyDerivationPrf.HMACSHA256,
                iterationCount: 10000,
                numBytesRequested: 256 / 8
            );

            // Compare the entered hash with the stored hash
            var result = storedHash.SequenceEqual(enteredHash);
            return result;
        }

        public async Task<User> GetUserByEmailAsync(string email)
        {
            var user = await myUserRepository.GetUserByEmailAsync(email);
            if (user == null)
            {
                throw new Exception("There is no user registered with the given email address!");
            }
            return user;
        }

        public async Task<List<User>> GetUsersAsync()
        {
            var users = await myUserRepository.GetUsersAsync();
            return users;
        }

        public async Task<bool> UpdateUserRole(Guid id, string role)
        {
            var user = await GetUserByIdAsync(id);
            if (user == null)
            {
                return false;
            }

            user.Role = role;
            await UpdateUser(user);
            return true;
        }

        public async Task<User> GetUserByIdAsync(Guid id)
        {
            return await myUserRepository.GetUserByIdAsync(id);
        }

        public async Task<List<User>> GetUsersByRoleAsync(string role)
        {
            return await myUserRepository.GetUsersByRoleAsync(role);
        }

        public async Task AddUserAsync(User user)
        {
            var existingUser = await myUserRepository.GetUserByEmailAsync(user.Email);
            if (existingUser != null)
            {
                throw new Exception($"User with email: {user.Email} already exists!");
            }

            await myUserRepository.AddUserAsync(user);
        }

        public async Task RemoveUserByIdAsync(Guid id)
        {
            await myUserRepository.RemoveUserByIdAsync(id);
        }

        public async Task UpdateUser(User updatedUser)
        {
            await myUserRepository.UpdateUser(updatedUser);
        }

        public async Task ChangePasswordAsync(ChangePasswordDto changePasswordDto)
        {
            var user = await GetUserByEmailAsync(changePasswordDto.Email);

            if (user == null || !VerifyPassword(changePasswordDto.OldPassword, user.Password))
            {
                throw new Exception("Unauthorized");
            }

            User newUser = User.CreateUser(changePasswordDto.NewPassword);

            user.Password = newUser.Password;

            await myUserRepository.UpdateUser(user);

        }
    }
}
