"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useParams } from "next/navigation";
import { useResetPasswordMutation } from "@/customHooks/mutation/auth.mutation.hooks";
import { useState } from "react";
import { Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";

const schema = yup.object().shape({
  password: yup
    .string()
    .min(6, "Minimum 6 characters required")
    .required("Password is required"),
  confirm_password: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Please confirm your password"),
});

export default function ResetPasswordForm() {
  const { id, token } = useParams(); // URL theke id ar token auto pick korbe
  const { mutate, isPending } = useResetPasswordMutation();
  const [showPass, setShowPass] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: any) => {
    mutate({
      id: id as string,
      token: token as string,
      data: {
        password: data.password,
        confirm_password: data.confirm_password,
      },
    });
  };

  return (
    <div className="w-full max-w-md p-8 rounded-3xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-400/20 text-cyan-300 mb-4">
          <ShieldCheck size={32} />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Reset Password</h2>
        <p className="text-white/70 text-sm">
          Please enter your new password below to regain access to your account.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* New Password Field */}
        <div className="relative">
          <input
            {...register("password")}
            type={showPass ? "text" : "password"}
            placeholder="New Password"
            className="w-full p-4 pl-12 rounded-xl bg-white/10 text-white placeholder-white/50 border border-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:bg-white/20 transition-all"
          />
          <Lock
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50"
            size={18}
          />
          <button
            type="button"
            onClick={() => setShowPass(!showPass)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
          >
            {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
          {errors.password && (
            <p className="text-red-400 text-xs mt-1 ml-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div className="relative">
          <input
            {...register("confirm_password")}
            type="password"
            placeholder="Confirm New Password"
            className="w-full p-4 pl-12 rounded-xl bg-white/10 text-white placeholder-white/50 border border-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:bg-white/20 transition-all"
          />
          <Lock
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50"
            size={18}
          />
          {errors.confirm_password && (
            <p className="text-red-400 text-xs mt-1 ml-1">
              {errors.confirm_password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-bold text-lg shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
        >
          {isPending ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
}
