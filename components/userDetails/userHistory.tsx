

"use client";
import React from "react";
import { useUserHistory } from "@/customHooks/query/userDetails.query.hooks";
import { useProfileQuery } from "@/customHooks/query/profile.query.hooks";
import { Calendar, Clock, Activity, Hash, UserCircle2 } from "lucide-react";
import HistorySkeleton from "../skeleton/historySkeleton";

export default function UserHistory() {
  const { data: profileData } = useProfileQuery();
  const userId = profileData?.data?._id;

  const { data, isLoading, isError } = useUserHistory(userId as string);

  if (isLoading)
    return (
      <div className="space-y-8">
        <div className="px-6 h-10 w-48 bg-white/5 animate-pulse rounded-lg mb-4"></div>
        <HistorySkeleton rows={3} />
      </div>
    );

  if (isError || !data?.data || data.data.length === 0)
    return (
      <div className="py-20 text-center bg-[#1a1f2e] border border-white/5 rounded-[3rem] shadow-xl">
        <div className="mb-6 opacity-20 flex justify-center">
          <Activity size={60} className="text-white" />
        </div>
        <h3 className="text-xl font-black text-white uppercase tracking-tighter">
          Timeline Empty
        </h3>
        <p className="text-xs text-white/40 mt-2 font-bold uppercase tracking-widest">
          No previous consultation records found.
        </p>
      </div>
    );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Header Stat */}
      <div className="flex items-center justify-between px-6">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter uppercase leading-none">
            Consultation <span className="text-cyan-500 italic">Logs</span>
          </h2>
          <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mt-2">
            Archived medical appointments
          </p>
        </div>
        <div className="px-6 py-3 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl">
          <p className="text-[10px] font-black text-cyan-500 uppercase tracking-widest leading-none mb-1">
            Total Records
          </p>
          <p className="text-2xl font-black text-white leading-none">
            {data.totalAppointments.toString().padStart(2, "0")}
          </p>
        </div>
      </div>

      {/* List Wrapper */}
      <div className="grid grid-cols-1 gap-4">
        {data.data.map((item: any) => (
          <div
            key={item._id}
            className="group relative bg-[#1a1f2e] border border-white/5 hover:border-cyan-500/30 rounded-[2.5rem] p-8 transition-all duration-500 shadow-xl overflow-hidden"
          >
            {/* Subtle Gradient Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              {/* Doctor & Patient Info */}
              <div className="flex items-center gap-6 flex-1">
                <div className="w-16 h-16 rounded-[1.5rem] bg-white/5 border border-white/10 flex items-center justify-center text-cyan-500 group-hover:bg-cyan-500 group-hover:text-[#0f111a] transition-all duration-500">
                  <UserCircle2 size={32} strokeWidth={1.5} />
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-500 text-[8px] font-black rounded-md uppercase border border-cyan-500/20 tracking-tighter">
                      Practitioner
                    </span>
                    <p className="text-lg font-black text-white uppercase tracking-tight">
                       {item.doctorId?.name || "Specialist"}
                    </p>
                  </div>
                  <p className="text-[11px] font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
                    <Hash size={12} className="text-cyan-500/50" /> Patient:{" "}
                    {item.name || "N/A"}
                  </p>
                </div>
              </div>

              {/* Schedule Details */}
              <div className="flex items-center gap-10 md:gap-16">
                <div className="space-y-1 text-center md:text-left">
                  <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em]">
                    Scheduled Date
                  </p>
                  <div className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-widest">
                    <Calendar size={14} className="text-cyan-500" />
                    {new Date(item.date).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </div>

                <div className="space-y-1 text-center md:text-left">
                  <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em]">
                    Allotted Time
                  </p>
                  <div className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-widest">
                    <Clock size={14} className="text-amber-500" />
                    {item.time || "Pending"}
                  </div>
                </div>
              </div>

              {/* Status Badge */}
              <div className="w-full md:w-auto">
                <div
                  className={`text-center px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border transition-all ${
                    item.status?.toLowerCase() === "accepted"
                      ? "bg-cyan-500 text-[#0f111a] border-cyan-500 shadow-[0_0_25px_rgba(6,182,212,0.2)]"
                      : "bg-white/5 text-white/40 border-white/10"
                  }`}
                >
                  {item.status || "In Review"}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}



