import AxiosInstance from "@/api/axios/axios";
import { endpoints } from "@/api/endpoints/endpoints";
import { useQuery } from "@tanstack/react-query";
import { DiagnosticResponse } from "@/typeScript/nearbyInterface/nearby.interface";
export const useNearbyDiagnostics = (lat: number | null, lng: number | null) => {
  return useQuery<DiagnosticResponse>({
    queryKey: ["nearby-diagnostics", lat, lng],
    queryFn: async () => {
      const { data } = await AxiosInstance.get(endpoints.diagnostic.nearby, {
        params: { 
          lat, 
          lng, 
          distance: 500000 // 👈 Ekhane manually 500km pathalam jate Bankura cover hoy
        },
      });
      return data;
    },
    enabled: !!lat && !!lng,
  });
};