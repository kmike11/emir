using System.ComponentModel.DataAnnotations;

namespace eMIR.Backend.Database.Models
{
    public class Team
    {

        public static Team CreateTeam()
        {
            return new Team
            {
                TeamId = Guid.NewGuid(),
                Name = string.Empty,
                Users = new List<User>()
            };
        }

        [Key]
        public Guid TeamId { get; set; }
        public required string Name { get; set; }
        public string? ProjectName { get; set; }
        public string? ProjectDescription { get; set; }
        public byte[]? Picture { get; set; }
        public string? GithubLink { get; set; }
        public List<User> Users { get; set; } = new List<User>();
    }
}
