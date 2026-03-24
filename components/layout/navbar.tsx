
// "use client";
// import Link from "next/link";
// import { Stethoscope, Clock } from "lucide-react";
// import { useState, useEffect } from "react";
// import GlowButton from "./glowbutton";
// import { useAuthStore } from "@/store/authStore";
// import { useProfileQuery } from "@/customHooks/query/profile.query.hooks";
// import { useLogoutMutation } from "@/customHooks/mutation/auth.mutation.hooks";
// import { toast } from "react-toastify";
// export default function Navbar() {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [openLogoutModal, setOpenLogoutModal] = useState(false);

//   // Zustand
//   const { user, setUser, logout } = useAuthStore();

//   // TanStack
//   const { data: profileData } = useProfileQuery();
//   const { mutate: logoutMutation } = useLogoutMutation();
//   const handleLogout = () => {
//   logout();           // Zustand UI clear
//   logoutMutation(); // backend logout + cookies delete + redirect
//   toast.success("Logged out successfully");
// };


//   // Sync TanStack → Zustand
//   useEffect(() => {
//     if (profileData) {
//       setUser(profileData.data);
//     }
//   }, [profileData, setUser]);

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
//         {/* Left: Logo */}
//         <div className="flex items-center gap-3">
//           <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
//             <Stethoscope className="text-white w-6 h-6" />
//           </div>
//           <span className="text-2xl font-black tracking-tighter">
//             MED<span className="text-cyan-400">PRO</span>
//           </span>
//         </div>

//         {/* Center */}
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

//         {/* Right */}
//         <div className="flex items-center gap-6">
//           {/* Booking Time */}
//           <div className="hidden md:flex items-center gap-2 text-white/70 text-xs uppercase font-bold px-3 py-1 rounded-full bg-white/5 backdrop-blur-xl border border-white/10">
//             <Clock className="w-4 h-4" />
//             <span>Mon - Sat: 9am - 9pm</span>
//           </div>

//           {/* Auth Toggle */}
//           {user ? (
//             <>
//             <Link href="/dashboard">
//               <span className="text-cyan-400 text-base font-bold">
//                 {user?.first_name}
//               </span>
//               </Link>

//               <button
//                 onClick={handleLogout}
//                 className="font-bold text-red-400 hover:text-red-300 text-base"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link
//                 href="/auth/signin"
//                 className="font-bold text-white/70 hover:text-white"
//               >
//                 Login
//               </Link>

//               <Link href="/auth/signup">
//                 <GlowButton>Register</GlowButton>
//               </Link>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }


"use client";
import Link from "next/link";
import { Stethoscope, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import GlowButton from "./glowbutton";
import { useAuthStore } from "@/store/authStore";
import { useProfileQuery } from "@/customHooks/query/profile.query.hooks";
import { useLogoutMutation } from "@/customHooks/mutation/auth.mutation.hooks";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openLogoutModal, setOpenLogoutModal] = useState(false);

  // Zustand
  const { user, setUser, logout } = useAuthStore();

  // TanStack
  const { data: profileData } = useProfileQuery();
  const { mutate: logoutMutation } = useLogoutMutation();

  // Sync TanStack → Zustand
  useEffect(() => {
    if (profileData) {
      setUser(profileData.data);
    }
  }, [profileData, setUser]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Confirm logout handler
  const handleConfirmLogout = () => {
    logout();           
    logoutMutation();   
    setOpenLogoutModal(false);
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "py-4 bg-black/40 backdrop-blur-xl border-b border-white/10"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Left */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
            <Stethoscope className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter">
            MED<span className="text-cyan-400">PRO</span>
          </span>
        </div>

        {/* Center */}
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

        {/* Right */}
        <div className="flex items-center gap-6">
          
          <div className="hidden md:flex items-center gap-2 text-white/70 text-xs uppercase font-bold px-3 py-1 rounded-full bg-white/5 backdrop-blur-xl border border-white/10">
            <Clock className="w-4 h-4" />
            <span>Mon - Sat: 9am - 9pm</span>
          </div>

          {/* Auth Toggle */}
          {user ? (
            <>
              <Link href="/dashboard">
                <span className="text-cyan-400 text-base font-bold">
                  {user?.first_name}
                </span>
              </Link>

              <button
                onClick={() => setOpenLogoutModal(true)}
                className="font-bold text-red-400 hover:text-red-300 text-base"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/auth/signin"
                className="font-bold text-white/70 hover:text-white"
              >
                Login
              </Link>

              <Link href="/auth/signup">
                <GlowButton>Register</GlowButton>
              </Link>
            </>
          )}
        </div>
      </div>

      {/* ✅ Logout Modal */}
      {openLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-xl shadow-lg w-[320px] text-center">
            
            <h2 className="text-lg font-bold mb-4 text-black">
              Are you sure you want to logout?
            </h2>

            <div className="flex justify-center gap-4">
              
              <button
                onClick={() => setOpenLogoutModal(false)}
                className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>

              <button
                onClick={handleConfirmLogout}
                className="px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600"
              >
                Logout
              </button>

            </div>
          </div>
        </div>
      )}
    </nav>
  );
}