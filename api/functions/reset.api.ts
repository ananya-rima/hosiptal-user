import { ForgotPayload, ForgotResponse, ResetPayload } from "@/typeScript/authInterface/auth.interface";
import { AxiosInstance } from "../axios/axios";
import { endpoints } from "../endpoints/endpoints";
import { MutationFunction } from "@tanstack/react-query";

// 1. Forgot Password (Link Send)
export const forgotPasswordApi: MutationFunction<ForgotResponse, ForgotPayload> = async (payload) => {
  try {
    const res = await AxiosInstance.post<ForgotResponse>(endpoints.auth.resetLink, payload);
    return res.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};

// 2. Reset Password (Update Password)
// Note: ResetPayload-e id, token ar data(password) thakbe
export const resetPasswordApi: MutationFunction<ForgotResponse, ResetPayload> = async (payload) => {
  try {
    const res = await AxiosInstance.post(
      endpoints.auth.resetPassword(payload.id, payload.token), 
      payload.data
    );
    return res.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};