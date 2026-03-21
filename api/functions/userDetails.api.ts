import AxiosInstance from "../axios/axios";
import { endpoints } from "../endpoints/endpoints";

export const fetchUserHistory = async (userId: string, doctorId?: string) => {
  try {
    const response = await AxiosInstance.get(endpoints.user.history, { 
      params: {
        userId,
        ...(doctorId && { doctorId }), 
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};