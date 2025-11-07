import React, { useEffect, useState } from "react";
import * as Styles from "../styles";
import { GetUserDTO } from "../../../generated-apis";
import { useNavigate } from "react-router-dom";
import useApiService from "../../../context-providers/ApiService";
import { TeamPageTabs } from "../TeamPageTabs";
import { OpenDialogType } from "../../hub-page/HubPage";
import { SimpleSelectDialog } from "../../hub-page/HubPageDialogs";

export interface MemberTableProps {
  loggedInUserRole: string | null | undefined;
  teamId: string;
  allMentors: GetUserDTO[];
  allStudents: GetUserDTO[];
}
export function MemberTable(props: MemberTableProps) {
  const apiService = useApiService();
  const [mentors, setMentors] = useState<GetUserDTO[]>(props.allMentors);
  const [allMentors, setAllMentors] = useState<GetUserDTO[]>(props.allMentors);
  const [students, setStudents] = useState<GetUserDTO[]>(props.allStudents);
  const [allStudents, setAllStudents] = useState<GetUserDTO[]>(
    props.allStudents
  );
  const [openDialogType, setOpenDialogType] = useState<OpenDialogType>(false);

  useEffect(() => {
    setStudents(
      props.allStudents.filter((x) => x.teamIds?.includes(props.teamId))
    );
    setMentors(
      props.allMentors.filter((x) => x.teamIds?.includes(props.teamId))
    );

    setAllStudents(props.allStudents);
    setAllMentors(props.allMentors);
  }, [props.allStudents, props.allMentors, props.teamId]);
  function navigateToMemberPage(userId: string) {
    navigate("/member/" + userId);
  }

  function isAdminOrMentor(role: string | null | undefined) {
    if (!role) {
      return false;
    }
    return role === "admin" || role === "mentor";
  }

  function isAdmin(role: string | null | undefined) {
    if (!role) {
      return false;
    }
    return role === "admin";
  }
  async function removeUser(e: React.MouseEvent, user: GetUserDTO) {
    e.stopPropagation();
    await apiService.teamApi.removeUserFromTeam(props.teamId, user.userId!);

    //update mentors and students, so it refreshes on the page without api calls
    setMentors(mentors.filter((x) => x.userId !== user.userId));
    setStudents(students.filter((x) => x.userId !== user.userId));
  }

  function getMembersListToChooseFrom(isMentor: boolean) {
    if (isMentor) {
      let newMentors: GetUserDTO[] = [];
      for (let mentor of allMentors) {
        if (!mentors.includes(mentor)) {
          newMentors.push(mentor);
        }
      }
      return newMentors;
    } else {
      let newStudents: GetUserDTO[] = [];
      for (let student of allStudents) {
        if (!students.includes(student)) {
          newStudents.push(student);
        }
      }
      return newStudents;
    }
  }
  function newMentor(mentor: GetUserDTO): JSX.Element {
    return (
      <Styles.HoverableTr
        key={mentor.userId}
        onClick={() => navigateToMemberPage(mentor.userId!)}
      >
        <Styles.Td>{mentor.name}</Styles.Td>
        {isAdmin(props.loggedInUserRole) ? (
          <>
            <Styles.RemoveTd onClick={(event) => removeUser(event, mentor)}>
              X
            </Styles.RemoveTd>
          </>
        ) : null}
      </Styles.HoverableTr>
    );
  }

  function newStudent(student: GetUserDTO): JSX.Element {
    return (
      <Styles.HoverableTr
        key={student.userId}
        onClick={() => navigateToMemberPage(student.userId!)}
      >
        <Styles.Td>{student.name}</Styles.Td>
        <Styles.Td>{student.email}</Styles.Td>
        {isAdminOrMentor(props.loggedInUserRole) ? (
          <>
            <Styles.RemoveTd onClick={(event) => removeUser(event, student)}>
              X
            </Styles.RemoveTd>
          </>
        ) : null}
      </Styles.HoverableTr>
    );
  }
  async function onMemberAdded(id: string) {
    if (id.length === 0) {
      return;
    }
    let isMentor = openDialogType === "mentor";

    let memberArray = isMentor ? props.allMentors : props.allStudents;

    let member = memberArray.find((x) => x.userId === id)!;
    let newMembers = isMentor ? mentors : students;
    newMembers.push(member);

    if (isMentor) {
      setMentors(newMembers);
    } else {
      setStudents(newMembers);
    }

    await apiService.teamApi.addUserToTeam(props.teamId, id);
  }

  const navigate = useNavigate();

  return (
    <Styles.BoxDiv>
      <TeamPageTabs
        names={["Mentors", "Students"]}
        children={[
          <div key={"Mentors"}>
            <Styles.Table>
              <thead>
                <Styles.Tr>
                  <th>Name</th>
                </Styles.Tr>
              </thead>
              <tbody>{mentors.map((mentor) => newMentor(mentor))}</tbody>
            </Styles.Table>
            <Styles.Table>
              <thead>
                <Styles.Tr>
                  <td>
                    {isAdmin(props.loggedInUserRole) ? (
                      <>
                        <Styles.ButtonChangeColor
                          onClick={() => setOpenDialogType("mentor")}
                        >
                          Add mentor
                        </Styles.ButtonChangeColor>
                      </>
                    ) : null}
                  </td>
                </Styles.Tr>
              </thead>
            </Styles.Table>
          </div>,
          <div key={"Students"}>
            <Styles.Table>
              <thead>
                <Styles.Tr>
                  <th>Name</th>
                  <th>Email</th>
                </Styles.Tr>
              </thead>
              <tbody>{students.map((student) => newStudent(student))}</tbody>
            </Styles.Table>
            <Styles.Table>
              <thead>
                <Styles.Tr>
                  <td>
                    {isAdminOrMentor(props.loggedInUserRole) ? (
                      <>
                        <Styles.ButtonChangeColor
                          onClick={() => setOpenDialogType("student")}
                        >
                          Add student
                        </Styles.ButtonChangeColor>
                      </>
                    ) : null}
                  </td>
                </Styles.Tr>
              </thead>
            </Styles.Table>
          </div>,
        ]}
      />
      <SimpleSelectDialog
        title="Assign mentor"
        label="mentor"
        open={openDialogType === "mentor"}
        setOpen={setOpenDialogType}
        onConfirmed={onMemberAdded}
        items={getMembersListToChooseFrom(true).map((x) => ({
          name: x.name!,
          id: x.userId!,
        }))}
      />
      <SimpleSelectDialog
        title="Assign student"
        label="student"
        open={openDialogType === "student"}
        setOpen={setOpenDialogType}
        onConfirmed={onMemberAdded}
        items={getMembersListToChooseFrom(false).map((x) => ({
          name: x.name!,
          id: x.userId!,
        }))}
      />
    </Styles.BoxDiv>
  );
}
