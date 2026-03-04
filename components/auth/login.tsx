"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useRouter } from "next/navigation";
import { useSignInMutation } from "@/customHooks/query/auth.query.hooks";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { Cookies } from "react-cookie";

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
    console.log("Token saved:",data.token);

    cookies.set("userId", data.data.id, {
      path: "/",
      sameSite: "lax",
    });
    console.log("userId saved:",data.data.id);

    router.push("/pages/home");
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
          <h2 className="text-3xl font-bold text-white text-center mb-6">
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
            <div className="relative">
              <input
                {...register("password")}
                type={showPassword ? "text" : "password"}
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
                {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>

              <p className="text-red-400 text-sm mt-1">
                {errors.password?.message}
              </p>
            </div>

            {/* Button */}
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
              {isPending ? "Logging in..." : "Login"}
            </button>
          </form>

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
