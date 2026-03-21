import { useQuery } from "@tanstack/react-query";
import { fetchUserHistory } from "@/api/functions/userDetails.api";
import { UserHistoryResponse } from "@/typeScript/userInterface/user.interface";
export const useUserHistory = (userId: string, doctorId?: string) => {
  return useQuery<UserHistoryResponse>({ 
    queryKey: ["userHistory", userId, doctorId],
    queryFn: () => fetchUserHistory(userId, doctorId),
    enabled: !!userId, 
    staleTime: 5 * 60 * 1000, 
  });
};