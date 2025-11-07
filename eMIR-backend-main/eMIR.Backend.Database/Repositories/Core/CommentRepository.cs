using eMIR.Backend.Database.DbContext;
using eMIR.Backend.Database.Models;
using Microsoft.EntityFrameworkCore;

namespace eMIR.Backend.Repositories
{
    public class CommentRepository : ICommentRepository
    {

        private readonly EmirContext myEmirContext;

        private readonly ITeamRepository myTeamRepository;

        private readonly IUserRepository myUserRepostory;

        public CommentRepository(EmirContext emirContext, ITeamRepository teamRepository, IUserRepository userRepostory)
        {

            myEmirContext = emirContext;
            myTeamRepository = teamRepository;
            myUserRepostory = userRepostory;
        }

        public CommentRepository(EmirContext context)
        {
            myEmirContext = context;
        }

        public async Task AddCommentAsync(Comment comment)
        {
            await myEmirContext.Comments.AddAsync(comment);
            await myEmirContext.SaveChangesAsync();
        }

        public async Task<Comment?> GetCommentByIdAsync(Guid id)
        {
            return await myEmirContext.Comments.Include(c => c.Team).Include(c => c.User).FirstOrDefaultAsync(x => x.PostId == id);
        }

    }
}
