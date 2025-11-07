using Microsoft.AspNetCore.Cryptography.KeyDerivation;
using System.ComponentModel.DataAnnotations;
using System.Security.Cryptography;

namespace eMIR.Backend.Database.Models
{
    public class User
    {
        public static User CreateUser(string password)
        {
            var salt = new byte[16];
            using (var rng = RandomNumberGenerator.Create())
            {
                rng.GetBytes(salt);
            }

            return new User
            {
                UserId = Guid.NewGuid(),
                Name = string.Empty,
                Email = string.Empty,
                Role = "student",
                HasScholarship = false,
                NumberOfSemesters = 1,
                Password = HashPassword(password, salt)
            };
        }

        [Key]
        public Guid UserId { get; set; }

        public required string Name { get; set; }

        public required string Role { get; set; }

        [EmailAddress]
        public required string Email { get; set; }

        public required string Password { get; set; }

        public string? PhoneNumber { get; set; }

        public bool? HasScholarship { get; set; }

        public int? NumberOfSemesters { get; set; }

        public byte[]? ProfilePic { get; set; }

        public List<MeetingOccurrence> Meetings { get; set; } = new();

        public List<Team> Teams { get; set; } = new();

        public List<Comment> Comments { get; set; } = new();

        private static string HashPassword(string password, byte[] salt)
        {
            var hashed = KeyDerivation.Pbkdf2(
                password: password,
                salt: salt,
                prf: KeyDerivationPrf.HMACSHA256,
                iterationCount: 10000,
                numBytesRequested: 256 / 8
            );

            var combined = new byte[salt.Length + hashed.Length];
            Array.Copy(salt, 0, combined, 0, salt.Length);
            Array.Copy(hashed, 0, combined, salt.Length, hashed.Length);

            return $"{Convert.ToBase64String(salt)}.{Convert.ToBase64String(hashed)}";
        }
    }
}
