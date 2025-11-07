namespace eMIR.Backend.DTOs.User
{
    public class UpdateUserProfilePictureDTO
    {
        public required Guid UserId { get; set; }
        public required byte[] ProfilePic { get; set; }
    }
}
