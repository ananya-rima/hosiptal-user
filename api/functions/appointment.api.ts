import AxiosInstance from "../axios/axios";
import { endpoints } from "../endpoints/endpoints";

export const createAppointment = async (payload: any) => {
  try {
    const res = await AxiosInstance.post(endpoints.doctor.bookAppointment, payload);
    return res.data;
  } catch (error) {
    console.error("Error creating appointment:", error);
    throw error;
  }
};