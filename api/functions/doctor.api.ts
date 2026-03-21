import AxiosInstance from "../axios/axios";

// Doctor List Fetch API
export const fetchDoctorListData = async (page: number, limit: number, search: string) => {
  const response = await AxiosInstance.post(
    `/user/doctor/list?page=${page}&limit=${limit}&search=${search}`
  );
  return response.data;
};

// 2. 🟢 Get Doctor Slots API (Eta add koro)
export const fetchDoctorSlots = async (doctorId: string, date: string) => {
  try {
    const response = await AxiosInstance.post(`/user/slot/list`, { 
      doctorId, 
      date 
    });
    return response.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};

// // Appointment Create API
// export const createAppointmentApi = async (payload: any) => {
//   const response = await AxiosInstance.post("/doctor/appointment", payload);
//   return response.data;
// };