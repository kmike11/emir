using AutoMapper;
using eMIR.Backend.Database.DbContext;
using eMIR.Backend.DTOs.Comment;
using eMIR.Backend.Database.Models;
using eMIR.Backend.Repositories;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;


namespace eMIR.Backend.Services
{
    public class CommentService
    {

        private readonly ICommentRepository myCommentRepository;
        private readonly IMapper _mapper;

        private readonly TeamService myTeamService;
        private readonly UserService myUserService;

        public CommentService(ICommentRepository commentRepository, IMapper mapper, TeamService teamService, UserService userService)
        {

            myCommentRepository = commentRepository;

            _mapper = mapper;

            myTeamService = teamService;
            myUserService = userService;

        }

        public async Task<ActionResult<Comment>> AddCommentAsync(AddCommentDTO commentDTO)
        {

            Comment commentEntity = _mapper.Map<Comment>(commentDTO);

            var team = await myTeamService.GetTeamByIdAsync(commentDTO.TeamId);

            var user = await myUserService.GetUserByIdAsync(commentDTO.UserId);

            commentEntity.Team = team;
            commentEntity.User = user;

            await myCommentRepository.AddCommentAsync(commentEntity);

            return commentEntity;

        }

        public async Task<Comment?> GetCommentByIdAsync(Guid id)
        {
            return await myCommentRepository.GetCommentByIdAsync(id);
        }

    }
}
