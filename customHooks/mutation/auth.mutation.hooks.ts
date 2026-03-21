"use client";
import { useMutation } from "@tanstack/react-query";
import { Cookies, useCookies } from "react-cookie";
import { useGlobalHooks } from "../globalHooks/globalHooks";
import { toast } from "sonner";
import { RegistrationFunction } from "@/api/functions/register.api";
import { verifyOtpApi } from "@/api/functions/otp.api";
import { LoginFunction } from "@/api/functions/login.api";
import { resendOtpApi } from "@/api/functions/resendotp.api";
import { forgotPasswordApi, resetPasswordApi } from "@/api/functions/reset.api";
import { useRouter } from "next/navigation";
import AxiosInstance from "@/api/axios/axios";
import { endpoints } from "@/api/endpoints/endpoints";

// --- ইন্টারফেস ইমপোর্ট ---
import { 
  registerResponse, 
  registerPayload, 
  otpResponse, 
  otpPayload, 
  ForgotResponse, 
  ForgotPayload, 
  ResetPayload,
  LoginPayload,
  LoginResponse

} from "@/typeScript/authInterface/auth.interface";

// register
export const useSignUpMutation = () => {
  const [cookies, setCookie] = useCookies(["userId", "email"]);
  const { queryClient } = useGlobalHooks();

  return useMutation<registerResponse, Error, registerPayload>({
    mutationFn: RegistrationFunction,
    onSuccess: (response) => {
      const { status, message, data } = response || {};

      // if (status === true || status === "true") {
      if (String(status) === "true") {
        toast.success(message || "Registration successful!");
        setCookie("userId", data?.id || "", { path: "/" });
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
      const errorMessage = error?.message || "Server connection failed";
      toast.error(errorMessage);
      console.error("Mutation Error:", error);
    },
  });
};

// otp
export const useOtpMutation = () => {
  const { queryClient } = useGlobalHooks();

  return useMutation<otpResponse, Error, otpPayload>({
    mutationFn: verifyOtpApi,
    onSuccess: (response) => {
      const { status, message } = response || {};

      // if (status === true || status === "true") {
      if (String(status) === "true") {
        toast.success(message || "Otp Verified Successfully!");
        queryClient.invalidateQueries({ queryKey: ["USER_DATA"] });
      } else {
        toast.error(message || "An unexpected error occurred.");
      }
    },
    onError: (error) => {
      const errorMessage = error?.message || "Server connection failed";
      toast.error(errorMessage);
      console.error("Mutation Error:", error);
    },
  });
};

// resend otp
export const useResendOtpMutation = () => {
  return useMutation<otpResponse, Error, any>({
    mutationFn: resendOtpApi,
    onSuccess: (response) => {
      const { status, message } = response || {};

      // if (status === true || status === "true") {
      if (String(status) === "true") {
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

// signIn
export const useSignInMutation = () => {
  const [cookies, setCookie] = useCookies(["token"]);
  const { queryClient } = useGlobalHooks();

  return useMutation<LoginResponse, Error,LoginPayload >({
    mutationFn: LoginFunction,
    onSuccess: (response) => {
      const { status, message, data } = response || {};

      // if (status === true || status === "true") {
      if (String(status) === "true"){
        toast.success(message || "Login successful!");
        // setCookie("token", data?.token || "", { path: "/" });
        setCookie("token", response.token || "", { path: "/" });
        queryClient.invalidateQueries({ queryKey: ["USER_DATA"] });
      } else {
        toast.error(message || "An unexpected error occurred.");
      }
    },
    onError: (error) => {
      const errorMessage = error?.message || "Server connection failed";
      toast.error(errorMessage);
      console.error("Mutation Error:", error);
    },
  });
};

// Forgot Password
export const useForgotMutation = () => {
  return useMutation<ForgotResponse, Error, ForgotPayload>({
    mutationFn: forgotPasswordApi,
    onSuccess: (res) => {
      if (res.status === true) {
        toast.success(res.message || "Reset link sent to your email!");
      } else {
        toast.error(res.message || "Something went wrong");
      }
    },
    onError: (error: any) => {
      toast.error(error?.message || "Failed to send reset link");
    },
  });
};

// RESET PASSWORD
export const useResetPasswordMutation = () => {
  const router = useRouter();

  return useMutation<ForgotResponse, Error, ResetPayload>({
    mutationFn: resetPasswordApi,
    onSuccess: (res) => {
      
      if (String(status) === "true") {
      
        toast.success(res.message || "Password updated successfully!");
        setTimeout(() => {
          router.push("/auth/signin");
        }, 2000);
      } else {
        toast.error(res.message || "Failed to reset password");
      }
    },
    onError: (error: any) => {
      const errorMessage = error?.message || "Invalid or expired reset link";
      toast.error(errorMessage);
      console.error("Reset Password Error:", error);
    },
  });
};

// Logout
export const useLogoutMutation = () => {
  const { queryClient } = useGlobalHooks();
  const [,, removeCookie] = useCookies(["token", "refreshToken", "userId"]);

  return useMutation({
    mutationFn: async () => {
      return await AxiosInstance.post(endpoints.user.logout);
    },
    onSettled: () => {
      const options = { path: "/" };
      removeCookie("token", options);
      removeCookie("refreshToken" as any, options);
      removeCookie("userId" as any, options);
      removeCookie("email" as any, options);

      queryClient.clear();
      window.location.href = "/auth/signin";
    },
  });
};