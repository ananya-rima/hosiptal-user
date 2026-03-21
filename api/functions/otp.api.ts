// api/functions/otp.api.ts

import  {AxiosInstance}  from "../axios/axios";
import { endpoints } from "../endpoints/endpoints";
import { MutationFunction } from "@tanstack/react-query";

interface otpPayload {
  userId: string;
  otp: string;
}

interface otpResponse {
  status: boolean;
  message: string;
  token?: string;
}

export const verifyOtpApi: MutationFunction<
  otpResponse,
  otpPayload
> = async (payload) => {
  const res = await AxiosInstance.post(
    endpoints.auth.otp,
    payload
  );
  return res.data;
};

