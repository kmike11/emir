using AutoMapper;
using eMIR.Backend.Database.Models;
using eMIR.Backend.DTOs.Team;
using eMIR.Backend.DTOs.User;
using eMIR.Backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace eMIR.Backend.Controllers
{
    [Route("api/teams")]
    [ApiController]
    [Authorize]
    public class TeamController : ControllerBase
    {
        private readonly TeamService myTeamService;
        private readonly UserService myUserService;
        private readonly IMapper _mapper;
        public TeamController(TeamService teamService, UserService userService, IMapper mapper)
        {
            myTeamService = teamService;
            myUserService = userService;
            _mapper = mapper;
        }


        [Authorize(Roles = "admin")]
        [HttpPut(Name = "addTeam")]
        public async Task<IActionResult> AddTeamAsync([FromBody] AddTeamDTO teamDTO)
        {
            Team teamEntity = _mapper.Map<Team>(teamDTO);
            await myTeamService.AddTeamAsync(teamEntity);
            return Ok();
        }

        [HttpGet("team", Name = "getTeamById")]
        public async Task<ActionResult<GetTeamDTO>> GetTeamByIdAsync([FromQuery] Guid id)
        {
            var teamExists = await myTeamService.TeamWithIdExists(id);
            if (!teamExists)
            {
                return BadRequest($"Team with ID: {id} cannot be found.");
            }

            var team = await myTeamService.GetTeamByIdAsync(id);
            return Ok(_mapper.Map<GetTeamDTO>(team));
        }

        [Authorize(Roles = "admin,mentor")]
        [HttpGet(Name = "getTeams")]
        public async Task<ActionResult<List<GetTeamDTO>>> GetTeamsAsync()
        {
            var teams = await myTeamService.GetTeamsAsync();
            return Ok(teams.Select(x => _mapper.Map<GetTeamDTO>(x)).ToList());
        }

        [HttpGet("getMyTeams", Name = "getMyTeams")]
        public async Task<ActionResult<List<GetTeamDTO>>> GetMyTeamsAsync()
        {
            var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (currentUserId is null)
            {
                return BadRequest("UserId cannot be found in your token.");
            }
            Guid userId = Guid.Parse(currentUserId);
            var requestingUser = await myUserService.GetUserByIdAsync(userId);

            var teams = await myTeamService.GetTeamsAsync();
            List<Team> finalTeamList = new List<Team>();
            foreach (var team in teams)
            {
                if (team.Users.Contains(requestingUser))
                {
                    finalTeamList.Add(team);
                }
            }


            return Ok(finalTeamList.Select(x => _mapper.Map<GetTeamDTO>(x)).ToList());
        }

        [Authorize(Roles = "admin")]
        [HttpDelete(Name = "removeTeamById")]
        public async Task<IActionResult> RemoveTeamByIdAsync([FromQuery] Guid id)
        {
            var teamExists = await myTeamService.TeamWithIdExists(id);
            if (!teamExists)
            {
                return BadRequest($"Team with ID: {id} cannot be found.");
            }

            await myTeamService.RemoveTeamByIdAsync(id);
            return Ok();
        }

        [Authorize(Roles = "admin,mentor")]
        [HttpPatch(Name = "updateTeam")]
        public async Task<IActionResult> UpdateTeam([FromBody] UpdateTeamDTO updatedTeamDto)
        {
            var teamExists = await myTeamService.TeamWithIdExists(updatedTeamDto.TeamId);
            if (!teamExists)
            {
                return BadRequest($"Team with ID: {updatedTeamDto.TeamId} cannot be found.");
            }

            var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (currentUserId is null)
            {
                return BadRequest("UserId cannot be found in your token.");
            }

            var requestedTeam = await myTeamService.GetTeamByIdAsync(updatedTeamDto.TeamId);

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
                    return BadRequest("You are not authorized to change team's data!");
                }
            }

            _mapper.Map(updatedTeamDto, requestedTeam);


            await myTeamService.UpdateTeam(requestedTeam);
            return Ok();
        }

        [Authorize(Roles = "admin,mentor")]
        [HttpPatch("picture", Name = "updateTeamPicture")]
        public async Task<IActionResult> UpdateTeamPicture([FromBody] UpdateTeamPictureDTO updatedTeamPictureDto)
        {
            var teamExists = await myTeamService.TeamWithIdExists(updatedTeamPictureDto.TeamId);
            if (!teamExists)
            {
                return BadRequest($"Team with ID: {updatedTeamPictureDto.TeamId} cannot be found.");
            }

            var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (currentUserId is null)
            {
                return BadRequest("UserId cannot be found in your token.");
            }

            var requestedTeam = await myTeamService.GetTeamByIdAsync(updatedTeamPictureDto.TeamId);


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
                    return BadRequest("You are not authorized to change team's data!");
                }
            }

            requestedTeam.Picture = updatedTeamPictureDto.Picture;

            await myTeamService.UpdateTeam(requestedTeam);
            return Ok();
        }

        [Authorize(Roles = "admin,mentor")]
        [HttpDelete("removeUserFromTeam", Name = "removeUserFromTeam")]
        public async Task<IActionResult> RemoveUserFromTeam([FromQuery] Guid teamId, [FromQuery] Guid userId)
        {
            var teamExists = await myTeamService.TeamWithIdExists(teamId);
            if (!teamExists)
            {
                return BadRequest($"Team with ID: {teamId} cannot be found.");
            }

            var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (currentUserId is null)
            {
                return BadRequest("UserId cannot be found in your token.");
            }

            var requestedTeam = await myTeamService.GetTeamByIdAsync(teamId);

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
                    return BadRequest("You are not authorized to change team's data!");
                }
            }

            var user = await myUserService.GetUserByIdAsync(userId);
            if (user is null)
            {
                return NotFound("User not found.");
            }
            requestedTeam.Users.Remove(user);
            await myTeamService.UpdateTeam(requestedTeam);
            return Ok();
        }

        [Authorize(Roles = "admin,mentor")]
        [HttpPatch("addUserToTeam", Name = nameof(AddUserToTeam))]
        public async Task<IActionResult> AddUserToTeam([FromQuery] Guid teamId, [FromQuery] Guid userId)
        {
            var teamExists = await myTeamService.TeamWithIdExists(teamId);
            if (!teamExists)
            {
                return BadRequest($"Team with ID: {teamId} cannot be found.");
            }

            var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (currentUserId is null)
            {
                return BadRequest("UserId cannot be found in your token.");
            }

            var requestedTeam = await myTeamService.GetTeamByIdAsync(teamId);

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
                    return BadRequest("You are not authorized to change team's data!");
                }
            }


            var user = await myUserService.GetUserByIdAsync(userId);
            if (user is null)
            {
                return NotFound("User not found.");
            }
            if (requestedTeam.Users.Contains(user))
            {
                throw new Exception("User is already in the team");
            }
            requestedTeam.Users.Add(user);
            await myTeamService.UpdateTeam(requestedTeam);
            return Ok();
        }

        [HttpGet("users", Name = "getJoinedUsersFromTeam")]
        public async Task<ActionResult<List<GetUserDTO>>> GetJoinedUsersFromTeam([FromQuery] Guid teamId)
        {
            var teamExists = await myTeamService.TeamWithIdExists(teamId);
            if (!teamExists)
            {
                return BadRequest($"Team with ID: {teamId} cannot be found.");
            }

            var joinedUsers = await myTeamService.GetJoinedUsersFromTeam(teamId);

            List<GetUserDTO> userDTOs = joinedUsers.Select(x => _mapper.Map<GetUserDTO>(x)).ToList();

            return Ok(userDTOs);
        }

        [HttpGet("myusers", Name = "getJoinedUsersFromMyTeam")]
        public async Task<ActionResult<List<SecureGetUserDTO>>> GetJoinedUsersFromMyTeam([FromQuery] Guid teamId)
        {
            try
            {
                var teamExists = await myTeamService.TeamWithIdExists(teamId);
                if (!teamExists)
                {
                    return BadRequest($"Team with ID: {teamId} cannot be found.");
                }

                var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

                if (currentUserId is null)
                {
                    return BadRequest("UserId cannot be found in your token.");
                }

                var requestedTeam = await myTeamService.GetTeamByIdAsync(teamId);

                bool isContainingUserInTeam = false;
                foreach (var member in requestedTeam.Users)
                {
                    if (Guid.Parse(currentUserId) == member.UserId)
                    {
                        isContainingUserInTeam = true;
                    }
                }

                if (!isContainingUserInTeam)
                {
                    if (!User.IsInRole("admin"))
                    {
                        return BadRequest("You are not authorized to access other team's data!");
                    }
                }

                var joinedUsers = await myTeamService.GetJoinedUsersFromTeam(teamId);

                // Manually mapping User to SecureGetUserDTO
                List<SecureGetUserDTO> userDTOs = joinedUsers.Select(user => new SecureGetUserDTO
                {
                    UserId = user.UserId,
                    Name = user.Name,
                    Role = user.Role,
                    Email = user.Email,
                    ProfilePic = user.ProfilePic,
                }).ToList();

                return Ok(userDTOs);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

    }
}