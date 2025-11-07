import { Dispatch, SetStateAction, useEffect, useState } from "react";
import CustomDialog from "../../components/common/CustomDialog";
import {
  Button,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
} from "@mui/material";
import { OpenDialogType } from "./HubPage";
import useApiService from "../../context-providers/ApiService";
import {
  AddTeamDTO,
  GetTeamDTO,
  GetUserDTO,
  MeetingWithUsersDTO,
} from "../../generated-apis";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import dayjs, { Dayjs } from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

export interface AddDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<OpenDialogType>>;
  teams?: GetTeamDTO[];
  selectedTeamId?: string;
  onAddEntity?: () => void;
  user?: GetUserDTO;
  userId?: string;
  meetings?: MeetingWithUsersDTO[];
}

export interface SimpleSelectDialogProps {
  title: string;
  label: string;
  open: boolean;
  setOpen: Dispatch<SetStateAction<OpenDialogType>>;
  items: { name: string; id: string }[];
  onConfirmed: (item: string) => void;
}

export interface DateAddingDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<OpenDialogType>>;
  onConfirmed: (item: Dayjs | null) => void;
}

export interface DateSelectDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<OpenDialogType>>;

  items: string[];
  onConfirmed: (item: string) => void;
}

function initialTeamId(props: AddDialogProps) {
  if (props.selectedTeamId) {
    return props.selectedTeamId;
  }
  if (props.teams) {
    if (props.teams[0]) {
      return props.teams[0].teamId!;
    }
  }
  return "";
}

export const SimpleSelectDialog = (props: SimpleSelectDialogProps) => {
  const [items, setItems] = useState<{ name: string; id: string }[]>(
    props.items
  );
  const [selectedItem, setSelectedItem] = useState<string>("");

  useEffect(() => {
    setItems(props.items);
    setSelectedItem(props.items[0]?.id ?? "");
  }, [props.items]);
  return (
    <CustomDialog
      open={props.open}
      snackOpen={false}
      dialogAction={
        <div>
          <Button color="accent" onClick={() => props.setOpen(false)}>
            Cancel
          </Button>
          <Button
            color="accent"
            onClick={() => {
              props.onConfirmed(selectedItem);
              props.setOpen(false);
            }}
          >
            Confirm
          </Button>
        </div>
      }
      dialogTitle={props.title}
      dialogContent={
        <div>
          <Select
            value={selectedItem}
            label={props.label}
            onChange={(event: SelectChangeEvent) =>
              setSelectedItem(event.target.value as string)
            }
            style={{ width: "200px", marginTop: "10px" }}
          >
            {items.map((item) => (
              <MenuItem value={item.id} key={item.id}>
                {item.name}
              </MenuItem>
            ))}
          </Select>
        </div>
      }
    ></CustomDialog>
  );
};

export const SelectMentorDialog = (props: AddDialogProps) => {
  const apiService = useApiService();
  const [couldBeMentors, setCouldBeMentors] = useState<GetUserDTO[]>([]);
  const [selectedAsMentor, setSelectedAsMentor] = useState<string>("");

  async function fetchUsers() {
    const users = await apiService.userApi.getUsers();
    const couldBeMentorsData = users.filter((user) => user.role === "student");
    setCouldBeMentors(couldBeMentorsData);
  }

  useEffect(() => {
    (async () => {
      const loggedInUser = await apiService.userApi.getMyUserData();
      if (loggedInUser.role === "admin") {
        fetchUsers();
      }
    })();
  }, [apiService.userApi]);

  async function assignMentor() {
    const selectedMentorData = couldBeMentors.find(
      (mentor) => mentor.userId === selectedAsMentor
    );
    if (!selectedMentorData) return;
    await apiService.userApi.updateUserRole(selectedAsMentor, "mentor");
    props.onAddEntity?.();
    props.setOpen(false);
  }

  return (
    <CustomDialog
      open={props.open}
      snackOpen={false}
      dialogAction={
        <div>
          <Button color="accent" onClick={() => props.setOpen(false)}>
            Cancel
          </Button>
          <Button color="accent" onClick={assignMentor}>
            Assign
          </Button>
        </div>
      }
      dialogTitle="Assign Mentor"
      dialogContent={
        <div>
          <Select
            value={selectedAsMentor}
            label="Mentor"
            onChange={(event: SelectChangeEvent) =>
              setSelectedAsMentor(event.target.value as string)
            }
            style={{ width: "200px", marginTop: "10px" }}
          >
            {couldBeMentors.map((mentor) => (
              <MenuItem value={mentor.userId} key={mentor.userId}>
                {mentor.name}
              </MenuItem>
            ))}
          </Select>
        </div>
      }
    ></CustomDialog>
  );
};

export const TeamDialog = (props: AddDialogProps) => {
  const apiService = useApiService();
  async function addTeam() {
    const teamNameEl = document.getElementById("team-name") as HTMLInputElement;
    const team: AddTeamDTO = {
      name: teamNameEl.value,
    };
    await apiService.teamApi.addTeam(team);
    props.onAddEntity?.();
    props.setOpen(false);
  }

  return (
    <CustomDialog
      open={props.open}
      snackOpen={false}
      dialogAction={
        <div>
          <Button color="accent" onClick={() => props.setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={addTeam} color="accent">
            Add
          </Button>
        </div>
      }
      dialogTitle="Add Team"
      dialogContent={
        <TextField
          autoFocus
          margin="dense"
          id="team-name"
          label="Name"
          type="text"
          fullWidth
          variant="standard"
        />
      }
    ></CustomDialog>
  );
};

export const MeetingDialog = (props: DateAddingDialogProps) => {
  const [meetingDate, setMeetingDate] = useState<Dayjs | null>(
    dayjs(new Date())
  );

  return (
    <CustomDialog
      open={props.open}
      snackOpen={false}
      dialogAction={
        <div>
          <Button color="accent" onClick={() => props.setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              props.setOpen(false);
              props.onConfirmed(meetingDate);
            }}
            color="accent"
          >
            Add
          </Button>
        </div>
      }
      dialogTitle="Add Meeting"
      dialogContent={
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DateTimePicker
            ampm={false}
            value={meetingDate}
            onChange={(newValue) => setMeetingDate(newValue)}
          />
        </LocalizationProvider>
      }
    ></CustomDialog>
  );
};

export const RemoveMeetingDialog = (props: DateSelectDialogProps) => {
  const [items, setItems] = useState<string[]>(props.items);
  const [selectedItem, setSelectedItem] = useState<string>("");

  useEffect(() => {
    setItems(props.items);
    setSelectedItem(props.items[0] ?? "");
  }, [props.items]);

  return (
    <CustomDialog
      open={props.open}
      snackOpen={false}
      dialogAction={
        <div>
          <Button color="accent" onClick={() => props.setOpen(false)}>
            Cancel
          </Button>
          <Button
            color="accent"
            onClick={() => {
              props.setOpen(false);
              props.onConfirmed(selectedItem);
            }}
          >
            Remove
          </Button>
        </div>
      }
      dialogTitle="Remove Meeting"
      dialogContent={
        <div>
          <Select
            value={selectedItem}
            onChange={(event: SelectChangeEvent) =>
              setSelectedItem(event.target.value as string)
            }
            style={{ width: "200px", marginTop: "10px" }}
          >
            {items.map((item, index) => (
              <MenuItem value={item} key={index}>
                {item.split("T").join().split(":").splice(0, 2).join(":")}
              </MenuItem>
            ))}
          </Select>
        </div>
      }
    ></CustomDialog>
  );
};
export const AssignTeamDialog = (props: AddDialogProps) => {
  const apiService = useApiService();
  const [selectedTeamId, setSelectedTeamId] = useState<string>(
    initialTeamId(props)
  );

  useEffect(() => {
    setSelectedTeamId(initialTeamId(props));
  }, [props]);

  async function assignTeam() {
    await apiService.teamApi.addUserToTeam(selectedTeamId, props.userId!);
    props.onAddEntity?.();
    props.setOpen(false);
  }

  return (
    <CustomDialog
      open={props.open}
      snackOpen={false}
      dialogAction={
        <div>
          <Button color="accent" onClick={() => props.setOpen(false)}>
            Cancel
          </Button>
          <Button color="accent" onClick={assignTeam}>
            Assign
          </Button>
        </div>
      }
      dialogTitle="Assign Team"
      dialogContent={
        <div>
          {props.teams ? (
            <div>
              <div style={{ marginTop: "10px" }}>Team</div>
              <Select
                value={selectedTeamId}
                label="Team"
                onChange={(event: SelectChangeEvent) =>
                  setSelectedTeamId(event.target.value as string)
                }
              >
                {props.teams
                  .filter((x) => !props.user?.teamIds?.includes(x.teamId!))
                  .map((team) => {
                    return (
                      <MenuItem value={team.teamId} key={team.teamId}>
                        {team.name}
                      </MenuItem>
                    );
                  })}
              </Select>
            </div>
          ) : null}
        </div>
      }
    ></CustomDialog>
  );
};
