using AutoMapper;
using eMIR.Backend.Database.Models;
using eMIR.Backend.DTOs.User;
using eMIR.Backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace eMIR.Backend.Controllers
{
    [Route("api/users")]
    [ApiController]
    [Authorize]
    public class UserController : ControllerBase
    {
        private readonly UserService myUserService;
        private readonly TeamService myTeamService;
        private readonly IMapper _mapper;

        public UserController(UserService userService, TeamService teamService, IMapper mapper)
        {
            myUserService = userService;
            myTeamService = teamService;
            _mapper = mapper;
        }

        [AllowAnonymous]
        [HttpPost("login", Name = "login")]
        public async Task<ActionResult<TokenDTO>> LoginAsync([FromBody] LoginDTO loginDto)
        {
            try
            {
                var token = await myUserService.LoginAsync(loginDto);
                TokenDTO tokenDTO = new TokenDTO(token);
                return Ok(tokenDTO);
            }
            catch (Exception ex)
            {
                return Unauthorized($"{ex.Message}");
            }
        }

        [HttpPatch("changepassword", Name = "changepassword")]
        public async Task<ActionResult<TokenDTO>> ChangePasswordAsync([FromBody] ChangePasswordDto changePasswordDto)
        {
            var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (currentUserId is null)
            {
                return BadRequest("UserId cannot be found in your token.");
            }

            if (Guid.Parse(currentUserId) != changePasswordDto.UserId)
            {
                if (!User.IsInRole("admin"))
                {
                    return BadRequest("You are not authorized to change other's user data!");
                }
            }


            try
            {
                await myUserService.ChangePasswordAsync(changePasswordDto);
                return Ok();
            }
            catch (Exception ex)
            {
                return Unauthorized($"{ex.Message}");
            }
        }

        [Authorize(Roles = "admin,mentor")]
        [HttpGet(Name = "getUsers")]
        public async Task<ActionResult<List<GetUserDTO>>> GetUsersAsync()
        {
            var users = await myUserService.GetUsersAsync();

            List<GetUserDTO> userDTOs = users.Select(x => _mapper.Map<GetUserDTO>(x)).ToList();

            return Ok(userDTOs);
        }

        [Authorize(Roles = "admin,mentor")]
        [HttpGet("user", Name = "getUserById")]
        public async Task<ActionResult<GetUserDTO>> GetUserByIdAsync([FromQuery] Guid id)
        {
            var userExists = await myUserService.UserWithIdExists(id);
            if (!userExists)
            {
                return BadRequest($"User with ID: {id} does not exist.");
            }

            var user = await myUserService.GetUserByIdAsync(id);
            GetUserDTO userDTO = _mapper.Map<GetUserDTO>(user);
            return Ok(userDTO);
        }

        [Authorize(Roles = "admin,mentor")]
        [HttpGet("userEmail", Name = "getUserByEmail")]
        public async Task<ActionResult<GetUserDTO>> GetUserByEmailAsync([FromQuery] string email)
        {
            try
            {
                var user = await myUserService.GetUserByEmailAsync(email);
                GetUserDTO userDTO = _mapper.Map<GetUserDTO>(user);
                return Ok(userDTO);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        //[Authorize(Roles = "admin,mentor")]
        [HttpGet("byRole", Name = "getUsersByRole")]
        public async Task<ActionResult<List<GetUserDTO>>> GetUsersByRoleAsync([FromQuery] string role)
        {
            try
            {
                var result = await myUserService.GetUsersByRoleAsync(role);
                List<GetUserDTO> dtos = result.Select(x => _mapper.Map<GetUserDTO>(x)).ToList();
                return Ok(dtos);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [Authorize(Roles = "admin")]
        [HttpPut(Name = "addUser")]
        public async Task<IActionResult> AddUserAsync(AddUserDTO entity)
        {
            try
            {
                User user = Database.Models.User.CreateUser(entity.Password);
                var role = user.Role;

                // Create a mapping configuration to ignore the Password property to not override the already hashed one
                var mappingConfig = new MapperConfiguration(cfg =>
                {
                    cfg.CreateMap<AddUserDTO, User>()
                        .ForMember(dest => dest.Password, opt => opt.Ignore());
                });

                IMapper mapper = mappingConfig.CreateMapper();

                mapper.Map(entity, user);


                if (entity.TeamIds != null)
                {
                    var teams = await myTeamService.GetTeamsById(entity.TeamIds);
                    if (teams.Count != entity.TeamIds.Count)
                    {
                        return BadRequest($"A team could not be found. Check the given team ids");
                    }
                    foreach (var team in teams)
                    {
                        user.Teams.Add(team);
                    }
                }

                user.Role = entity.Role ?? role;

                await myUserService.AddUserAsync(user);

                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [AllowAnonymous]
        [HttpPut("registerUser", Name = "registerUser")]
        public async Task<IActionResult> RegisterUserAsync(RegisterUserDTO entity)
        {
            try
            {
                User user = Database.Models.User.CreateUser(entity.Password);

                // Create a mapping configuration to ignore the Password property to not override the already hashed one
                var mappingConfig = new MapperConfiguration(cfg =>
                {
                    cfg.CreateMap<RegisterUserDTO, User>()
                        .ForMember(dest => dest.Password, opt => opt.Ignore());
                });

                IMapper mapper = mappingConfig.CreateMapper();

                mapper.Map(entity, user);

                await myUserService.AddUserAsync(user);

                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [Authorize(Roles = "admin")]
        [HttpDelete(Name = "removeUserById")]
        public async Task<IActionResult> RemoveUserByIdAsync([FromQuery] Guid id)
        {
            var userExists = await myUserService.UserWithIdExists(id);
            if (!userExists)
            {
                return BadRequest($"User with ID: {id} does not exist.");
            }
            await myUserService.RemoveUserByIdAsync(id);
            return Ok();
        }

        [Authorize(Roles = "admin,mentor")]
        [HttpPatch("updateUserTeam", Name = "updateUserTeam")]
        public async Task<IActionResult> UpdateUserTeam([FromBody] UpdateUserTeamDTO userTeamDTO)
        {
            var user = await myUserService.GetUserByIdAsync(userTeamDTO.UserId);

            var teams = await myTeamService.GetTeamsAsync();
            if (user is not null)
            {
                user = _mapper.Map(userTeamDTO, user);

                if (userTeamDTO.TeamIds != null)
                {
                    user.Teams = new();
                    foreach (var teamId in userTeamDTO.TeamIds)
                    {
                        var team = teams.Where(x => x.TeamId == teamId).FirstOrDefault();
                        if (team == null)
                        {
                            return BadRequest($"Team with id {teamId} does not exist!");
                        }
                        user.Teams.Add(team);
                    }
                }
                await myUserService.UpdateUser(user);
                return Ok();
            }
            return BadRequest("User cannot be found.");
        }

        [HttpPatch(Name = "updateUser")]
        public async Task<IActionResult> UpdateUser([FromBody] UpdateUserDTO userDTO)
        {
            try
            {
                var userExists = await myUserService.UserWithIdExists(userDTO.UserId);
                if (!userExists)
                {
                    return BadRequest($"User with ID: {userDTO.UserId} does not exist.");
                }

                var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
                var user = await myUserService.GetUserByIdAsync(userDTO.UserId);

                if (!User.IsInRole("admin"))
                {
                    bool isCurrentUser = currentUserId == user.UserId.ToString();
                    bool isUnauthorizedFieldChange = userDTO.Role != null || userDTO.HasScholarship != null || userDTO.NumberOfSemesters != null || userDTO.TeamIds != null;

                    if (!isCurrentUser)
                    {
                        return BadRequest("You are not authorized to change other's user data!");
                    }

                    if (isUnauthorizedFieldChange)
                    {
                        return BadRequest("You are not authorized to change these data!");
                    }
                }

                var teams = user.Teams;
                user = _mapper.Map(userDTO, user);
                user.Teams = teams;
                await myUserService.UpdateUser(user);

                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [Authorize(Roles = "admin")]
        [HttpPatch("updateUserRole", Name = "updateUserRole")]
        public async Task<IActionResult> UpdateUserRole([FromQuery] Guid id, [FromBody] string role)
        {
            var result = await myUserService.UpdateUserRole(id, role);
            if (!result)
            {
                return BadRequest($"User with ID: {id} does not exist.");
            }
            return Ok();
        }


        [HttpPatch("picture", Name = "updateUserProfilePicture")]
        public async Task<IActionResult> UpdateUserProfilePicture([FromBody] UpdateUserProfilePictureDTO userProfilePictureDTO)
        {
            var userExists = await myUserService.UserWithIdExists(userProfilePictureDTO.UserId);
            if (!userExists)
            {
                return BadRequest($"User with ID: {userProfilePictureDTO.UserId} does not exist.");
            }

            var user = await myUserService.GetUserByIdAsync(userProfilePictureDTO.UserId);
            var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (currentUserId != user.UserId.ToString())
            {
                if (!User.IsInRole("admin"))
                {
                    return BadRequest("You are not authorized to change other's user profile picture!");
                }
            }

            user.ProfilePic = userProfilePictureDTO.ProfilePic;

            await myUserService.UpdateUser(user);

            return Ok();
        }

        [HttpGet("getMyUserData", Name = "getMyUserData")]
        public async Task<ActionResult<GetUserDTO>> GetMyUserData()
        {
            var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (currentUserId is not null)
            {
                var user = await myUserService.GetUserByIdAsync(Guid.Parse(currentUserId));
                GetUserDTO userDTO = _mapper.Map<GetUserDTO>(user);
                return Ok(userDTO);
            }
            return BadRequest("No user with your token can be found!");
        }

    }
}