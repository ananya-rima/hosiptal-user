import {
  LoginPayload,
  LoginResponse,
} from "@/typeScript/authInterface/auth.interface";
import { endpoints } from "../endpoints/endpoints";
import AxiosInstance from "../axios/axios";

export const LoginFunction = async (
  payload: LoginPayload,
): Promise<LoginResponse> => {
  try {
    const response = await AxiosInstance.post<LoginResponse>(
      endpoints.auth.signIn,
      payload,
    );
    return response.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
