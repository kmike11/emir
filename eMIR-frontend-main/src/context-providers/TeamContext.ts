import { AxiosInstance } from "axios";
import {
  TeamApi,
  AddTeamDTO,
  UpdateTeamDTO,
  UpdateTeamPictureDTO,
} from "../generated-apis";

export class TeamContext {
  private readonly teamApi: TeamApi;

  constructor(axiosInstance: AxiosInstance) {
    this.teamApi = new TeamApi(undefined, undefined, axiosInstance);
  }

  async addTeam(team: AddTeamDTO) {
    await this.teamApi.addTeam(team);
  }

  async getTeamById(id: string) {
    const { data } = await this.teamApi.getTeamById(id);
    return data;
  }

  async getTeams() {
    const { data } = await this.teamApi.getTeams();
    return data;
  }

  async getMyTeams() {
    const { data } = await this.teamApi.getMyTeams();
    return data;
  }

  async removeTeamById(id: string) {
    await this.teamApi.removeTeamById(id);
  }
  async updateTeam(updatedTeam: UpdateTeamDTO) {
    await this.teamApi.updateTeam(updatedTeam);
  }

  async removeUserFromTeam(teamId: string, userId: string) {
    await this.teamApi.removeUserFromTeam(teamId, userId);
  }

  async updateTeamPicture(updatedTeamPicture: UpdateTeamPictureDTO) {
    await this.teamApi.updateTeamPicture(updatedTeamPicture);
  }

  async addUserToTeam(teamId: string, userId: string) {
    await this.teamApi.addUserToTeam(teamId, userId);
  }

  async getJoinedUsersFromTeam(id: string) {
    const { data } = await this.teamApi.getJoinedUsersFromTeam(id);
    return data;
  }

  async getJoinedUsersFromMyTeam(id: string) {
    const { data } = await this.teamApi.getJoinedUsersFromMyTeam(id);
    return data;
  }
}
