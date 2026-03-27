import {
  registerPayload,
  registerResponse,
} from "@/typeScript/authInterface/auth.interface";
import { AxiosInstance } from "../axios/axios";
import { endpoints } from "../endpoints/endpoints";

export const RegistrationFunction = async (
  payload: registerPayload,
): Promise<registerResponse> => {
  try {
    const res = await AxiosInstance.post<registerResponse>(
      endpoints.auth.signUp,
      payload,
    );

    return res.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
