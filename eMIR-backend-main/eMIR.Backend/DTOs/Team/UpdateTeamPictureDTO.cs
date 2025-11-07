namespace eMIR.Backend.DTOs.Team
{
    public class UpdateTeamPictureDTO
    {
        public required Guid TeamId { get; set; }
        public required byte[] Picture { get; set; } 
    }
}
