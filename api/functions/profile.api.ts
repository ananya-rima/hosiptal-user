import { AxiosInstance } from "../axios/axios";
import { endpoints } from "../endpoints/endpoints";
import { ProfileResponse } from "@/typeScript/userInterface/user.interface";

export const profileApi = async (): Promise<ProfileResponse> => {
  try {
    const res = await AxiosInstance.get<ProfileResponse>(endpoints.user.profile);
    return res.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};