"use client";
import { useState, useEffect } from "react";
import { useProfileQuery } from "@/customHooks/query/profile.query.hooks";
import { useLogoutMutation } from "@/customHooks/mutation/auth.mutation.hooks";
import { LogOut, User, ChevronDown, Activity } from "lucide-react";
import { useRouter } from "next/navigation";
import LogoutModal from "@/components/modal/logoutModal";
import { toast } from "sonner";

export default function Header() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  
  // ১. সেশন এবং প্রোফাইল ডাটা কল করা

  const { data: profileData } = useProfileQuery();
  const { mutate: logoutMutate, isPending: isLogoutPending } =
    useLogoutMutation();

  const [isOpen, setIsOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // ২. শুধুমাত্র আপনার আগের ম্যানুয়াল লগআউট ফাংশন
  const handleLogout = () => {
    logoutMutate(undefined, {
      onSuccess: () => {
        toast.success("Logged out successfully");
        setIsLogoutModalOpen(false);
        // লগআউট হলে একদম মেইন হোমপেজে পাঠিয়ে দেবে
        window.location.href = "/";
      },
      onError: () => {
        // ব্যাকএন্ডে এরর দিলেও ফ্রন্টএন্ড থেকে বের করে দেওয়া নিরাপদ
        setIsLogoutModalOpen(false);
        window.location.href = "/";
      },
    });
  };

  // ৩. ডাটা ডিসপ্লে লজিক (গুগল বা ম্যানুয়াল যেটাই হোক)
  const user = profileData?.data;
  const displayName = user
    ? `${user.first_name} ${user.last_name || ""}`
    : "Guest";

  const displayEmail = user?.email || "No email provided";

  const displayRole = user?.role || "User";
  if (!mounted)
    return (
      <header className="h-20 w-full border-b border-white/5 bg-[#0f111a]" />
    );

  return (
    <>
      <header className="h-20 flex items-center justify-between px-8 sticky top-0 z-50 bg-[#0f111a]/40 backdrop-blur-2xl border-b border-white/10 w-full">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-xl">
            <Activity size={14} className="text-cyan-500 animate-pulse" />
            <span className="text-[10px] font-black text-cyan-500 uppercase tracking-widest">
              {" "}
              Live Terminal{" "}
            </span>
          </div>
        </div>

        {/* প্রোফাইল সেকশন */}
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-3 p-1.5 pr-4 rounded-2xl border bg-white/5 border-white/10 hover:border-white/30 transition-all"
          >
            <div className="w-9 h-9 rounded-xl overflow-hidden bg-cyan-500/20 flex items-center justify-center border border-white/10">
              <span className="text-sm font-black text-cyan-400">
                {displayName.charAt(0).toUpperCase()}
              </span>
            </div>

            <div className="text-left hidden lg:block">
              <p className="text-[9px] text-cyan-400 font-black uppercase tracking-[0.2em]">
                {displayRole}
              </p>
              <p className="text-sm text-white font-bold tracking-tight">
                {displayName}
              </p>
            </div>
            <ChevronDown
              size={14}
              className={`text-white/20 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
            />
          </button>

          {isOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setIsOpen(false)}
              ></div>
              <div className="absolute right-0 mt-4 w-64 bg-[#161922] border border-white/10 rounded-[1.5rem] shadow-2xl py-2 z-50 overflow-hidden">
                <div className="px-5 py-4 border-b border-white/5 mb-2 bg-white/5">
                  <p className="text-sm text-white font-bold truncate">
                    {displayName}
                  </p>
                  <p className="text-[11px] text-white/40 truncate">
                    {displayEmail}
                  </p>
                </div>

                <div className="px-2 space-y-1">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      router.push("/dashboard/profile");
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-white/60 hover:text-cyan-400 hover:bg-white/5 rounded-xl transition-all"
                  >
                    <User size={18} /> Profile
                  </button>

                  <button
                    onClick={() => {
                      setIsOpen(false);
                      setTimeout(() => setIsLogoutModalOpen(true), 100);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 font-bold hover:bg-red-500/10 rounded-xl transition-all"
                  >
                    <LogOut size={18} /> Log Out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </header>

      {/* লগআউট মোডাল */}
      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleLogout} // আপনার আগের মিউটেশন কল করবে
        isPending={isLogoutPending}
      />
    </>
  );
}
