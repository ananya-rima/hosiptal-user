
// import {AxiosInstance}  from "../axios/axios";
// import {endpoints} from "../endpoints/endpoints";
// import { MutationFunction } from "@tanstack/react-query";
// console.log("endPoints object:", endpoints);

// export const RegistrationFunction: MutationFunction<registerResponse,registrePayload> = async (payload: registerResponse) => {
//     const res = await AxiosInstance.post<registerResponse>(endpoints.auth.signUp, payload)
//     return res.data

// } 

import { registerPayload, registerResponse } from "@/typeScript/authInterface/auth.interface";
import { AxiosInstance } from "../axios/axios";
import { endpoints } from "../endpoints/endpoints";

export const RegistrationFunction = async (payload: registerPayload): Promise<registerResponse> => {
  try {
    const res = await AxiosInstance.post<registerResponse>(
      endpoints.auth.signUp, 
      payload
    );
    // Backend theke data asle seta return hobe
    return res.data;
  } catch (error: any) {
    // Error handle korchi profileApi er moto
    throw error?.response?.data || error;
  }
};