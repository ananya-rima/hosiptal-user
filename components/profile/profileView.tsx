"use client";
import { useState, useEffect } from "react";
import { useProfileQuery } from "@/customHooks/query/profile.query.hooks";
import { User, Mail, MapPin, Zap, Phone, Edit3 } from "lucide-react";

export default function ProfileView() {
  const [mounted, setMounted] = useState(false);
  const { data, isLoading } = useProfileQuery();
  const user = data?.data;

  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      {/* 1. Main Hero Card - Highlighted Variant */}
      <div className="relative p-1 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 rounded-[3rem]">
        <div className="bg-[#1a1f2e] rounded-[2.9rem] p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center gap-10 overflow-hidden relative">
          {/* Background Highlight Decor */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-cyan-500/10 blur-[80px] rounded-full"></div>

          {/* Avatar - Bright & Eye-catchy */}
          <div className="relative z-10">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl bg-white p-1 shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
              {/* <div className="w-full h-full rounded-[1.3rem] bg-[#0f111a] flex items-center justify-center text-4xl font-black text-white">
                {user?.first_name?.charAt(0)} */}
              <img
                src={`https://api.dicebear.com/7.x/personas/svg?seed=${user?.first_name || "User"}`}
                alt="avatar"
                className="w-full h-full object-cover rounded-[1.3rem]"
              />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left z-10">
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4">
              {user?.first_name}{" "}
              <span className="text-cyan-500">{user?.last_name}</span>
            </h1>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-bold text-white/60">
                  Profile Status: Active
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Info Grid - Secondary Elevation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Info Card */}
        <div className="md:col-span-2 bg-[#1a1f2e] border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-xl relative overflow-hidden">
          <h3 className="text-xl font-bold text-white mb-10 flex items-center gap-3">
            <User className="text-cyan-500" /> General Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            <DetailItem
              label="Full Name"
              value={`${user?.first_name} ${user?.last_name}`}
            />
            <DetailItem label="Email Address" value={user?.email} />
            <DetailItem
              label="Phone Number"
              value={user?.phone || "+880 1XXX-XXXXXX"}
            />
            <DetailItem
              label="Location"
              value={user?.address || "Durgapur, WB"}
            />
          </div>
        </div>

        {/* Side Card - Blue Tint */}
        <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-cyan-500/10">
          <Zap size={40} fill="currentColor" className="mb-6" />
          <h4 className="text-2xl font-black mb-2 tracking-tight">
            Premium Member
          </h4>
          <p className="text-white/80 text-sm leading-relaxed mb-8">
            You have full access to our hospital management features.
          </p>
          <div className="py-4 bg-black/20 rounded-2xl text-center font-bold text-xs uppercase tracking-widest border border-white/20">
            View Analytics
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: any }) {
  return (
    <div className="space-y-1 group">
      <p className="text-[10px] font-black text-cyan-500/50 uppercase tracking-widest group-hover:text-cyan-400 transition-colors">
        {label}
      </p>
      <p className="text-lg font-bold text-white/90 tracking-tight">
        {value || "---"}
      </p>
    </div>
  );
}
