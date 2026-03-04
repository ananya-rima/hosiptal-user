// // /components/Navbar.tsx
// "use client";
// import Link from "next/link";
// import { Stethoscope } from "lucide-react";
// import { useState, useEffect } from "react";
// import GlowButton from "./glowbutton";

// export default function Navbar() {
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setIsScrolled(window.scrollY > 40);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <nav
//       className={`fixed w-full z-50 transition-all duration-500 ${
//         isScrolled
//           ? "py-4 bg-black/40 backdrop-blur-xl border-b border-white/10"
//           : "py-6 bg-transparent"
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
//         <div className="flex items-center gap-3">
//           <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
//             <Stethoscope className="text-white w-6 h-6" />
//           </div>
//           <span className="text-2xl font-black tracking-tighter">
//             MED<span className="text-cyan-400">PRO</span>
//           </span>
//         </div>

//         <div className="hidden lg:flex gap-10 text-xs uppercase tracking-widest text-white/60 font-bold">
//           <Link href="#services" className="hover:text-cyan-400 transition">
//             Services
//           </Link>
//           <Link href="#specialists" className="hover:text-cyan-400 transition">
//             Doctors
//           </Link>
//           <Link href="#about" className="hover:text-cyan-400 transition">
//             About
//           </Link>
//         </div>

//         <div className="flex items-center gap-6">
//           <Link href="/auth/signin" className="font-bold text-white/70 hover:text-white">
//             Login
//           </Link>
//           <Link href="/auth/signup">
//             <GlowButton>Register</GlowButton>
//           </Link>
//         </div>
//       </div>
//     </nav>
//   );
// }

// /components/Navbar.tsx
"use client";
import Link from "next/link";
import { Stethoscope, Clock } from "lucide-react"; // Clock icon for time
import { useState, useEffect } from "react";
import GlowButton from "./glowbutton";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "py-4 bg-black/40 backdrop-blur-xl border-b border-white/10"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Left: Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
            <Stethoscope className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter">
            MED<span className="text-cyan-400">PRO</span>
          </span>
        </div>

        {/* Center: Links */}
        <div className="hidden lg:flex gap-10 text-xs uppercase tracking-widest text-white/60 font-bold">
          <Link href="#services" className="hover:text-cyan-400 transition">
            Services
          </Link>
          <Link href="#specialists" className="hover:text-cyan-400 transition">
            Doctors
          </Link>
          <Link href="#about" className="hover:text-cyan-400 transition">
            About
          </Link>
        </div>

        {/* Right: Booking Time + Auth */}
        <div className="flex items-center gap-6">
          {/* Booking Time */}
          <div className="hidden md:flex items-center gap-2 text-white/70 text-xs uppercase font-bold px-3 py-1 rounded-full bg-white/5 backdrop-blur-xl border border-white/10">
            <Clock className="w-4 h-4" />
            <span>Mon - Sat: 9am - 6pm</span>
          </div>

          <Link href="/auth/signin" className="font-bold text-white/70 hover:text-white">
            Login
          </Link>
          <Link href="/auth/signup">
            <GlowButton>Register</GlowButton>
          </Link>
        </div>
      </div>
    </nav>
  );
}