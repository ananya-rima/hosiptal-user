// // /components/GlowButton.tsx
// "use client";
// import React from "react";

// interface Props {
//   children: React.ReactNode;
//   variant?: "primary" | "outline";
//   className?: string;
// }

// const GlowButton: React.FC<Props> = ({ children, variant = "primary", className = "" }) => {
//   const base =
//     "px-8 py-3.5 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2 uppercase tracking-widest text-sm";

//   const styles: any = {
//     primary:
//       "bg-gradient-to-r from-cyan-400 to-blue-600 text-white shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-105 active:scale-95",
//     outline:
//       "border border-white/20 bg-white/5 backdrop-blur-xl text-white hover:bg-white/10",
//   };

//   return <button className={`${base} ${styles[variant]} ${className}`}>{children}</button>;
// };

// export default GlowButton;
// /components/GlowButton.tsx
"use client";
import React from "react";

interface GlowButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
}

export default function GlowButton({
  children,
  variant = "primary",
  className = "",
}: GlowButtonProps) {
  const base =
    "px-8 py-3.5 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2 uppercase tracking-widest text-sm";

  const styles: Record<string, string> = {
    primary:
      "bg-gradient-to-r from-cyan-400 to-blue-600 text-white shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-105 active:scale-95",
    outline:
      "border border-white/20 bg-white/5 backdrop-blur-xl text-white hover:bg-white/10",
  };

  return <button className={`${base} ${styles[variant]} ${className}`}>{children}</button>;
}