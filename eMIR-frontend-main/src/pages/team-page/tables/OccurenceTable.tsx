import { useEffect, useState } from "react";
import * as Styles from "../styles";
import useApiService from "../../../context-providers/ApiService";
import { GetUserDTO, MeetingWithUsersDTO } from "../../../generated-apis";
import { OpenDialogType } from "../../hub-page/HubPage";
import {
  MeetingDialog,
  RemoveMeetingDialog,
} from "../../hub-page/HubPageDialogs";
import { TeamPageTabs } from "../TeamPageTabs";
import dayjs, { Dayjs } from "dayjs";

export interface OccurenceTableProps {
  loggedInUserRole: string | null | undefined;
  meetings: MeetingWithUsersDTO[];
  students: GetUserDTO[];
  teamId: string;
}

export function OccurenceTable(props: OccurenceTableProps) {
  const apiService = useApiService();
  const [openDialogType, setOpenDialogType] = useState<OpenDialogType>(false);
  const [meetings, setMeetings] = useState<MeetingWithUsersDTO[]>(
    props.meetings
  );

  useEffect(() => {
    setMeetings(props.meetings);
  }, [props.meetings]);
  function getMeetingTabChildren() {
    let children = meetings.map((meeting) => meetingTable(meeting));
    return children;
  }

  function isAdminOrMentor(role: string | null | undefined) {
    if (!role) {
      return false;
    }
    return role === "admin" || role === "mentor";
  }
  async function addOrRemoveStudentToMeet(
    student: GetUserDTO,
    meeting: MeetingWithUsersDTO,
    remove: boolean
  ) {
    if (remove) {
      await apiService.meetingOccurrenceApi.removeUsersFromOccurrence(
        props.teamId,
        meeting.occurance + "",
        [student.userId + ""]
      );
      let newMeetings: MeetingWithUsersDTO[] = meetings;
      let index = newMeetings.findIndex(
        (x) => x.occurance === meeting.occurance
      );
      newMeetings[index].users = newMeetings[index].users?.filter(
        (x) => x.userId !== student.userId
      );

      setMeetings([...newMeetings]);
    } else {
      await apiService.meetingOccurrenceApi.addUsersToOccurrence(
        props.teamId,
        meeting.occurance + "",
        [student.userId + ""]
      );
      let newMeetings: MeetingWithUsersDTO[] = meetings;
      let index = newMeetings.findIndex(
        (x) => x.occurance === meeting.occurance
      );
      newMeetings[index].users?.push(student);

      setMeetings([...newMeetings]);
    }
  }
  function getTeamOccureanceTabNames(): string[] {
    let names = meetings.map(
      (x) => new Date(x.occurance + "").toISOString().split("T")[0]
    );
    return names;
  }

  async function onMeetingAdded(item: Dayjs | null) {
    if (!item) {
      return;
    }

    await apiService.meetingOccurrenceApi.addOccurrence(props.teamId, {
      occurrenceDate: item.toISOString(),
    });

    let newMeetings = meetings;
    newMeetings.push({ occurance: item.toISOString() });
    newMeetings.sort(function (a, b) {
      return (
        dayjs(new Date(a.occurance!)).unix() -
        dayjs(new Date(b.occurance!)).unix()
      );
    });
    setMeetings([...newMeetings]);
  }

  async function onMeetingRemoved(item: string) {
    if (item.length === 0) {
      return;
    }

    await apiService.meetingOccurrenceApi.deleteOccurrence(props.teamId, item);

    setMeetings(meetings.filter((x) => x.occurance !== item));
  }

  function newMeeting(
    meeting: MeetingWithUsersDTO,
    student: GetUserDTO
  ): JSX.Element {
    return (
      <Styles.HoverableTr key={student.userId}>
        <Styles.Td>{student.name}</Styles.Td>
        <Styles.Td>
          {!meeting.users
            ? "No"
            : meeting.users!.findIndex((x) => x?.userId === student.userId) > -1
            ? "Yes"
            : "No"}
        </Styles.Td>
        {isAdminOrMentor(props.loggedInUserRole) ? (
          <>
            <Styles.AddingTd
              onClick={() => addOrRemoveStudentToMeet(student, meeting, false)}
            >
              +
            </Styles.AddingTd>
            <Styles.AddingTd
              onClick={() => addOrRemoveStudentToMeet(student, meeting, true)}
            >
              -
            </Styles.AddingTd>
          </>
        ) : null}
      </Styles.HoverableTr>
    );
  }

  function meetingTable(meeting: MeetingWithUsersDTO) {
    return (
      <Styles.Table key={meeting.occurance}>
        <thead>
          <Styles.Tr>
            <th>Student</th>
            <th>Attended</th>
          </Styles.Tr>
        </thead>
        <tbody>
          {props.students.map((student) => newMeeting(meeting, student))}
        </tbody>
      </Styles.Table>
    );
  }
  return (
    <Styles.BoxDiv>
      <Styles.InfoDiv>Meetings</Styles.InfoDiv>
      <Styles.DescriptionDiv>
        <Styles.FlexDivColumn>
          {isAdminOrMentor(props.loggedInUserRole) ? (
            <>
              <Styles.StyledButton onClick={() => setOpenDialogType("meeting")}>
                Add meeting
              </Styles.StyledButton>
              <Styles.StyledButton
                onClick={() => setOpenDialogType("meetingRemove")}
              >
                Remove meeting
              </Styles.StyledButton>
            </>
          ) : null}
        </Styles.FlexDivColumn>
      </Styles.DescriptionDiv>
      <TeamPageTabs
        names={getTeamOccureanceTabNames()}
        children={getMeetingTabChildren()}
      ></TeamPageTabs>
      <div>
        <MeetingDialog
          open={openDialogType === "meeting"}
          setOpen={setOpenDialogType}
          onConfirmed={onMeetingAdded}
        />
        <RemoveMeetingDialog
          open={openDialogType === "meetingRemove"}
          setOpen={setOpenDialogType}
          items={meetings.map((x) => x.occurance!)}
          onConfirmed={onMeetingRemoved}
        />
      </div>
    </Styles.BoxDiv>
  );
}
