import { AxiosInstance } from "axios";
import {
  LoginDTO,
  ChangePasswordDto,
  AddUserDTO,
  UpdateUserDTO,
  UserApi,
  RegisterUserDTO,
  UpdateUserTeamDTO,
  UpdateUserProfilePictureDTO,
} from "../generated-apis";
export class UserContext {
  private readonly userApi: UserApi;

  constructor(axiosInstance: AxiosInstance) {
    this.userApi = new UserApi(undefined, undefined, axiosInstance);
  }

  async login(loginDto: LoginDTO) {
    const { data } = await this.userApi.login(loginDto);
    return data;
  }

  async changePassword(changePasswordDto: ChangePasswordDto) {
    const { data } = await this.userApi.changepassword(changePasswordDto);
    return data;
  }

  async getUsers() {
    const { data } = await this.userApi.getUsers();
    return data;
  }

  async getUserById(id: string) {
    const { data } = await this.userApi.getUserById(id);
    return data;
  }

  async getUserByEmail(email: string) {
    const { data } = await this.userApi.getUserByEmail(email);
    return data;
  }

  async getUsersByRole(role: string) {
    const { data } = await this.userApi.getUsersByRole(role);
    return data;
  }

  async addUser(user: AddUserDTO) {
    await this.userApi.addUser(user);
  }

  async registerUser(user: RegisterUserDTO) {
    await this.userApi.registerUser(user);
  }

  async removeUserById(id: string) {
    await this.userApi.removeUserById(id);
  }

  async updateUserTeam(updatedUserTeam: UpdateUserTeamDTO) {
    await this.userApi.updateUserTeam(updatedUserTeam);
  }

  async updateUser(updatedUser: UpdateUserDTO) {
    await this.userApi.updateUser(updatedUser);
  }

  async updateUserRole(id: string, role: string) {
    await this.userApi.updateUserRole(id, role);
  }

  async updateUserProfilePicture(
    updatedUserProfilePicture: UpdateUserProfilePictureDTO
  ) {
    await this.userApi.updateUserProfilePicture(updatedUserProfilePicture);
  }

  async getMyUserData() {
    const { data } = await this.userApi.getMyUserData();
    return data;
  }
}
