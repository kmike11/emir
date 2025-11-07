using eMIR.Backend.Database.Models;
using Microsoft.EntityFrameworkCore;

namespace eMIR.Backend.Database.DbContext
{
    public class EmirContext : Microsoft.EntityFrameworkCore.DbContext
    {
        protected override void OnConfiguring(DbContextOptionsBuilder options)
        {
            var server = Environment.GetEnvironmentVariable("DATABASE_HOST") ?? "localhost";
            var database = Environment.GetEnvironmentVariable("DATABASE_NAME") ?? "emir";
            var userId = Environment.GetEnvironmentVariable("DATABASE_USER") ?? "sa";
            var password = Environment.GetEnvironmentVariable("DATABASE_PASSWORD") ?? "1Secure*Password1";
            var connectionString = $"Server={server};Database={database};User Id={userId};Password={password};TrustServerCertificate=true;";

            options.UseSqlServer(connectionString);
        }

        public DbSet<User> Users { get; init; }
        public DbSet<Team> Teams { get; init; }
        public DbSet<MeetingOccurrence> MeetingOccurrences { get; init; }
        public DbSet<Comment> Comments { get; init; }

    }
}
