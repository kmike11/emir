using AutoMapper;
using eMIR.Backend.DTOs.Team;
using eMIR.Backend.DTOs.Comment;
using eMIR.Backend.DTOs.User;
using eMIR.Backend.Database.Models;
using eMIR.Backend.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.Security.Claims;
using eMIR.Backend.Database.DbContext;
using Microsoft.AspNetCore.Authorization;

namespace eMIR.Backend.Controllers
{

    [Route("api/comments")]
    [ApiController]
    [Authorize]
    public class CommentController : ControllerBase
    {

        private readonly CommentService myCommentService;
        private readonly TeamService myTeamService;
        private readonly IMapper _mapper;

        public CommentController(CommentService commentService, IMapper mapper, TeamService teamService)
        {
            myCommentService = commentService;
            _mapper = mapper;
            myTeamService = teamService;
        }

        [HttpPost(Name = "addComment")]
        public async Task<IActionResult> AddCommentAsync([FromBody] AddCommentDTO commentDTO)
        {
            var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (currentUserId is null)
            {
                return BadRequest("UserId cannot be found in your token.");
            }

            var requestedTeam = await myTeamService.GetTeamByIdAsync(commentDTO.TeamId);

            if (requestedTeam is null)
            {
                return BadRequest("Requested team cannot be found.");
            }

            bool isContainingUserInTeam = false;
            foreach (var members in requestedTeam.Users)
            {
                if (Guid.Parse(currentUserId) == members.UserId)
                {
                    isContainingUserInTeam = true;
                }
            }

            if (isContainingUserInTeam is false)
            {
                if (!User.IsInRole("admin"))
                {
                    return Forbid("You are not authorized to access other team's data!");
                }
            }


            if (commentDTO.TeamId == null || commentDTO.UserId == null)
            {
                return BadRequest();
            }

            await myCommentService.AddCommentAsync(commentDTO);
            return Ok();

        }

        [HttpGet("comment", Name = "getCommentById")]
        public async Task<ActionResult<GetCommentDTO>> GetCommentByIdAsync([FromQuery] Guid id)
        {
            var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (currentUserId is null)
            {
                return BadRequest("UserId cannot be found in your token.");
            }

            var comment = await myCommentService.GetCommentByIdAsync(id);

            if (comment is null)
            {
                return BadRequest("Comment not found.");
            }

            var requestedTeam = await myTeamService.GetTeamByIdAsync(comment.Team.TeamId);

            if (requestedTeam is null)
            {
                return BadRequest("Requested team cannot be found.");
            }

            bool isContainingUserInTeam = false;
            foreach (var members in requestedTeam.Users)
            {
                if (Guid.Parse(currentUserId) == members.UserId)
                {
                    isContainingUserInTeam = true;
                }
            }

            if (isContainingUserInTeam is false)
            {
                if (!User.IsInRole("admin"))
                {
                    return Forbid("You are not authorized to access other team's data!");
                }
            }

            
            if (comment == null)
            {
                return NotFound();
            }
            return Ok(_mapper.Map<GetCommentDTO>(comment));
        }

    }
}
