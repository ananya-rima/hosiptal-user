

// import {AxiosInstance} from "../axios/axios";
// import { endpoints } from "../endpoints/endpoints";
// import { MutationFunction } from "@tanstack/react-query";



// // Login Payload
// export interface LoginPayload {
//   email: string;
//   password: string;
// }
// export interface LoginResponse {
//   status: boolean;
//   message: string;
//   data: {
//     id: string;
//     email: string;
//     role: string;
//   };
//   token: string;
// }
// export const LoginFunction: MutationFunction<
//   LoginResponse,
//   LoginPayload
// > = async (payload) => {
//   try {
//     const response = await AxiosInstance.post<LoginResponse>(
//       endpoints.auth.signIn,
//       payload,
//     );

//     return response.data;
//   } catch (error: any) {
//     throw error?.response?.data || error;
//   }
// };


// @/api/functions/login.api

import { LoginPayload, LoginResponse } from "@/typeScript/authInterface/auth.interface";
import { endpoints } from "../endpoints/endpoints";
import AxiosInstance from "../axios/axios";

export const LoginFunction = async (payload: LoginPayload): Promise<LoginResponse> => {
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