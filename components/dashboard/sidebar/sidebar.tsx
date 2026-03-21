"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, Calendar, Settings, Activity, ChevronRight,MapPin } from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "History", icon: Calendar, path: "/userDetails" },
  { name: "Doctors", icon: Activity, path: "/doctors" },
  { name: "Nearby Centers", icon: MapPin, path: "/map" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-[#1a1c23] border-r border-white/5 flex flex-col h-screen sticky top-0">
      <div className="p-8">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          MediCare
        </h2>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.name}
              href={item.path}
              className={`flex items-center justify-between px-4 py-3.5 rounded-xl transition-all ${
                isActive 
                ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" 
                : "text-white/50 hover:bg-white/5 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} />
                <span className="text-sm font-medium">{item.name}</span>
              </div>
              {isActive && <ChevronRight size={14} />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-3 text-white/50 hover:text-white transition-colors">
          <Settings size={20} />
          <span className="text-sm">Settings</span>
        </Link>
      </div>
    </aside>
  );
}