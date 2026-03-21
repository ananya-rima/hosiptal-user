import React from "react";
import { Activity } from "lucide-react";

export default function DashboardSkeleton() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10 p-4 animate-pulse">
      
      {/* 1. Hero Section Skeleton */}
      <div className="h-48 bg-[#0f111a] border border-white/5 rounded-[2.5rem] p-10 flex flex-col justify-center gap-4">
        <div className="w-24 h-2 bg-cyan-500/20 rounded-full"></div>
        <div className="w-64 h-10 bg-white/5 rounded-2xl"></div>
        <div className="w-40 h-3 bg-white/5 rounded-full"></div>
      </div>

      {/* 2. Stats Grid Skeleton (সরাসরি ৩টি কার্ড, কোনো ম্যাপ নেই) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-[#0f111a] border border-white/5 p-7 rounded-[2.5rem] space-y-4">
          <div className="w-10 h-10 bg-white/5 rounded-2xl"></div>
          <div className="w-20 h-2 bg-white/5 rounded-full"></div>
          <div className="w-12 h-8 bg-white/10 rounded-xl"></div>
        </div>
        <div className="bg-[#0f111a] border border-white/5 p-7 rounded-[2.5rem] space-y-4">
          <div className="w-10 h-10 bg-white/5 rounded-2xl"></div>
          <div className="w-20 h-2 bg-white/5 rounded-full"></div>
          <div className="w-12 h-8 bg-white/10 rounded-xl"></div>
        </div>
        <div className="bg-[#0f111a] border border-white/5 p-7 rounded-[2.5rem] space-y-4">
          <div className="w-10 h-10 bg-white/5 rounded-2xl"></div>
          <div className="w-20 h-2 bg-white/5 rounded-full"></div>
          <div className="w-12 h-8 bg-white/10 rounded-xl"></div>
        </div>
      </div>

      {/* 3. Main Content Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Activity Skeleton (সরাসরি ৩টি রো) */}
        <div className="lg:col-span-2 bg-[#0f111a] border border-white/5 rounded-[2.5rem] p-8 space-y-6">
          <div className="flex justify-between items-center mb-4">
            <div className="w-24 h-2 bg-white/5 rounded-full"></div>
            <div className="w-16 h-2 bg-cyan-500/10 rounded-full"></div>
          </div>
          
          <div className="flex items-center justify-between p-5 border border-white/5 rounded-[2rem] bg-white/[0.01]">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 bg-white/5 rounded-2xl"></div>
              <div className="space-y-2">
                <div className="w-32 h-3 bg-white/10 rounded-full"></div>
                <div className="w-20 h-2 bg-white/5 rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between p-5 border border-white/5 rounded-[2rem] bg-white/[0.01]">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 bg-white/5 rounded-2xl"></div>
              <div className="space-y-2">
                <div className="w-32 h-3 bg-white/10 rounded-full"></div>
                <div className="w-20 h-2 bg-white/5 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Skeleton */}
        <div className="bg-[#0f111a] border border-white/5 rounded-[2.5rem] p-8 space-y-8">
           <div className="space-y-6">
              <div className="w-24 h-2 bg-white/5 rounded-full"></div>
              <div className="space-y-3">
                <div className="w-full h-12 bg-white/5 rounded-2xl"></div>
                <div className="w-full h-12 bg-white/5 rounded-2xl"></div>
                <div className="w-full h-12 bg-white/5 rounded-2xl"></div>
              </div>
           </div>
        </div>
      </div>

      {/* Syncing Info */}
      <div className="flex justify-center items-center gap-3">
        <Activity className="text-cyan-500/30 animate-spin" size={16} />
        <p className="text-[9px] font-black text-cyan-500/30 uppercase tracking-[0.4em]">Syncing Terminal...</p>
      </div>
    </div>
  );
}