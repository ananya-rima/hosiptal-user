
import {AxiosInstance}  from "../axios/axios";
import {endpoints} from "../endpoints/endpoints";
import { MutationFunction } from "@tanstack/react-query";
console.log("endPoints object:", endpoints);

export const RegistrationFunction: MutationFunction<registerResponse,registrePayload> = async (payload: registerResponse) => {
    const res = await AxiosInstance.post<registerResponse>(endpoints.auth.signUp, payload)
    return res.data

} 