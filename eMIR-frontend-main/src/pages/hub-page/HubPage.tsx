import React, { createContext, useEffect, useState } from "react";
import * as Styles from "./styles";
import { useNavigate, useParams } from "react-router";
import { HubTabs } from "./HubTabs";
import { GetTeamDTO, GetUserDTO, SecureGetUserDTO } from "../../generated-apis";
import useApiService from "../../context-providers/ApiService";
import { SelectMentorDialog, TeamDialog } from "./HubPageDialogs";
import { Snackbar, SnackbarContent, useTheme } from "@mui/material";

export type OpenDialogType =
  | "student"
  | "mentor"
  | "team"
  | "meeting"
  | "assignTeam"
  | "meetingRemove"
  | false;

export interface HubContextType {
  value: number;
  handleTabIndexChange: (value: number) => void;
}

function TeamComponent({
  team,
  loggedInUser,
  removeTeamHandler,
}: {
  team: GetTeamDTO;
  loggedInUser: GetUserDTO | undefined;
  removeTeamHandler: (teamId: string) => void;
}): JSX.Element {
  const [base64String, setBase64] = useState<string>();
  const navigate = useNavigate();

  useEffect(() => {
    if (team && team.picture) {
      setBase64(team.picture);
    }
  }, [team]);

  const navigateToTeamPage = (teamId: string) => {
    navigate(`/team/` + teamId);
  };

  const removeTeamHandlerWrapper = (e: React.MouseEvent) => {
    e.stopPropagation();
    removeTeamHandler(team.teamId!);
  };

  return (
    <Styles.Teambox
      onClick={() => navigateToTeamPage(team.teamId!)}
      key={team.teamId}
    >
      <Styles.TeamImg
        src={
          base64String
            ? `data:image/png;base64,${base64String}`
            : "/images/Hooter.png"
        }
        alt="Team image"
      ></Styles.TeamImg>
      <Styles.TeamNameDiv>{team.name}</Styles.TeamNameDiv>
      {loggedInUser?.role === "admin" ? (
        <Styles.TeamRemoveDiv
          onClick={(event) => removeTeamHandlerWrapper(event)}
        >
          Remove
        </Styles.TeamRemoveDiv>
      ) : null}
    </Styles.Teambox>
  );
}

export const HubContext = createContext<HubContextType | null>(null);

export function HubPage(): JSX.Element {
  const navigate = useNavigate();
  const theme = useTheme();
  const params = useParams();
  const apiService = useApiService();

  const [loggedInUser, setLoggedInUser] = useState<GetUserDTO>();

  const [load, setLoad] = useState<boolean>(false);
  const [students, setStudents] = useState<GetUserDTO[]>([]);
  const [mentors, setMentors] = useState<GetUserDTO[]>([]);
  const [teams, setTeams] = useState<GetTeamDTO[]>([]);

  const [openDialogType, setOpenDialogType] = useState<OpenDialogType>(false);

  const [tabIndex, setTabIndex] = useState<number>(0);

  const [openSnack, setOpenSnack] = useState<boolean>(false);

  function handleTabIndexChange(value: number) {
    setTabIndex(value);
  }

  async function getDataForDifferentViews(loggedInUser: GetUserDTO) {
    if (loggedInUser.role === "admin") {
      const users = await apiService.userApi.getUsers();
      setStudents(users.filter((x) => x.role === "student"));
      setMentors(users.filter((x) => x.role === "mentor"));
      const teams = await apiService.teamApi.getTeams();
      setTeams(teams);
    } else {
      if (loggedInUser.teamIds) {
        const teams = await apiService.teamApi.getMyTeams();
        setTeams(teams);

        let members: SecureGetUserDTO[] = [];
        for (let i = 0; i < loggedInUser.teamIds.length; i++) {
          const teamMembers = await apiService.teamApi.getJoinedUsersFromMyTeam(
            loggedInUser.teamIds[i]
          );
          members = members.concat(teamMembers);
        }
        setMentors(
          members.filter(
            (x) => x.role === "mentor" && x.userId !== loggedInUser.userId
          )
        );
        setStudents(
          members.filter(
            (x) => x.role === "student" && x.userId !== loggedInUser.userId
          )
        );
      } else {
        console.error("Error, the user doesn't have a team");
      }
    }
  }

  useEffect(() => {
    (async () => {
      const loggedInUser = await apiService.userApi.getMyUserData();
      setLoggedInUser(loggedInUser);
      getDataForDifferentViews(loggedInUser);
      setTabIndex(+(params.tabIndex ?? "0"));
    })();
  }, [load, params.tabIndex]);

  function navigateToMemberPage(userId: string) {
    navigate(`/member/` + userId);
  }

  async function removeUser(e: React.MouseEvent, user: GetUserDTO) {
    e.stopPropagation();
    await apiService.userApi.removeUserById(user.userId!);
  }

  async function removeMentor(e: React.MouseEvent, user: GetUserDTO) {
    await removeUser(e, user);
    setMentors(mentors.filter((x) => x.userId !== user.userId));
  }
  async function removeStudent(e: React.MouseEvent, user: GetUserDTO) {
    await removeUser(e, user);
    setStudents(students.filter((x) => x.userId !== user.userId));
  }

  async function removeTeamHandler(teamId: string) {
    try {
      await apiService.teamApi.removeTeamById(teamId);
      // Update teams state after successful removal
      setTeams((prevTeams) => prevTeams.filter((x) => x.teamId !== teamId));
    } catch {
      setOpenSnack(true);
    }
  }
  function getTeamNames(teamIds: string[] | null | undefined): string | null {
    if (!teams || !teamIds) {
      return null;
    }
    let teamNames = "";
    for (let i = 0; i < teamIds.length; i++) {
      let team = teams[teams.findIndex((x) => x.teamId === teamIds[i])];
      if (i !== teamIds.length - 1) {
        teamNames += team?.name + ", ";
      } else {
        teamNames += team?.name;
      }
    }
    return teamNames;
  }
  function newMentor(mentor: GetUserDTO): JSX.Element {
    return (
      <Styles.StyledHoverableTr
        key={mentor.userId}
        onClick={() => navigateToMemberPage(mentor.userId!)}
      >
        <Styles.StyledTd>{mentor.name}</Styles.StyledTd>
        <Styles.StyledTd>{mentor.email}</Styles.StyledTd>
        {loggedInUser?.role === "admin" ? (
          <Styles.StyledTd>{getTeamNames(mentor.teamIds)}</Styles.StyledTd>
        ) : null}
        {loggedInUser?.role === "admin" ? (
          <Styles.StyledRemoveTd
            onClick={(event) => removeMentor(event, mentor)}
          >
            X
          </Styles.StyledRemoveTd>
        ) : null}
      </Styles.StyledHoverableTr>
    );
  }

  function newStudent(student: GetUserDTO): JSX.Element {
    return (
      <Styles.StyledHoverableTr
        key={student.userId}
        onClick={() => navigateToMemberPage(student.userId!)}
      >
        <Styles.StyledTd>{student.name}</Styles.StyledTd>
        <Styles.StyledTd>{student.email}</Styles.StyledTd>
        {loggedInUser?.role === "admin" ? (
          <Styles.StyledTd>{getTeamNames(student.teamIds)}</Styles.StyledTd>
        ) : null}
        {loggedInUser?.role === "admin" || loggedInUser?.role === "mentor" ? (
          <Styles.StyledRemoveTd
            onClick={(event) => removeStudent(event, student)}
          >
            X
          </Styles.StyledRemoveTd>
        ) : null}
      </Styles.StyledHoverableTr>
    );
  }

  return (
    <Styles.MainDiv>
      <Styles.StyledDivCase>
        <HubContext.Provider
          value={{
            value: tabIndex,
            handleTabIndexChange: handleTabIndexChange,
          }}
        >
          <HubTabs
            names={["Teams", "Mentors", "Students"]}
            children={[
              <div key={"Teams"}>
                <Styles.FlexDiv>
                  {teams.map((team) => (
                    <TeamComponent
                      key={team.teamId}
                      team={team}
                      loggedInUser={loggedInUser}
                      removeTeamHandler={removeTeamHandler}
                    />
                  ))}
                </Styles.FlexDiv>
                <Styles.StyledTable>
                  <thead>
                    <Styles.StyledTr>
                      <td>
                        {loggedInUser?.role === "admin" ? (
                          <Styles.StyledButtonChangeColor
                            onClick={() => setOpenDialogType("team")}
                          >
                            Add team
                          </Styles.StyledButtonChangeColor>
                        ) : null}
                      </td>
                    </Styles.StyledTr>
                  </thead>
                </Styles.StyledTable>
              </div>,
              <div key={"Mentors"}>
                <Styles.StyledTable>
                  <thead>
                    <Styles.StyledTr>
                      <th>Name</th>
                      <th>Email</th>
                      {loggedInUser?.role === "admin" ? <th>Team(s)</th> : null}
                    </Styles.StyledTr>
                  </thead>
                  <tbody>{mentors.map((mentor) => newMentor(mentor))}</tbody>
                </Styles.StyledTable>
                <Styles.StyledTable>
                  <thead>
                    <Styles.StyledTr>
                      <td>
                        {loggedInUser?.role === "admin" ? (
                          <Styles.StyledButtonChangeColor
                            onClick={() => setOpenDialogType("mentor")}
                          >
                            Assign mentor
                          </Styles.StyledButtonChangeColor>
                        ) : null}
                      </td>
                    </Styles.StyledTr>
                  </thead>
                </Styles.StyledTable>
              </div>,
              <div key={"Students"}>
                <Styles.StyledTable>
                  <thead>
                    <Styles.StyledTr>
                      <th>Name</th>
                      <th>Email</th>
                      {loggedInUser?.role === "admin" ? <th>Team(s)</th> : null}
                    </Styles.StyledTr>
                  </thead>
                  <tbody>
                    {students.map((student) => newStudent(student))}
                  </tbody>
                </Styles.StyledTable>
              </div>,
            ]}
          ></HubTabs>
        </HubContext.Provider>
        <SelectMentorDialog
          open={openDialogType === "mentor"}
          setOpen={setOpenDialogType}
          teams={teams}
          onAddEntity={() => setLoad(!load)}
        ></SelectMentorDialog>
        <TeamDialog
          open={openDialogType === "team"}
          setOpen={setOpenDialogType}
          teams={teams}
          onAddEntity={() => setLoad(!load)}
        ></TeamDialog>
        <Snackbar
          open={openSnack}
          onClose={() => setOpenSnack(false)}
          onClick={() => setOpenSnack(false)}
          autoHideDuration={1500}
        >
          <SnackbarContent
            message="Only empty teams can be removed"
            style={{
              cursor: "pointer",
              color: theme.palette.text.primary,
              backgroundColor: theme.palette.accent?.main,
            }}
          />
        </Snackbar>
      </Styles.StyledDivCase>
    </Styles.MainDiv>
  );
}
