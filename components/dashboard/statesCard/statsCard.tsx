import { Calendar, CheckCircle, Clock, Activity } from "lucide-react";

export default function StatsCards({
  appointments = [],
}: {
  appointments: any[];
}) {
  const pending = appointments.filter((a) => a.status === "Pending").length;
  const confirmed = appointments.filter((a) => a.status === "Confirmed").length;
  const total = appointments.length;

  const stats = [
    {
      title: "Total Bookings",
      value: total,
      icon: <Calendar className="text-cyan-500" />,
      bg: "bg-cyan-500/10",
    },
    {
      title: "Pending",
      value: pending,
      icon: <Clock className="text-yellow-500" />,
      bg: "bg-yellow-500/10",
    },
    {
      title: "Confirmed",
      value: confirmed,
      icon: <CheckCircle className="text-green-500" />,
      bg: "bg-green-500/10",
    },
    {
      title: "Health Score",
      value: "92%",
      icon: <Activity className="text-purple-500" />,
      bg: "bg-purple-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="bg-[#1a1d26]/50 border border-white/5 p-6 rounded-[2rem] backdrop-blur-xl"
        >
          <div
            className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center mb-4`}
          >
            {stat.icon}
          </div>
          <p className="text-white/40 text-[10px] font-black uppercase tracking-widest">
            {stat.title}
          </p>
          <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
        </div>
      ))}
    </div>
  );
}
