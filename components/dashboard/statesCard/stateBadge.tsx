// components/dashboard/StatusBadge.tsx
export const StatusBadge = ({ status }: { status: string }) => {
  const config = {
    Pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    Confirmed: "bg-green-500/10 text-green-500 border-green-500/20",
    Rejected: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  const currentStyle = config[status as keyof typeof config] || config.Pending;

  return (
    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${currentStyle}`}>
      {status}
    </span>
  );
};