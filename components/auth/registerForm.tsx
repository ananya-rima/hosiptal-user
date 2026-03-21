"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { FieldValues, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as yup from "yup";
import Link from "next/link";
import { useSignUpMutation } from "@/customHooks/mutation/auth.mutation.hooks";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const schema = yup.object().shape({
  firstName: yup
    .string()
    .trim()
    .min(2, "Name too short")
    .required("First name is required"),
  lastName: yup
    .string()
    .trim()
    .min(2, "Name too short")
    .required("Last name is required"),
  email: yup
    .string()
    .trim()
    .lowercase()
    .email("Please enter a valid email address")
    .required("Email address is required"),
  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Password do not match")
    .required("Please confirm your password"),
  address: yup
    .string()
    .trim()
    .min(5, "Please provide a complete address")
    .required("Physical address is required"),
});
export default function RegisterForm() {
  const { mutate, isPending } = useSignUpMutation();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(true);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: FieldValues) => {
    mutate(
      {
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        password: data.password,
        confirm_password: data.confirmPassword,
        address: data.address,
        /* role: data.role  */
      },
      {
        onSuccess: (res) => {
          if (res?.status) {
            router.push("/auth/otp");
          }
        },
        onError: (err) => {
          console.error("Registration failed:", err);
        },
      },
    );
  };
  return (
    <div className="relative min-h-screen flex flex-col md:flex-row overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          // backgroundImage:
          //   "url('https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2070&auto=format&fit=crop')",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* LEFT SIDE - Floating Premium Text */}
      <div className="relative z-10 w-full md:w-1/2 flex items-center justify-center px-8 py-16 text-center md:text-left">
        <div className="max-w-xl space-y-6">
          <h1
            className="text-4xl md:text-6xl font-extrabold 
          bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 
          bg-clip-text text-transparent
          leading-tight
          transition duration-500 hover:scale-105"
          >
            Smart Healthcare Platform
          </h1>

          <p
            className="text-white/80 text-lg md:text-xl leading-relaxed 
          transition duration-300 hover:text-white"
          >
            Manage appointments, patient records and services seamlessly with
            our secure & modern healthcare system.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE - REGISTER FORM */}
      <div className="relative z-10 w-full md:w-1/2 flex items-center justify-center px-6 py-12">
        <div
          className="w-full max-w-md p-8 rounded-3xl
        bg-white/20 backdrop-blur-xl
        border border-white/30
        shadow-2xl
        transition duration-500 hover:scale-[1.02] hover:shadow-blue-500/40"
        >
          <h2
            className="text-3xl font-bold text-center mb-6 
               bg-gradient-to-r from-cyan-300 to-blue-500 
               bg-clip-text text-transparent"
          >
            Create Account ✨
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* First Name */}
            <div>
              <input
                {...register("firstName")}
                placeholder="First Name"
                className="w-full p-3 rounded-xl bg-white/30 
              text-white placeholder-white/70 
              focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
              <p className="text-red-400 text-sm">
                {errors.firstName?.message}
              </p>
            </div>

            {/* Last Name */}
            <div>
              <input
                {...register("lastName")}
                placeholder="Last Name"
                className="w-full p-3 rounded-xl bg-white/30 
              text-white placeholder-white/70 
              focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
              <p className="text-red-400 text-sm">{errors.lastName?.message}</p>
            </div>

            {/* Email */}
            <div>
              <input
                {...register("email")}
                placeholder="Email Address"
                className="w-full p-3 rounded-xl bg-white/30 
              text-white placeholder-white/70 
              focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
              <p className="text-red-400 text-sm">{errors.email?.message}</p>
            </div>

            {/* Password */}
            <div className="relative">
              <input
                {...register("password")}
                type={showPassword ? "password" : "text"}
                placeholder="Password"
                className="w-full p-3 rounded-xl bg-white/30 
              text-white placeholder-white/70 
              focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 
              text-white/70 hover:text-white transition"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>

              <p className="text-red-400 text-sm mt-1">
                {errors.password?.message}
              </p>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <input
                {...register("confirmPassword")}
                type={showConfirmPassword ? "password" : "text"}
                placeholder="Confirm Password"
                className="w-full p-3 rounded-xl bg-white/30 
              text-white placeholder-white/70 
              focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 
              text-white/70 hover:text-white transition"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>

              <p className="text-red-400 text-sm mt-1">
                {errors.confirmPassword?.message}
              </p>
            </div>

            {/* Address */}
            <div>
              <textarea
                {...register("address")}
                rows={2}
                placeholder="Address"
                className="w-full p-3 rounded-xl bg-white/30 
              text-white placeholder-white/70 
              focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
              <p className="text-red-400 text-sm">{errors.address?.message}</p>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full py-3.5 rounded-xl 
  bg-gradient-to-r from-cyan-400 to-blue-500
  text-white font-bold uppercase tracking-widest text-xs
  transition-all duration-300
  hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/25
  disabled:opacity-70 disabled:cursor-not-allowed
  flex items-center justify-center gap-2"
            >
              {isPending ? (
                <>
                  {/* এনিমেটেড স্পিনার */}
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
                  <span>Creating Account...</span>
                </>
              ) : (
                "Register"
              )}
            </button>
          </form>

          <div className="text-center mt-6 text-white/80 text-sm">
            Already have an account?{" "}
            <Link
              href="/auth/signin"
              className="font-semibold bg-gradient-to-r 
            from-cyan-400 to-blue-500 
            bg-clip-text text-transparent hover:opacity-80"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
