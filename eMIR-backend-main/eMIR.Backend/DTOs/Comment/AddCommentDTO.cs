namespace eMIR.Backend.DTOs.Comment
{
    public class AddCommentDTO
    {

        public Guid TeamId { get; set; }
        public Guid UserId { get; set; }
        public string Content { get; set; }
        public DateTime DatePosted { get; set; }

    }
}
