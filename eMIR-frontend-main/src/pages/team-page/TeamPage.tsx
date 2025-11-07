import { useEffect, useState } from "react";
import * as Styles from "./styles";
import { useParams } from "react-router-dom";
import useApiService from "../../context-providers/ApiService";
import {
  GetTeamDTO,
  GetUserDTO,
  MeetingWithUsersDTO,
  UpdateTeamPictureDTO,
} from "../../generated-apis";
import dayjs from "dayjs";

import { MemberTable } from "./tables/MemberTable";
import { OccurenceTable } from "./tables/OccurenceTable";
import { ImageDragAndDrop } from "../../components/common/DragAndDrop/ImageDragAndDrop";

export default function TeamPage(): JSX.Element {
  const { teamId } = useParams();
  const [loggedInUser, setLoggedInUser] = useState<GetUserDTO>();
  const [team, setTeam] = useState<GetTeamDTO>();
  const [allMentors, setAllMentors] = useState<GetUserDTO[]>([]);
  const [students, setStudents] = useState<GetUserDTO[]>([]);
  const [allStudents, setAllStudents] = useState<GetUserDTO[]>([]);
  const [meetings, setMeetings] = useState<MeetingWithUsersDTO[]>([]);
  const [base64String, setBase64] = useState<string>();

  async function getDataForDifferentViews(teamId: string) {
    const team = await apiService.teamApi.getTeamById(teamId);
    setTeam(team);
    if (team?.picture) {
      setBase64(team.picture);
    }

    const members = await apiService.teamApi.getJoinedUsersFromTeam(teamId);
    if (members) {
      setStudents(members.filter((x) => x.role === "student"));
    }
    const mentors = await apiService.userApi.getUsersByRole("mentor");
    setAllMentors(mentors);

    const students = await apiService.userApi.getUsersByRole("student");
    setAllStudents(students);

    const meetings =
      await apiService.meetingOccurrenceApi.getMyTeamOccurrenceDates(teamId);
    let meetingsSorted = meetings.sort((a, b) => {
      let dateA = dayjs(a.occurance);
      let dateB = dayjs(b.occurance);
      return dateA.isBefore(dateB) ? -1 : 1;
    });

    setMeetings(meetingsSorted);
  }

  const apiService = useApiService();
  useEffect(() => {
    if (teamId) {
      (async () => {
        const loggedInUser = await apiService.userApi.getMyUserData();
        setLoggedInUser(loggedInUser);
        getDataForDifferentViews(teamId);
      })();
    }
  }, [apiService.meetingOccurrenceApi, apiService.teamApi, teamId]);

  async function uploadProfilePicture(base64: string) {
    const updateTeamPictureDto: UpdateTeamPictureDTO = {
      teamId: team?.teamId,
      picture: base64,
    };

    await apiService.teamApi.updateTeamPicture(updateTeamPictureDto);
    setBase64(base64);
  }

  return !teamId ? (
    <div>Loading</div>
  ) : (
    <Styles.DivCase>
      <Styles.MainDiv>
        <Styles.FlexDiv>
          <Styles.NameDiv>{team?.name}</Styles.NameDiv>
          <Styles.TeamImg
            src={
              base64String
                ? `data:image/png;base64,${base64String}`
                : "/images/HootSmall.png"
            }
            alt="Team Image"
          />
          {loggedInUser?.role === "admin" || loggedInUser?.role === "mentor" ? (
            <Styles.DragAndDropDiv>
              <ImageDragAndDrop
                onDrop={(base64: string) => uploadProfilePicture(base64)}
              />
            </Styles.DragAndDropDiv>
          ) : null}
        </Styles.FlexDiv>
        <Styles.BoxDiv>
          <Styles.InfoDiv>Description</Styles.InfoDiv>
          <Styles.DescriptionDiv>
            {team?.projectDescription ?? "Team has no description"}
          </Styles.DescriptionDiv>
          <Styles.InfoDiv>GitHub</Styles.InfoDiv>
          {team?.githubLink ? (
            <Styles.DescriptionDiv>
              <Styles.Link href={team.githubLink} color="green">
                {team.githubLink}
              </Styles.Link>
            </Styles.DescriptionDiv>
          ) : (
            <Styles.DescriptionDiv>
              Team has no description
            </Styles.DescriptionDiv>
          )}
        </Styles.BoxDiv>

        <MemberTable
          loggedInUserRole={loggedInUser?.role}
          teamId={teamId}
          allMentors={allMentors}
          allStudents={allStudents}
        />
        <OccurenceTable
          loggedInUserRole={loggedInUser?.role}
          teamId={teamId}
          students={students}
          meetings={meetings}
        />
      </Styles.MainDiv>
    </Styles.DivCase>
  );
}
