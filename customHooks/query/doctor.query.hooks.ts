import {
  fetchDoctorListData,
  fetchDoctorSlots,
} from "@/api/functions/doctor.api";
import { DoctorListResponse } from "@/typeScript/doctorInterface/doctor.interface";
import { useQuery } from "@tanstack/react-query";

export const useDoctorListQuery = (
  page: number,
  limit: number,
  search: string,
) => {
  return useQuery<DoctorListResponse>({
    queryKey: ["doctor-list", page, search],
    queryFn: () => fetchDoctorListData(page, limit, search),
  });
};

export const useDoctorSlotsQuery = (doctorId: string, date: string) => {
  return useQuery({
    queryKey: ["doctor-slots", doctorId, date],
    queryFn: () => fetchDoctorSlots(doctorId, date),

    enabled: !!doctorId && !!date,
  });
};
