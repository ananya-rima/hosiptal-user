import { AxiosInstance } from "../axios/axios";
import { endpoints } from "../endpoints/endpoints";
import { MutationFunction } from "@tanstack/react-query";

interface resendOtpPayload {
  email: string;
}
interface resendOtpResponse {
  status: boolean;
  message: string;
}

export const resendOtpApi: MutationFunction<
  resendOtpResponse,
  resendOtpPayload
> = async (payload) => {
     console.log("Payload sending:", payload); // 👈 add this
  const res = await AxiosInstance.post(
    endpoints.auth.resendOtp,
    payload
  );
  return res.data;
};