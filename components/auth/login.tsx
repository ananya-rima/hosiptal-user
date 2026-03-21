"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useRouter } from "next/navigation";
import { useSignInMutation } from "@/customHooks/mutation/auth.mutation.hooks";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { Cookies } from "react-cookie";
import { signIn } from "next-auth/react";

const schema = yup.object().shape({
  email: yup.string().email("Invalid format").required("Required"),
  password: yup.string().min(6, "Min 6 characters").required("Required"),
});

export default function LoginForm() {
  const { mutate, isPending, isSuccess, data } = useSignInMutation();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onBlur",
  });

  const onSubmit = (formData: any) => {
    mutate(formData);
  };

  useEffect(() => {
    if (isSuccess && data?.status === true) {
      const cookies = new Cookies();

      cookies.set("token", data.token, {
        path: "/",
        sameSite: "lax",
      });
      console.log("Token saved:", data.token);

      cookies.set("userId", data.data.id, {
        path: "/",
        sameSite: "lax",
      });
      console.log("userId saved:", data.data.id);

      router.push("/dashboard");
    }
  }, [isSuccess, data, router]);

  return (
    <div className="relative min-h-screen flex flex-col md:flex-row overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-left bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* LEFT SIDE - Premium Floating Text */}
      <div className="relative z-10 w-full md:w-1/2 flex items-center justify-center px-8 py-16 text-center md:text-left">
        <div className="max-w-xl space-y-6">
          <h1
            className="text-4xl md:text-6xl font-extrabold 
            bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 
            bg-clip-text text-transparent
            leading-tight
            transition duration-500 hover:scale-105"
          >
            Welcome Back 👋
          </h1>

          <p
            className="text-white/80 text-lg md:text-xl leading-relaxed 
            transition duration-300 hover:text-white"
          >
            Access your healthcare dashboard, manage appointments, and stay
            connected with our secure platform.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE - LOGIN FORM */}
      <div className="relative z-10 w-full md:w-1/2 flex items-center justify-center px-6 py-12">
        <div
          className="w-full max-w-md p-8 rounded-3xl
          bg-white/20 backdrop-blur-xl
          border border-white/30
          shadow-2xl
          transition duration-500 hover:scale-[1.02] hover:shadow-cyan-400/40"
        >
          <h2 className="text-3xl font-bold text-center mb-6 
               bg-gradient-to-r from-cyan-300 to-blue-500 
               bg-clip-text text-transparent">
            Login to Account
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
            <div className="space-y-1">
              <div className="relative flex items-center">
                <input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="w-full p-3 pr-12 rounded-xl bg-white/30 
      text-white placeholder-white/70 
      focus:outline-none focus:ring-2 focus:ring-cyan-400
      transition-all duration-300"
                />

                {/* Eye Button - input এর একদম মাঝখানে থাকবে */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 text-white/70 hover:text-white transition-colors p-1"
                >
                  {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </div>

              {/* Forgot Password and Error Message - input এর নিচে আলাদাভাবে */}
              <div className="flex justify-between items-center px-1">
                <p className="text-red-400 text-[10px] font-medium uppercase tracking-wider">
                  {errors.password?.message}
                </p>
                <Link
                  href="/auth/forgotpassword"
                  className="text-xs text-cyan-300 hover:text-white transition-colors duration-200 font-medium"
                >
                  Forgot Password?
                </Link>
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={isPending}
              className="w-full py-3.5 rounded-xl 
  bg-gradient-to-r from-cyan-400 to-blue-600
  text-white font-bold uppercase tracking-widest text-xs
  transition-all duration-300
  hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/25
  disabled:opacity-70 disabled:cursor-not-allowed
  flex items-center justify-center gap-2"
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
                  <span>Processing...</span>
                </>
              ) : (
                "Login to System"
              )}
            </button>
          </form>
          {/* --- Google Login Section --- */}
          <div className="mt-8 space-y-6">
            {/* Divider */}
            <div className="relative flex items-center justify-center">
              <div className="w-full h-[1px] bg-white/20"></div>
              <span className="absolute bg-transparent backdrop-blur-md px-4 text-[10px] font-black text-white/50 uppercase tracking-[0.2em]">
                Or Connect With
              </span>
            </div>

            {/* Google Button */}
            <button
              type="button"
              onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
              className="w-full group flex items-center justify-center gap-3 py-3.5 rounded-xl 
    bg-white/10 border border-white/20 text-white
    transition-all duration-300
    hover:bg-white hover:text-black hover:scale-[1.02] hover:shadow-xl"
            >
              <img
                src="https://authjs.dev/img/providers/google.svg"
                alt="Google"
                className="w-5 h-5 group-hover:scale-110 transition-transform"
              />
              <span className="text-xs font-black uppercase tracking-widest">
                Continue with Google
              </span>
            </button>
          </div>

          <div className="text-center mt-6 text-white/80 text-sm">
            Don’t have an account?{" "}
            <Link
              href="/auth/signup"
              className="font-semibold bg-gradient-to-r 
              from-cyan-400 to-blue-500 
              bg-clip-text text-transparent hover:opacity-80"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
