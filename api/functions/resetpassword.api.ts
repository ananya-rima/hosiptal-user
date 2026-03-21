import { AxiosInstance } from "../axios/axios";
import { endpoints } from "../endpoints/endpoints";
import { MutationFunction } from "@tanstack/react-query";
import { ForgotPayload, ForgotResponse, ResetPayload } from "@/typeScript/authInterface/auth.interface";

// 1. Forgot Password (Link Send korar jonno)
export const forgotPasswordApi: MutationFunction<ForgotResponse, ForgotPayload> = async (payload) => {
  try {
    const res = await AxiosInstance.post<ForgotResponse>(endpoints.auth.resetLink, payload);
    return res.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};

// 2. Reset Password (Notun password set korar jonno)
export const resetPasswordApi: MutationFunction<ForgotResponse, ResetPayload> = async (payload) => {
  try {
    // Ekhane endpoints.auth.resetPassword ekta function jeta (id, token) receive kore path return korbe
    const res = await AxiosInstance.post<ForgotResponse>(
      endpoints.auth.resetPassword(payload.id, payload.token), 
      payload.data // payload.data er bhetore password ar confirm_password thakbe
    );
    return res.data;
  } catch (error: any) {
    // Backend theke error message pathale seta throw korbe
    throw error?.response?.data || error;
  }
};