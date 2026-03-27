import AxiosInstance from "../axios/axios";

export const fetchDoctorListData = async (
  page: number,
  limit: number,
  search: string,
) => {
  const response = await AxiosInstance.post(
    `/user/doctor/list?page=${page}&limit=${limit}&search=${search}`,
  );
  return response.data;
};

export const fetchDoctorSlots = async (doctorId: string, date: string) => {
  try {
    const response = await AxiosInstance.post(`/user/slot/list`, {
      doctorId,
      date,
    });
    return response.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
