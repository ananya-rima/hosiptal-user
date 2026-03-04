//  "use client";

// import { useOtpMutation } from "@/customHooks/query/auth.query.hooks";
// import { useRouter } from "next/navigation";
// import { useEffect } from "react";
// import { useCookies } from "react-cookie";
// import { toast } from "sonner";

// export default function VerifyOtp() {

// const [cookies, , removeCookie] = useCookies(["userId"]);
//   const router = useRouter();
//   const handleChange = (e, index) => {
//     const value = e.target.value.replace(/\D/g, "").slice(-1);
//     e.target.value = value;
//     if (value) {
//       const next = document.getElementById(`otp-${index + 1}`);
//       if (next) next.focus();
//     }
//   };

//   const { mutate, isPending, data, isSuccess } = useOtpMutation();

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     let otpValue = "";
//     for (let i = 1; i <= 6; i++) {
//       const box = document.getElementById(`otp-${i}`);
//       otpValue += box.value;
//     }
//     const userId = cookies.userId || "";
//     console.log("User ID from cookies:", userId);

//     const payload = {
//       userId: userId,
//       otp: otpValue,
//     };

//     console.log("Payload sending to API:", payload);

//     mutate(payload);
//   };
//   useEffect(() => {
//     if (isSuccess) {
//       if (data?.status === true) {
//         toast.success(data?.message || "OTP Verified Successfully!");
//         router.push("/auth/signin");
//       } else {
//         toast.error(data?.message || "OTP Verification Failed.");
//       }
//     }
//   }, [isSuccess, data]);

//   return (
//     <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">

//       {/* Background Image */}
//       <div
//         className="absolute inset-0 bg-cover bg-center"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2070&auto=format&fit=crop')",
//         }}
//       />

//       {/* Overlay */}
//       <div className="absolute inset-0 bg-blue-900/60 backdrop-blur-sm" />

//       {/* Glass Card */}
//       <div className="relative z-10 w-full max-w-sm sm:max-w-md
//                       p-6 sm:p-8 rounded-2xl
//                       bg-white/20 backdrop-blur-xl
//                       border border-white/30
//                       shadow-xl">

//         {/* Heading */}
//         <div className="text-center mb-6">
//           <h2 className="text-3xl font-bold bg-gradient-to-r
//                          from-cyan-400 to-blue-600
//                          bg-clip-text text-transparent">
//             Verify OTP
//           </h2>
//           <p className="text-white/80 text-sm mt-2">
//             Enter the 6-digit code sent to your email
//           </p>
//         </div>

//         {/* OTP Form */}
//         <form onSubmit={handleSubmit} className="space-y-6">

//           {/* OTP Boxes */}
//           <div className="flex justify-center gap-3">
//             {[1, 2, 3, 4, 5, 6].map((num) => (
//               <input
//                 key={num}
//                 id={`otp-${num}`}
//                 type="text"
//                 maxLength={1}
//                 onChange={handleChange}
//                 className="w-10 h-12 sm:w-12 sm:h-14
//                            text-center text-lg font-semibold
//                            rounded-lg
//                            bg-white/30 text-white
//                            border border-white/40
//                            focus:outline-none
//                            focus:ring-2 focus:ring-cyan-400
//                            backdrop-blur-md"
//               />
//             ))}
//           </div>

//           {/* Button */}
//           <button
//             type="submit"
//             disabled={isPending}
//             className="w-full py-2.5 rounded-lg font-semibold text-white
//                        bg-gradient-to-r from-cyan-400 to-blue-600
//                        hover:from-cyan-500 hover:to-blue-700
//                        transition duration-300
//                        disabled:opacity-50"
//           >
//             {isPending ? "Verifying..." : "Verify OTP"}
//           </button>
//         </form>

//         {/* Back to Login */}
//         <div className="text-center mt-6 text-sm text-white/80">
//           Back to{" "}
//           <span
//             onClick={() => router.push("/auth/login")}
//             className="cursor-pointer font-semibold bg-gradient-to-r
//                        from-cyan-400 to-blue-600
//                        bg-clip-text text-transparent hover:opacity-80 transition"
//           >
//             Login
//           </span>
//         </div>
//       </div>
//     </div>
//   );

// }

"use client";

import {
  useOtpMutation,
  useResendOtpMutation,
} from "@/customHooks/query/auth.query.hooks";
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
        toast.success(data?.message || "OTP Verified Successfully!");
        router.push("/auth/signin");
      } else {
        toast.error(data?.message || "OTP Verification Failed.");
      }
    }
  }, [isSuccess, data, router]);

  const handleResend = () => {
    const email = cookies.email;

    if (!email) {
      toast.error("Email not found. Please register again.");
      return;
    }

    resendOtp({ email });
  };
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
          <div className="text-center text-sm text-white/80">
            Didn’t receive code?{" "}
            <button
              type="button"
              onClick={handleResend}
              disabled={isResending}
              className="font-semibold text-cyan-300 hover:underline disabled:opacity-50"
            >
              {isResending ? "Sending..." : "Resend OTP"}
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3 rounded-xl 
                       bg-gradient-to-r from-cyan-400 to-blue-600
                       text-white font-semibold
                       transition duration-300
                       hover:scale-105 hover:shadow-lg
                       disabled:opacity-50"
          >
            {isPending ? "Verifying..." : "Verify OTP"}
          </button>
        </form>
      </div>
    </div>
  );
}
