namespace eMIR.Backend.DTOs.Comment
{
    public class GetCommentDTO
    {

        public Guid PostId { get; set; }
        public Guid TeamId { get; set; }
        public Guid UserId { get; set; }
        public string Content { get; set; }
        public DateTime DatePosted { get; set; }

    }
}
