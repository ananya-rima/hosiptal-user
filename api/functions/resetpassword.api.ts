import { AxiosInstance } from "../axios/axios";
import { endpoints } from "../endpoints/endpoints";
import { MutationFunction } from "@tanstack/react-query";
import {
  ForgotPayload,
  ForgotResponse,
  ResetPayload,
} from "@/typeScript/authInterface/auth.interface";

export const forgotPasswordApi: MutationFunction<
  ForgotResponse,
  ForgotPayload
> = async (payload) => {
  try {
    const res = await AxiosInstance.post<ForgotResponse>(
      endpoints.auth.resetLink,
      payload,
    );
    return res.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};

export const resetPasswordApi: MutationFunction<
  ForgotResponse,
  ResetPayload
> = async (payload) => {
  try {
    const res = await AxiosInstance.post<ForgotResponse>(
      endpoints.auth.resetPassword(payload.id, payload.token),
      payload.data,
    );
    return res.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
