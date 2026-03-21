// "use client";
// import React from "react";
// import { useProfileQuery } from "@/customHooks/query/profile.query.hooks";
// import { useUserHistory } from "@/customHooks/query/userDetails.query.hooks";
// import { 
//   CalendarCheck, 
//   Clock, 
//   ArrowUpRight, 
//   Activity, 
//   UserCircle2,
//   Stethoscope,
//   ShieldCheck
// } from "lucide-react";
// import Link from "next/link";
// import DashboardSkeleton from "@/components/skeleton/dashboardSkeleton";


// export default function DashboardPage() {
//   const { data: profile ,isLoading: isProfileLoading} = useProfileQuery();
//   const user = (profile as any)?.data;
//   const { data: history, isLoading } = useUserHistory(user?._id as string);
  
//   // ডাটা সেফটি চেক (যাতে ডাটা না থাকলেও এরর না দেয়)
//   const historyList = (history?.data as any[]) || [];
//   const totalAppointments = history?.totalAppointments || 0;
//   const pendingCount = historyList.filter(item => item?.status?.toLowerCase() === 'pending').length;
  
  
//   // লেটেস্ট ৩টি অ্যাক্টিভিটি
//   const recentActivities = historyList.slice(0, 3);

//   // ১. স্পিনার সরিয়ে স্কেলিটন ব্যবহার করা হলো
//   if (isLoading) return <DashboardSkeleton />;

//   return (
//     <div className="max-w-6xl mx-auto space-y-8 pb-10 p-4 animate-in fade-in duration-700">
      
//       {/* 1. Hero Section - Compact & Elegant */}
//       <div className="relative overflow-hidden bg-[#0f111a] border border-white/5 rounded-[2.5rem] p-8 md:p-10 shadow-2xl">
//         <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/5 blur-[80px] rounded-full"></div>
        
//         <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
//           <div>
//             <p className="text-cyan-500 font-black text-[9px] uppercase tracking-[0.4em] mb-2 opacity-70">User Session Active</p>
//             <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter italic leading-none">
//               Hi, <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">{user?.first_name || "Guest"}</span>
//             </h1>
//             <p className="text-white/30 mt-3 font-medium text-[11px] uppercase tracking-widest">
//               System diagnostics: <span className="text-white/60 font-bold">All vitals optimal</span>
//             </p>
//           </div>
          
//           <div className="px-5 py-3 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md flex items-center gap-3">
//              <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
//                 <ShieldCheck size={16} className="text-emerald-500" />
//              </div>
//              <div>
//                 <p className="text-[8px] font-black text-white/30 uppercase tracking-widest mb-0.5">Account Status</p>
//                 <span className="text-[10px] font-black text-white uppercase">Verified User</span>
//              </div>
//           </div>
//         </div>
//       </div>

//       {/* 2. Stats Grid - Refined Spacing */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
//         <StatCard label="Appointments" value={totalAppointments} icon={<CalendarCheck size={18}/>} color="cyan" />
//         <StatCard label="Pending" value={pendingCount} icon={<Clock size={18}/>} color="amber" />
//         <StatCard label="Health Index" value="98%" icon={<Activity size={18}/>} color="emerald" />
//       </div>

//       {/* 3. Main Dashboard Content */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
//         {/* Recent Activity Mini List */}
//         <div className="lg:col-span-2 bg-[#0f111a] border border-white/5 rounded-[2.5rem] p-8 shadow-xl">
//           <div className="flex items-center justify-between mb-8 px-2">
//             <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Recent Logs</h3>
//             <Link href="/userDetails" className="group flex items-center gap-2 text-[9px] font-black text-cyan-500 uppercase tracking-widest hover:opacity-80 transition-all">
//               Full History <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
//             </Link>
//           </div>

//           <div className="space-y-4">
//             {recentActivities.length > 0 ? (
//               recentActivities.map((item, index) => (
//                 <div key={index} className="flex items-center justify-between p-5 bg-white/[0.015] border border-white/5 rounded-[2rem] hover:bg-white/[0.04] transition-all group">
//                   <div className="flex items-center gap-5">
//                     <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-all">
//                       <Stethoscope size={20} />
//                     </div>
//                     <div>
//                       <p className="text-sm font-black text-white uppercase tracking-tight">
//                         DR. {item.doctorId?.name || "Specialist"}
//                       </p>
//                       <p className="text-[9px] text-white/30 font-bold uppercase mt-1">
//                         {new Date(item.date).toLocaleDateString('en-GB')} • {item.time || "N/A"}
//                       </p>
//                     </div>
//                   </div>
//                   <div className={`text-[8px] font-black px-4 py-2 rounded-full uppercase tracking-widest border transition-all ${
//                     item.status?.toLowerCase() === 'accepted' 
//                     ? "border-cyan-500/40 text-cyan-400 bg-cyan-500/5 shadow-[0_0_15px_rgba(6,182,212,0.1)]" 
//                     : "border-white/10 text-white/30"
//                   }`}>
//                     {item.status}
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="py-12 text-center border-2 border-dashed border-white/5 rounded-[2rem]">
//                  <p className="text-white/20 text-[9px] font-black uppercase tracking-widest">Database Empty</p>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Quick Actions Panel */}
//         <div className="bg-[#0f111a] border border-white/5 rounded-[2.5rem] p-8 flex flex-col justify-between shadow-xl">
//            <div>
//               <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] mb-8">Quick Actions</h3>
//               <div className="space-y-3">
//                 <QuickLink label="Find Doctors" href="/doctors" primary />
//                 <QuickLink label="Manage Profile" href="/dashboard/profile" />
//                 <QuickLink label="Medical Logs" href="/dashboard/user-history" />
//               </div>
//            </div>
           
//            <div className="mt-10 p-5 bg-cyan-500/[0.02] border border-cyan-500/10 rounded-3xl relative overflow-hidden group hover:border-cyan-500/30 transition-all">
//               <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:scale-110 transition-transform">
//                 <Activity size={40} className="text-cyan-500" />
//               </div>
//               <p className="text-[9px] font-black text-cyan-500 uppercase tracking-widest mb-1.5 flex items-center gap-2">
//                 <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-ping"></span>
//                 Health Intelligence
//               </p>
//               <p className="text-[10px] text-white/40 leading-relaxed font-bold italic">
//                 "Stay hydrated and monitor your sleep cycles for better cognitive recovery."
//               </p>
//            </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// // --- Minimal Helper Components ---

// function StatCard({ label, value, icon, color }: { label: string, value: string | number, icon: any, color: string }) {
//   const colors: any = {
//     cyan: "text-cyan-400 bg-cyan-400/5 border-cyan-400/20 shadow-cyan-500/5",
//     amber: "text-amber-400 bg-amber-400/5 border-amber-400/20 shadow-amber-500/5",
//     emerald: "text-emerald-400 bg-emerald-400/5 border-emerald-400/20 shadow-emerald-500/5"
//   };
  
//   return (
//     <div className={`bg-[#0f111a] border border-white/5 p-7 rounded-[2.5rem] hover:border-white/20 transition-all shadow-2xl`}>
//       <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-5 border ${colors[color]}`}>
//         {icon}
//       </div>
//       <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] mb-1">{label}</p>
//       <p className="text-3xl font-black text-white tracking-tighter">{value}</p>
//     </div>
//   );
// }

// function QuickLink({ label, href, primary = false }: { label: string, href: string, primary?: boolean }) {
//   return (
//     <Link href={href} className={`block w-full py-4 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] text-center transition-all ${
//       primary 
//       ? "bg-cyan-500 text-black shadow-[0_15px_35px_rgba(6,182,212,0.25)] hover:-translate-y-1 active:scale-95" 
//       : "bg-white/[0.03] text-white/60 border border-white/5 hover:bg-white/[0.08] hover:text-white"
//     }`}>
//       {label}
//     </Link>
//   );
// }


"use client";
import React from "react";
import { useProfileQuery } from "@/customHooks/query/profile.query.hooks";
import { useUserHistory } from "@/customHooks/query/userDetails.query.hooks";
import { 
  CalendarCheck, 
  Clock, 
  ArrowUpRight, 
  Activity, 
  UserCircle2,
  Stethoscope,
  ShieldCheck}
  from "lucide-react";
import Link from "next/link";
import DashboardSkeleton from "@/components/skeleton/dashboardSkeleton";

import { useSession } from "next-auth/react";

export default function DashboardPage() {
  const { data: profile, isLoading: isProfileLoading } = useProfileQuery();
  const { data: session } = useSession(); // সেশন ডাটা নেওয়া হলো
  
  const apiUser = (profile as any)?.data;
  // এপিআই ডাটা না থাকলে গুগল সেশন ডাটা ব্যবহার হবে
  const user = apiUser || session?.user;
  
  const { data: history, isLoading: isHistoryLoading } = useUserHistory(apiUser?._id as string);
  
  // ডাটা সেফটি চেক
  const historyList = (history?.data as any[]) || [];
  const totalAppointments = history?.totalAppointments || 0;
  const pendingCount = historyList.filter(item => item?.status?.toLowerCase() === 'pending').length;
  
  // লেটেস্ট ৩টি অ্যাক্টিভিটি
  const recentActivities = historyList.slice(0, 3);

  // লোডিং স্টেট চেক
  if (isProfileLoading || isHistoryLoading) return <DashboardSkeleton />;

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10 p-4 animate-in fade-in duration-700">
      
      {/* 1. Hero Section - Compact & Elegant */}
      <div className="relative overflow-hidden bg-[#0f111a] border border-white/5 rounded-[2.5rem] p-8 md:p-10 shadow-2xl">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/5 blur-[80px] rounded-full"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-cyan-500 font-black text-[9px] uppercase tracking-[0.4em] mb-2 opacity-70">User Session Active</p>
            <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter italic leading-none">
              Hi, <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                {/* এপিআই এর নাম না থাকলে সেশনের নাম দেখাবে */}
                {apiUser?.first_name || session?.user?.name || "Guest"}
              </span>
            </h1>
            <p className="text-white/30 mt-3 font-medium text-[11px] uppercase tracking-widest">
              System diagnostics: <span className="text-white/60 font-bold">All vitals optimal</span>
            </p>
          </div>
          
          <div className="px-5 py-3 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <ShieldCheck size={16} className="text-emerald-500" />
             </div>
             <div>
                <p className="text-[8px] font-black text-white/30 uppercase tracking-widest mb-0.5">Account Status</p>
                <span className="text-[10px] font-black text-white uppercase">Verified User</span>
             </div>
          </div>
        </div>
      </div>

      {/* 2. Stats Grid - Refined Spacing */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <StatCard label="Appointments" value={totalAppointments} icon={<CalendarCheck size={18}/>} color="cyan" />
        <StatCard label="Pending" value={pendingCount} icon={<Clock size={18}/>} color="amber" />
        <StatCard label="Health Index" value="98%" icon={<Activity size={18}/>} color="emerald" />
      </div>

      {/* 3. Main Dashboard Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Activity Mini List */}
        <div className="lg:col-span-2 bg-[#0f111a] border border-white/5 rounded-[2.5rem] p-8 shadow-xl">
          <div className="flex items-center justify-between mb-8 px-2">
            <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Recent Logs</h3>
            <Link href="/userDetails" className="group flex items-center gap-2 text-[9px] font-black text-cyan-500 uppercase tracking-widest hover:opacity-80 transition-all">
              Full History <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          <div className="space-y-4">
            {recentActivities.length > 0 ? (
              recentActivities.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-5 bg-white/[0.015] border border-white/5 rounded-[2rem] hover:bg-white/[0.04] transition-all group">
                  <div className="flex items-center gap-5">
                    <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-all">
                      <Stethoscope size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-black text-white uppercase tracking-tight">
                        DR. {item.doctorId?.name || "Specialist"}
                      </p>
                      <p className="text-[9px] text-white/30 font-bold uppercase mt-1">
                        {new Date(item.date).toLocaleDateString('en-GB')} • {item.time || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className={`text-[8px] font-black px-4 py-2 rounded-full uppercase tracking-widest border transition-all ${
                    item.status?.toLowerCase() === 'accepted' 
                    ? "border-cyan-500/40 text-cyan-400 bg-cyan-500/5 shadow-[0_0_15px_rgba(6,182,212,0.1)]" 
                    : "border-white/10 text-white/30"
                  }`}>
                    {item.status}
                  </div>
                </div>
              ))
            ) : (
              <div className="py-12 text-center border-2 border-dashed border-white/5 rounded-[2rem]">
                 <p className="text-white/20 text-[9px] font-black uppercase tracking-widest">
                   {apiUser ? "Database Empty" : "Login with Email to see history"}
                 </p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="bg-[#0f111a] border border-white/5 rounded-[2.5rem] p-8 flex flex-col justify-between shadow-xl">
           <div>
              <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] mb-8">Quick Actions</h3>
              <div className="space-y-3">
                <QuickLink label="Find Doctors" href="/doctors" primary />
                <QuickLink label="Manage Profile" href="/dashboard/profile" />
                <QuickLink label="Medical Logs" href="/dashboard/user-history" />
              </div>
           </div>
           
           <div className="mt-10 p-5 bg-cyan-500/[0.02] border border-cyan-500/10 rounded-3xl relative overflow-hidden group hover:border-cyan-500/30 transition-all">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:scale-110 transition-transform">
                <Activity size={40} className="text-cyan-500" />
              </div>
              <p className="text-[9px] font-black text-cyan-500 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-ping"></span>
                Health Intelligence
              </p>
              <p className="text-[10px] text-white/40 leading-relaxed font-bold italic">
                "Stay hydrated and monitor your sleep cycles for better cognitive recovery."
              </p>
           </div>
        </div>

      </div>
    </div>
  );
}

// --- Minimal Helper Components ---

function StatCard({ label, value, icon, color }: { label: string, value: string | number, icon: any, color: string }) {
  const colors: any = {
    cyan: "text-cyan-400 bg-cyan-400/5 border-cyan-400/20 shadow-cyan-500/5",
    amber: "text-amber-400 bg-amber-400/5 border-amber-400/20 shadow-amber-500/5",
    emerald: "text-emerald-400 bg-emerald-400/5 border-emerald-400/20 shadow-emerald-500/5"
  };
  
  return (
    <div className={`bg-[#0f111a] border border-white/5 p-7 rounded-[2.5rem] hover:border-white/20 transition-all shadow-2xl`}>
      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-5 border ${colors[color]}`}>
        {icon}
      </div>
      <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] mb-1">{label}</p>
      <p className="text-3xl font-black text-white tracking-tighter">{value}</p>
    </div>
  );
}

function QuickLink({ label, href, primary = false }: { label: string, href: string, primary?: boolean }) {
  return (
    <Link href={href} className={`block w-full py-4 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] text-center transition-all ${
      primary 
      ? "bg-cyan-500 text-black shadow-[0_15px_35px_rgba(6,182,212,0.25)] hover:-translate-y-1 active:scale-95" 
      : "bg-white/[0.03] text-white/60 border border-white/5 hover:bg-white/[0.08] hover:text-white"
    }`}>
      {label}
    </Link>
  );
}