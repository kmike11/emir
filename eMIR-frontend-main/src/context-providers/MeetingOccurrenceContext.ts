import { AxiosInstance } from "axios";
import {
  MeetingOccurrenceApi,
  AddMeetingOccurrenceDTO,
} from "../generated-apis";

export class MeetingOccurrenceContext {
  private readonly meetingOccurrenceApi: MeetingOccurrenceApi;

  constructor(axiosInstance: AxiosInstance) {
    this.meetingOccurrenceApi = new MeetingOccurrenceApi(
      undefined,
      undefined,
      axiosInstance
    );
  }

  async addOccurrence(teamId: string, occurrence: AddMeetingOccurrenceDTO) {
    await this.meetingOccurrenceApi.addOccurrence(teamId, occurrence);
  }

  async editOccurrence(
    teamId: string,
    occurrence: string,
    newOccurrence: string
  ) {
    await this.meetingOccurrenceApi.editOccurrence(
      teamId,
      occurrence,
      newOccurrence
    );
  }

  async deleteOccurrence(teamId: string, occurrence: string) {
    await this.meetingOccurrenceApi.deleteOccurrence(teamId, occurrence);
  }

  async addUsersToOccurrence(
    teamId: string,
    occurrence: string,
    userIds: string[]
  ) {
    await this.meetingOccurrenceApi.addUsersToOccurrence(
      teamId,
      occurrence,
      userIds
    );
  }

  async removeUsersFromOccurrence(
    teamId: string,
    occurrence: string,
    userIds: string[]
  ) {
    await this.meetingOccurrenceApi.removeUsersFromOccurrence(
      teamId,
      occurrence,
      userIds
    );
  }

  async getUserAttendances(userId: string, teamId?: string) {
    const { data } = await this.meetingOccurrenceApi.getUserAttendances(
      userId,
      teamId
    );
    return data;
  }

  async getTeamOccurrenceDates(teamId: string) {
    const { data } = await this.meetingOccurrenceApi.getTeamOccurrenceDates(
      teamId
    );
    return data;
  }

  async getMyTeamOccurrenceDates(teamId: string) {
    const { data } = await this.meetingOccurrenceApi.getMyTeamOccurrenceDates(
      teamId
    );
    return data;
  }
}
