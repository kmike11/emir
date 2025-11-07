import axios from "axios";
import { useMemo } from "react";
import { MeetingOccurrenceContext } from "./MeetingOccurrenceContext";
import { TeamContext } from "./TeamContext";
import { UserContext } from "./UserContext";

class ApiService {
  readonly meetingOccurrenceApi: MeetingOccurrenceContext;
  readonly teamApi: TeamContext;
  readonly userApi: UserContext;

  constructor(
    meetingOccurrenceApi: MeetingOccurrenceContext,
    teamApi: TeamContext,
    userApi: UserContext
  ) {
    this.meetingOccurrenceApi = meetingOccurrenceApi;
    this.teamApi = teamApi;
    this.userApi = userApi;
  }
}

const useApiService = (): ApiService => {
  const apiService = useMemo(() => {
    const instance = axios.create({
      baseURL: "/api", // Use the Vite proxy
    });

    instance.interceptors.request.use(
      (config) => {
        const accessToken = localStorage.getItem("token");

        if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
        return config;
      },
      (error) => Promise.reject(error)
    );

    const meetingOccurrenceApi = new MeetingOccurrenceContext(instance);
    const teamApi = new TeamContext(instance);
    const userApi = new UserContext(instance);

    return new ApiService(meetingOccurrenceApi, teamApi, userApi);
  }, []);
  return apiService;
};

export default useApiService;

// Usage
// const apiService = useApiService();
