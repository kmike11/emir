import { useEffect, useState } from "react";
import * as Styles from "./styles";
import { Button, TextField } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import useApiService from "../../context-providers/ApiService";
import {
  GetTeamDTO,
  GetUserDTO,
  SecureGetUserDTO,
  UserAttendanceDTO,
} from "../../generated-apis";
import { AssignTeamDialog } from "../hub-page/HubPageDialogs";
import { OpenDialogType } from "../hub-page/HubPage";
import GitHubCalendar from "react-github-calendar";

export default function MemberPage(): JSX.Element {
  const { userId } = useParams<{ userId: string }>();

  const apiService = useApiService();
  const [loggedInUser, setLoggedInUser] = useState<GetUserDTO>();
  const [member, setMember] = useState<GetUserDTO | undefined>();
  const [memberWithRestrictedData, setMemberWithRestrictedData] = useState<
    SecureGetUserDTO | undefined
  >();
  const [teams, setTeams] = useState<GetTeamDTO[]>([]);
  const [userTeams, setUserTeams] = useState<GetTeamDTO[] | undefined>();

  const [userTeam, setUserTeam] = useState<GetTeamDTO>();
  const [attendances, setAttendances] = useState<UserAttendanceDTO[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [openDialogType, setOpenDialogType] = useState<OpenDialogType>(false);

  const [attendanceNotes, setAttendanceNotes] = useState<{
    [key: string]: string;
  }>(() => {
    const savedNotes = localStorage.getItem("attendanceNotes");
    return savedNotes ? JSON.parse(savedNotes) : {};
  });

  const navigate = useNavigate();

  function handleNoteChange(date: string, note: string, email: string) {
    const key = `${email}_${date}`;
    const updatedNotes = { ...attendanceNotes, [key]: note };
    setAttendanceNotes(updatedNotes);
    localStorage.setItem("attendanceNotes", JSON.stringify(updatedNotes));
  }

  async function getDataForDifferentViews(
    userId: string,
    loggedInUser: GetUserDTO
  ) {
    if (loggedInUser.role === "admin" || loggedInUser.role === "mentor") {
      const teams = await apiService.teamApi.getTeams();
      const user = await apiService.userApi.getUserById(userId);
      setTeams(teams);
      setMember(user);
      if (user.teamIds) {
        const attendances =
          await apiService.meetingOccurrenceApi.getUserAttendances(
            userId,
            user.teamIds[0]
          );
        setAttendances(attendances);

        const userTeams: GetTeamDTO[] = [];
        for (const teamId of user.teamIds) {
          const team = await apiService.teamApi.getTeamById(teamId);
          if (team) {
            userTeams.push(team);
          }
        }
        setUserTeams(userTeams);
      }
    } else {
      const loggedInUserTeams = loggedInUser.teamIds;
      if (!loggedInUserTeams) return;

      for (const teamId of loggedInUserTeams) {
        const teamMembers = await apiService.teamApi.getJoinedUsersFromMyTeam(
          teamId
        );
        const foundUserData = teamMembers.find((x) => x.userId === userId);
        if (foundUserData) {
          setMemberWithRestrictedData(foundUserData);
          const foundTeam = await apiService.teamApi.getTeamById(teamId);
          if (foundTeam) setUserTeam(foundTeam);
          const attendances =
            await apiService.meetingOccurrenceApi.getUserAttendances(
              userId,
              teamId
            );
          setAttendances(attendances);
          break;
        }
      }
    }
  }

  useEffect(() => {
    if (userId) {
      (async () => {
        const loggedInUser = await apiService.userApi.getMyUserData();
        setLoggedInUser(loggedInUser);
        await getDataForDifferentViews(userId, loggedInUser);
      })();
    }
  }, [userId, isLoading]);

  function getFormattedDate(date: string | undefined) {
    return date?.replace("T", " ").split(".")[0];
  }

  function getTeamNames(): string | undefined {
    if (userTeam) {
      return userTeam.name as string;
    }

    if (userTeams) {
      return userTeams.map((x) => x.name).join(", ");
    }
  }

  function getTeamColumn() {
    const teamNames = getTeamNames();
    return (
      <div>
        <div>{teamNames}</div>
        {loggedInUser?.role !== "student" &&
          member!.teamIds!.length < teams!.length && (
            <Styles.AssignButton
              onClick={() => setOpenDialogType("assignTeam")}
            >
              +
            </Styles.AssignButton>
          )}
      </div>
    );
  }

  function createMemberTable() {
    const displayMember =
      loggedInUser?.role === "admin" ? member : memberWithRestrictedData;

    if (!displayMember) return null;

    // Function to handle edit icon click
    const handleEditProfile = (userId: string | undefined) => {
      if (userId) {
        navigate(`/profile/${userId}`);
      }
    };

    return (
      <Styles.Table>
        <thead>
          <tr>
            <th>Role</th>
            <th>Email</th>
            {loggedInUser?.role !== "student" && <th>Phone number</th>}
            {displayMember?.role !== "student" && <th>Scholarship status</th>}
            {loggedInUser?.role !== "student" && <th>Number of semesters</th>}
            {loggedInUser?.role !== "student" && <th>Current team(s)</th>}
          </tr>
        </thead>
        <tbody style={{ textAlign: "center" }}>
          <tr>
            <Styles.CenteredTd>{displayMember.role}</Styles.CenteredTd>
            <Styles.CenteredTd>{displayMember.email}</Styles.CenteredTd>
            {displayMember?.role === "student" && (
              <Styles.CenteredTd>
                {(displayMember as GetUserDTO).hasScholarship
                  ? "Active"
                  : "None"}
              </Styles.CenteredTd>
            )}
            {loggedInUser?.role !== "student" && (
              <Styles.CenteredTd>
                {(displayMember as GetUserDTO).numberOfSemesters || "No record"}
              </Styles.CenteredTd>
            )}
            <Styles.CenteredTd>
              {userTeams ? (
                <div>{getTeamColumn()}</div>
              ) : loggedInUser?.role !== "student" ? (
                <Styles.AssignButton
                  onClick={() => setOpenDialogType("assignTeam")}
                >
                  Assign team
                </Styles.AssignButton>
              ) : null}
            </Styles.CenteredTd>
            {loggedInUser?.role !== "student" && (
              <Styles.CenteredTd>
                <Button onClick={() => handleEditProfile(displayMember.userId)}>
                  Edit
                </Button>
              </Styles.CenteredTd>
            )}
          </tr>
        </tbody>
      </Styles.Table>
    );
  }

  function createAttendanceTable() {
    const email = member?.email || memberWithRestrictedData?.email;
    if (!email || attendances.length === 0) {
      return <div>No attendances...</div>;
    }

    return (
      <Styles.Table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Status</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {attendances.map((attendance) => {
            const key = `${email}_${attendance.date}`;
            return (
              <tr key={attendance.date}>
                <Styles.CenteredTd>
                  {getFormattedDate(attendance.date)}
                </Styles.CenteredTd>
                <Styles.CenteredTd>
                  {attendance.attended ? "Attended" : "Missed"}
                </Styles.CenteredTd>
                <Styles.CenteredTd>
                  <TextField
                    id="outlined-basic"
                    label="Notes"
                    variant="outlined"
                    value={attendanceNotes[key] || ""}
                    onChange={(e) =>
                      handleNoteChange(
                        attendance.date as string,
                        e.target.value,
                        email
                      )
                    }
                  />
                </Styles.CenteredTd>
              </tr>
            );
          })}
        </tbody>
      </Styles.Table>
    );
  }

  return (
    <Styles.PageWrapperDiv>
      <Styles.ContentWrapperDiv>
        <Styles.FlexDiv>
          <Styles.NameDiv>
            {member?.name || memberWithRestrictedData?.name}
          </Styles.NameDiv>
        </Styles.FlexDiv>
        {createMemberTable()}
        <Styles.FlexDiv>
          <Styles.NameDiv>Attendance</Styles.NameDiv>
        </Styles.FlexDiv>
        {createAttendanceTable()}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "300px",
          }}
        >
          {member?.name && (
            <GitHubCalendar
              username={member.name}
              blockSize={15}
              blockMargin={5}
              fontSize={16}
            />
          )}
        </div>
      </Styles.ContentWrapperDiv>
      {loggedInUser?.role !== "student" && (
        <AssignTeamDialog
          teams={teams}
          open={openDialogType === "assignTeam"}
          setOpen={setOpenDialogType}
          user={member}
          onAddEntity={() => setIsLoading(!isLoading)}
          userId={userId}
        />
      )}
    </Styles.PageWrapperDiv>
  );
}
