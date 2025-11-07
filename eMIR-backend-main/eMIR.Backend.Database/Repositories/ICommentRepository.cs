using eMIR.Backend.Database.Models;

namespace eMIR.Backend.Repositories
{
    public interface ICommentRepository
    {

        public Task AddCommentAsync(Comment comment);

        public Task<Comment?> GetCommentByIdAsync(Guid id);

    }
}
