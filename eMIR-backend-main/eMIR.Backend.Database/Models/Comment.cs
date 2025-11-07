using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace eMIR.Backend.Database.Models
{
    public class Comment
    {

        [Key]
        public Guid PostId { get; set; }

        public string Content { get; set; }

        public DateTime DatePosted { get; set; }

        [ForeignKey(nameof(Team.TeamId))]
        public Team Team { get; set; }

        [ForeignKey(nameof(User.UserId))]
        public User User { get; set; }

    }
}
