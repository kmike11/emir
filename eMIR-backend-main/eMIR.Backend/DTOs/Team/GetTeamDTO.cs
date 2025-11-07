namespace eMIR.Backend.DTOs.Team
{
    public class GetTeamDTO
    {
        public required Guid TeamId { get; set; }
        public required string Name { get; set; }
        public string? ProjectName { get; set; }
        public string? ProjectDescription { get; set; }
        public byte[]? Picture { get; set; }
        public string? GithubLink { get; set; }
        public required List<Guid> JoinedUsersId { get; set; }
    }
}
