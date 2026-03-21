import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createAppointment } from "@/api/functions/appointment.api";
import { toast } from "sonner"; 
import { AppointmentResponse, AppointmentPayload } from "@/typeScript/doctorInterface/doctor.interface";

export const useAppointmentMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<AppointmentResponse, Error, AppointmentPayload>({
    mutationFn: createAppointment,
    onSuccess: (response) => {
      if (response.status) {
        toast.success(response.message || "Appointment booked!");
        
        queryClient.invalidateQueries({ queryKey: ["appointments"] });
      }
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Booking failed");
    },
  });
};