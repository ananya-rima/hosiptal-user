import { useQuery } from "@tanstack/react-query";
import { profileApi } from "@/api/functions/profile.api";
import { ProfileResponse } from "@/typeScript/userInterface/user.interface";
import { Cookies } from "react-cookie";

export const useProfileQuery = () => {
  const cookies = new Cookies();
  const token = cookies.get("token");

  return useQuery<ProfileResponse>({
    queryKey: ["USER_PROFILE"],
    queryFn: ()=> profileApi(),
    enabled: !!token, // Token thaklei shudhu query cholbe
    // Fail korle bar bar try korbe na (Loop bondho korar mukhyo upay)
    retry: false,
    staleTime: 10 * 60 * 1000, // 10 mins cache
    // retry: 1,
  });
};