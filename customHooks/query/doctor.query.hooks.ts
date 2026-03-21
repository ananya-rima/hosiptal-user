import { fetchDoctorListData, fetchDoctorSlots } from "@/api/functions/doctor.api";
import { DoctorListResponse } from "@/typeScript/doctorInterface/doctor.interface";
import { useQuery } from "@tanstack/react-query";

export const useDoctorListQuery = (page: number, limit: number, search: string) => {
  return useQuery<DoctorListResponse>({
    // queryKey-te search add kora holo jate search korlei refetch hoy
    queryKey: ["doctor-list", page, search], 
    queryFn: () => fetchDoctorListData(page, limit, search),
  });
};

// 2. 🟢 New Slot List Query (Add this part)
export const useDoctorSlotsQuery = (doctorId: string, date: string) => {
  return useQuery({
    // queryKey-te doctorId ebong date thaka jaruri jate date change holei refetch hoy
    queryKey: ["doctor-slots", doctorId, date],
    queryFn: () => fetchDoctorSlots(doctorId, date),
    // 💡 Logic: jodi doctorId ba date na thake, tobe API call hobe na (enabled property)
    enabled: !!doctorId && !!date, 
  });
};