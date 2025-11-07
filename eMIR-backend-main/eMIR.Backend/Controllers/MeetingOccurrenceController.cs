using AutoMapper;
using eMIR.Backend.Database.Models;
using eMIR.Backend.DTOs;
using eMIR.Backend.DTOs.MeetingOccurrence;
using eMIR.Backend.DTOs.User;
using eMIR.Backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace eMIR.Backend.Controllers
{
    [Route("api/meetingoccurrences")]
    [ApiController]
    [Authorize]
    public class MeetingOccurrenceController : ControllerBase
    {
        private readonly MeetingOccurrenceService myMeetingOccurrenceService;
        private readonly TeamService myTeamService;
        private readonly IMapper _mapper;

        public MeetingOccurrenceController(MeetingOccurrenceService meetingOccurrenceService, TeamService teamService, IMapper mapper)
        {
            myMeetingOccurrenceService = meetingOccurrenceService;
            myTeamService = teamService;
            _mapper = mapper;
        }

        [Authorize(Roles = "admin,mentor")]
        [HttpPut(Name = "addOccurrence")]
        public async Task<IActionResult> AddOccurrence([FromQuery] Guid teamId, [FromBody] AddMeetingOccurrenceDTO meetingOccurrenceDTO)
        {
            try
            {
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

                MeetingOccurrence meetingOccurrence = _mapper.Map<MeetingOccurrence>(meetingOccurrenceDTO);
                await myMeetingOccurrenceService.AddMeetingOccurrenceForTeam(teamId, meetingOccurrence);
                return Ok("Meeting occurrence added successfully.");
            }
            catch (Exception ex)
            {
                return BadRequest($"Error: {ex.Message}");
            }
        }

        [Authorize(Roles = "admin,mentor")]
        [HttpPatch(Name = "editOccurrence")]
        public async Task<IActionResult> EditOccurrence([FromQuery] Guid teamId, [FromQuery] DateTime occurrence, [FromQuery] DateTime newOccurrence)
        {
            try
            {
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

                await myMeetingOccurrenceService.EditMeetingOccurrenceForTeam(teamId, occurrence, newOccurrence);
                return Ok("Meeting occurrence edited successfully.");
            }
            catch (Exception ex)
            {
                return BadRequest($"Error: {ex.Message}");
            }
        }

        [Authorize(Roles = "admin,mentor")]
        [HttpDelete(Name = "deleteOccurrence")]
        public async Task<IActionResult> DeleteOccurrence([FromQuery] Guid teamId, [FromQuery] DateTime occurrence)
        {
            try
            {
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

                await myMeetingOccurrenceService.DeleteMeetingOccurranceForTeam(teamId, occurrence);
                return Ok("Meeting occurrence deleted successfully.");
            }
            catch (Exception ex)
            {
                return BadRequest($"Error: {ex.Message}");
            }
        }

        [Authorize(Roles = "admin,mentor")]
        [HttpPatch("addusers", Name = "addUsersToOccurrence")]
        public async Task<IActionResult> AddUsersToOccurrence([FromQuery] Guid teamId, [FromQuery] DateTime occurrence, [FromBody] List<Guid> userIds)
        {
            try
            {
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

                await myMeetingOccurrenceService.AddUsersToSpecificOccurrence(teamId, occurrence, userIds);
                return Ok("Users added to the meeting occurrence successfully.");
            }
            catch (Exception ex)
            {
                return BadRequest($"Error: {ex.Message}");
            }
        }

        [Authorize(Roles = "admin,mentor")]
        [HttpDelete("removeusers", Name = "removeUsersFromOccurrence")]
        public async Task<IActionResult> RemoveUsersFromOccurrence([FromQuery] Guid teamId, [FromQuery] DateTime occurrence, [FromBody] List<Guid> userIds)
        {
            try
            {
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

                await myMeetingOccurrenceService.RemoveUsersFromSpecificOccurrance(teamId, occurrence, userIds);
                return Ok("Users removed from the meeting occurrence successfully.");
            }
            catch (Exception ex)
            {
                return BadRequest($"Error: {ex.Message}");
            }
        }

        [HttpGet("attendances", Name = "getUserAttendances")]
        public async Task<ActionResult<List<UserAttendanceDTO>>> GetUserAttendances([FromQuery] Guid userId, [FromQuery] Guid teamId)
        {
            try
            {
                var attendances = await myMeetingOccurrenceService.GetSpecificUserAttendances(userId, teamId);
                List<UserAttendanceDTO> dtos = new();
                foreach (var attendance in attendances)
                {
                    dtos.Add(new() { Date = attendance.Key, Attended = attendance.Value });
                }
                return Ok(dtos);
            }
            catch (Exception ex)
            {
                return BadRequest($"Error: {ex.Message}");
            }
        }

        [Authorize(Roles = "admin,mentor")]
        [HttpGet("occurrencedates", Name = "getTeamOccurrenceDates")]
        public async Task<ActionResult<List<MeetingWithUsersDTO>?>> GetTeamOccurrenceDates([FromQuery] Guid teamId)
        {
            try
            {
                var meetingOccurrencesWithUsersForTeam = await myMeetingOccurrenceService.GetMeetingOccurrencesWithUsersForTeam(teamId);

                List<MeetingWithUsersDTO> dtos = new();

                foreach (var meetingOccurrence in meetingOccurrencesWithUsersForTeam)
                {

                    List<GetUserDTO> userDTOs = new();

                    if (meetingOccurrence.Users != null)
                    {
                        foreach (var user in meetingOccurrence.Users)
                        {

                            userDTOs.Add(_mapper.Map<GetUserDTO>(user));

                        }
                    }

                    dtos.Add(new() { Occurance = meetingOccurrence.OccurrenceDate, Users = userDTOs });

                }

                return Ok(dtos);
            }
            catch (Exception ex)
            {
                return BadRequest($"Error: {ex.Message}");
            }
        }

        [HttpGet("myoccurrencedates", Name = "getMyTeamOccurrenceDates")]
        public async Task<ActionResult<List<SecureMeetingWithUsersDTO>?>> GetMyTeamOccurrenceDates([FromQuery] Guid teamId)
        {
            try
            {
                var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

                if (currentUserId is null)
                {
                    return BadRequest("UserId cannot be found in your token.");
                }

                var requestedTeam = await myTeamService.GetTeamByIdAsync(teamId);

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
                        return BadRequest("You are not authorized to access other team's data!");
                    }
                }

                var occurrenceDates = await myMeetingOccurrenceService.GetMeetingOccurrencesWithUsersForTeam(teamId);
                List<SecureMeetingWithUsersDTO> secMeetWithUserDTOs = new();

                foreach (var meetingOccurrence in occurrenceDates)
                {

                    List<SecureGetUserDTO> userDTOs = new();

                    if (meetingOccurrence.Users != null)
                    {
                        foreach (var user in meetingOccurrence.Users)
                        {

                            userDTOs.Add(_mapper.Map<SecureGetUserDTO>(user));

                        }
                    }

                    secMeetWithUserDTOs.Add(new() { Occurance = meetingOccurrence.OccurrenceDate, Users = userDTOs });

                }


                return Ok(secMeetWithUserDTOs);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}