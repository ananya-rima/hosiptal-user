
// import AxiosInstance from "../axios/axios";
// import { endpoints } from "../endpoints/endpoints";

// export default async function login(payload){
//     try{
//         const response = await AxiosInstance.post(endpoints.auth.signIn, payload);
//         console.log("Login API response:", response.data);
//         return response.data
//     } catch(error){
//         console.log("Error in login API call:", error);
//         throw error.response?.data || error;
// }
// } 

import {AxiosInstance} from "../axios/axios";
import { endpoints } from "../endpoints/endpoints";
import { MutationFunction } from "@tanstack/react-query";

// Login Payload
export interface LoginPayload {
  email: string;
  password: string;
}

// Login Response
// export interface LoginResponse {
//   status: boolean | string;
//   message: string;
//   data?: {
//     token: string;
//     user?: {
//       id: string;
//       email: string;
//     };
//   };
// }
export interface LoginResponse {
  status: boolean;
  message: string;
  data: {
    id: string;
    email: string;
    role: string;
  };
  token: string;
}


export const LoginFunction: MutationFunction<
  LoginResponse,
  LoginPayload
> = async (payload) => {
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
