namespace eMIR.Backend.DTOs.Team
{
    public class UpdateTeamDTO
    {
        public required Guid TeamId { get; set; }
        public string? Name { get; set; }
        public string? ProjectName { get; set; }
        public string? ProjectDescription { get; set; }
        public string? GithubLink { get; set; }
    }
}
