// api.ts (Shudhu logic, tai .ts)
import { AxiosInstance } from "../axios/axios";
import { endpoints } from "../endpoints/endpoints";

export const getNearbyDiagnostics = async (lat: number, lng: number) => {
   
  const { data } = await AxiosInstance.get(endpoints.diagnostic.nearby, {
    params: { lat, lng }
  });
  return data;
};