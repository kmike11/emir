using AutoMapper;
using eMIR.Backend.Database.Models;
using eMIR.Backend.DTOs;
using eMIR.Backend.DTOs.User;
using eMIR.Backend.DTOs.Team;
using eMIR.Backend.DTOs.MeetingOccurrence;
using eMIR.Backend.DTOs.Comment;


namespace eMIR.Backend.MapperProfile
{
    public class AutoMapperProfiles : Profile
    {
        public AutoMapperProfiles()
        {
            CreateMap<AddUserDTO, User>().ForMember(dest => dest.Password, opt => opt.Ignore());
            CreateMap<User, GetUserDTO>().AfterMap((src, dest) =>
            {
                dest.TeamIds = src.Teams.Select(x => x.TeamId).ToList();
            });
            CreateMap<UpdateUserDTO, User>().ForAllMembers(opts =>
            {
                opts.Condition((src, dest, member) => member != null && nameof(member) != nameof(dest.UserId));
            });

            CreateMap<AddTeamDTO, Team>();
            CreateMap<UpdateTeamDTO, Team>().ForAllMembers(opts =>
            {
                opts.Condition((src, dest, member) => member != null && nameof(member) != nameof(dest.TeamId));
            });
            CreateMap<Team, GetTeamDTO>().AfterMap((src, dest) =>
            {
                dest.JoinedUsersId = src.Users.Select(x => x.UserId).ToList();

            }
            );

            CreateMap<AddMeetingOccurrenceDTO, MeetingOccurrence>();

            CreateMap<AddCommentDTO, Comment>();
            CreateMap<Comment, GetCommentDTO>().AfterMap((src, dest) =>
            {
                dest.TeamId = src.Team.TeamId;
                dest.UserId = src.User.UserId;
            });
        }
    }
}
