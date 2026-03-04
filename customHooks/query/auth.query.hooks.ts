import { useMutation } from "@tanstack/react-query";
import { Cookies, useCookies } from "react-cookie";
import { useGlobalHooks } from "../globalHooks/globalHooks";
import { toast } from "sonner";
import { RegistrationFunction } from "@/api/functions/register.api";
import { verifyOtpApi } from "@/api/functions/otp.api";
import { LoginFunction } from "@/api/functions/login.api";
import { resendOtpApi } from "@/api/functions/resendotp.api";
// import login from "@/api/functions/login.api";

//register
export const useSignUpMutation = () => {
  const [cookies, setCookie] = useCookies(["userId"]);
  const { queryClient } = useGlobalHooks();

  return useMutation({
    mutationFn: RegistrationFunction,
    onSuccess: (response) => {
      // Destructure with fallbacks
      const { status, message, data } = response || {};

      if (status === true || status === "true") {
        toast.success(message || "Registration successful!");
        setCookie("userId", data?.id || "", { path: "/" });
        // Only invalidate if you have a "User List" or "Profile" query to refresh
        setCookie("email", data?.email || "", {
          path: "/",
          maxAge: 3600,
          sameSite: "lax",
        });
        queryClient.invalidateQueries({ queryKey: ["USER_DATA"] });
      } else {
        toast.error(message || "An unexpected error occurred.");
      }
    },
    onError: (error) => {
      // This catches the 'throw' from your RegisterFunction
      const errorMessage = error?.message || "Server connection failed";
      toast.error(errorMessage);
      console.error("Mutation Error:", error);
    },
  });
};

//otp
export const useOtpMutation = () => {
  const cookies = new Cookies();
  const { queryClient } = useGlobalHooks();

  return useMutation({
    mutationFn: verifyOtpApi,
    onSuccess: (response) => {
      // Destructure with fallbacks
      const { status, message } = response || {};

      if (status === true || status === "true") {
        toast.success(message || "Otp Verified Successfully!");
        // Only invalidate if you have a "User List" or "Profile" query to refresh
        queryClient.invalidateQueries({ queryKey: ["USER_DATA"] });
      } else {
        toast.error(message || "An unexpected error occurred.");
      }
    },
    onError: (error) => {
      // This catches the 'throw' from your RegisterFunction
      const errorMessage = error?.message || "Server connection failed";
      toast.error(errorMessage);
      console.error("Mutation Error:", error);
    },
  });
};

// -----------------------------
// RESEND OTP HOOK
// -----------------------------

export const useResendOtpMutation = () => {
  const { queryClient } = useGlobalHooks();

  return useMutation({
    mutationFn: resendOtpApi,
    onSuccess: (response) => {
      const { status, message } = response || {};

      if (status === true || status === "true") {
        toast.success(message || "OTP resent successfully!");
      } else {
        toast.error(message || "Failed to resend OTP.");
      }
    },
    onError: (error: any) => {
      const errorMessage = error?.message || "Server connection failed";
      toast.error(errorMessage);
      console.error("Resend OTP Error:", error);
    },
  });
};

//signIn
export const useSignInMutation = () => {
  const [cookies, setCookie] = useCookies(["token"]);
  const { queryClient } = useGlobalHooks();

  return useMutation({
    mutationFn: LoginFunction,
    onSuccess: (response) => {
      // Destructure with fallbacks
      const { status, message, data } = response || {};

      if (status === true || status === "true") {
        toast.success(message || "Login successful!");
        setCookie("token", data?.token || "", { path: "/" });
        // Only invalidate if you have a "User List" or "Profile" query to refresh
        queryClient.invalidateQueries({ queryKey: ["USER_DATA"] });
      } else {
        toast.error(message || "An unexpected error occurred.");
      }
    },
    onError: (error) => {
      // This catches the 'throw' from your RegisterFunction
      const errorMessage = error?.message || "Server connection failed";
      toast.error(errorMessage);
      console.error("Mutation Error:", error);
    },
  });
};
