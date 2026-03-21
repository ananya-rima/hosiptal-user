"use client";

import {
  useOtpMutation,
  useResendOtpMutation,
} from "@/customHooks/mutation/auth.mutation.hooks";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useCookies } from "react-cookie";
import { toast } from "sonner";

export default function VerifyOtp() {
  const [cookies] = useCookies(["userId"]);
  const router = useRouter();
  const { mutate, isPending, data, isSuccess } = useOtpMutation();
  const { mutate: resendOtp, isPending: isResending } = useResendOtpMutation();

  const inputsRef = useRef<HTMLInputElement[]>([]);

  // Auto focus first box
  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  // Handle input change
  const handleChange = (e: any, index: number) => {
    const value = e.target.value.replace(/\D/g, "").slice(-1);
    e.target.value = value;

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  // Handle backspace
  const handleKeyDown = (e: any, index: number) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const otpValue = inputsRef.current
      .map((input) => input?.value || "")
      .join("");

    if (otpValue.length !== 6) {
      toast.error("Please enter full 6-digit OTP");
      return;
    }

    const payload = {
      userId: cookies.userId || "",
      otp: otpValue,
    };

    mutate(payload);
  };

  useEffect(() => {
    if (isSuccess) {
      if (data?.status === true) {
        // toast.success(data?.message || "OTP Verified Successfully!");
        router.push("/auth/signin");
      } else {
        toast.error(data?.message || "OTP Verification Failed.");
      }
    }
  }, [isSuccess, data, router]);

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Glass Card Center */}
      <div
        className="relative z-10 w-full max-w-md 
                   p-8 rounded-3xl
                   bg-white/20 backdrop-blur-xl
                   border border-white/30
                   shadow-2xl
                   transition duration-500 hover:scale-[1.02] hover:shadow-cyan-400/40"
      >
        {/* Heading */}
        <div className="text-center mb-8">
          <h2
            className="text-3xl font-bold bg-gradient-to-r 
                       from-cyan-300 to-blue-500 
                       bg-clip-text text-transparent"
          >
            Verify OTP
          </h2>
          <p className="text-white/80 text-sm mt-2">
            Enter the 6-digit code sent to your email
          </p>
        </div>

        {/* OTP Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* OTP Inputs */}
          <div className="grid grid-cols-6 gap-2 sm:gap-4">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <input
                key={index}
                ref={(el) => {
                  inputsRef.current[index] = el!;
                }}
                type="text"
                maxLength={1}
                onChange={(e) => handleChange(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="w-full h-12 sm:h-14
           text-center text-lg sm:text-xl font-bold
           rounded-xl
           bg-white/30 text-white
           border border-white/40
           focus:outline-none
           focus:ring-2 focus:ring-cyan-400"
              />
            ))}
          </div>
          {/* Submit Button */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3.5 rounded-xl 
             bg-gradient-to-r from-cyan-400 to-blue-600
             text-white font-bold uppercase tracking-widest text-xs
             transition-all duration-300
             hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/25
             disabled:opacity-70 disabled:cursor-not-allowed
             flex items-center justify-center gap-3"
          >
            {isPending ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span>Verifying Code...</span>
              </>
            ) : (
              "Verify OTP"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
