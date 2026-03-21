"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForgotMutation } from "@/customHooks/mutation/auth.mutation.hooks";
import Link from "next/link";
import { ChevronLeft, Mail } from "lucide-react";

const schema = yup.object().shape({
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
});

export default function ForgotPasswordForm() {
  const { mutate, isPending } = useForgotMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: { email: string }) => {
    mutate(data);
  };

  return (
    <div className="w-full max-w-md p-8 rounded-3xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl transition duration-500 hover:shadow-cyan-400/30">
      {/* Back Button */}
      <Link
        href="/auth/signin"
        className="inline-flex items-center text-cyan-300 text-sm mb-6 hover:text-cyan-100 transition-colors"
      >
        <ChevronLeft size={18} className="mr-1" /> Back to Login
      </Link>

      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-400/20 text-cyan-300 mb-4">
          <Mail size={32} />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Forgot Password?</h2>
        <p className="text-white/70 text-sm">
          No worries! Enter your email below and we'll send you a secure link to
          reset your password.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <div className="relative">
            <input
              {...register("email")}
              type="email"
              placeholder="Enter your email address"
              className="w-full p-4 pl-12 rounded-xl bg-white/10 text-white placeholder-white/50 border border-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:bg-white/20 transition-all"
            />
            <Mail
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50"
              size={20}
            />
          </div>
          {errors.email && (
            <p className="text-red-400 text-xs mt-2 ml-1">
              {errors.email.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-bold text-lg shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? (
            <span className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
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
              Processing...
            </span>
          ) : (
            "Send Reset Link"
          )}
        </button>
      </form>
    </div>
  );
}
