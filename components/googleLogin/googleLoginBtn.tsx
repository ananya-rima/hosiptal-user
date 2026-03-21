"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import { LogOut } from "lucide-react";

export default function GoogleLoginBtn() {
  const { data: session, status } = useSession();

  // যদি লোডিং অবস্থায় থাকে
  if (status === "loading") {
    return <div className="animate-pulse bg-gray-200 h-10 w-32 rounded-xl"></div>;
  }

  // যদি ইউজার লগইন করা থাকে
  if (session) {
    return (
      <div className="flex items-center gap-3">
        <div className="flex flex-col items-end">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Welcome back,</p>
          <p className="text-xs font-bold text-gray-800">{session.user?.name}</p>
        </div>
        <img 
          src={session.user?.image || ""} 
          alt="User" 
          className="w-10 h-10 rounded-full border-2 border-emerald-500 shadow-sm"
        />
        <button 
          onClick={() => signOut()}
          className="p-2 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
          title="Logout"
        >
          <LogOut size={18} />
        </button>
      </div>
    );
  }

  // যদি ইউজার লগইন না করা থাকে (গুগল বাটন)
  return (
    <button 
      onClick={() => signIn("google")}
      className="group flex items-center gap-4 bg-white border border-gray-200 pl-2 pr-6 py-2 rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-200 transition-all active:scale-95"
    >
      <div className="bg-gray-50 p-2 rounded-xl group-hover:bg-emerald-50 transition-colors">
        <img 
          src="https://authjs.dev/img/providers/google.svg" 
          alt="Google" 
          className="w-5 h-5"
        />
      </div>
      <span className="text-xs font-black text-gray-700 uppercase tracking-widest">
        Continue with <span className="text-emerald-500">Google</span>
      </span>
    </button>
  );
}