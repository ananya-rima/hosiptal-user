// // /components/Footer.tsx
// "use client";
// import Link from "next/link";
// import { Stethoscope, MapPin, Phone, Mail } from "lucide-react";

// export default function Footer() {
//   return (
//     <footer className="relative z-10 pt-24 pb-12 border-t border-white/10 bg-black/60 backdrop-blur-xl">
//       <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-14">
//         {/* Logo */}
//         <div>
//           <div className="flex items-center gap-3 mb-6">
//             <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
//               <Stethoscope className="text-white w-5 h-5" />
//             </div>
//             <span className="text-2xl font-black tracking-tighter uppercase">
//               MED<span className="text-cyan-400">PRO</span>
//             </span>
//           </div>
//           <p className="text-white/40 text-sm leading-relaxed max-w-xs">
//             Providing high-quality medical services with modern technology and patient-first care. Secure, fast & reliable healthcare solutions.
//           </p>
//         </div>

//         {/* Quick Links */}
//         <div>
//           <h4 className="font-black uppercase tracking-widest text-xs mb-6 text-white">Quick Links</h4>
//           <div className="flex flex-col gap-4 text-white/50 text-sm font-semibold">
//             <Link href="#" className="hover:text-cyan-400 transition">About Us</Link>
//             <Link href="#" className="hover:text-cyan-400 transition">Services</Link>
//             <Link href="#" className="hover:text-cyan-400 transition">Doctors</Link>
//             <Link href="#" className="hover:text-cyan-400 transition">Contact</Link>
//           </div>
//         </div>

//         {/* Popular Services */}
//         <div>
//           <h4 className="font-black uppercase tracking-widest text-xs mb-6 text-white">Popular Services</h4>
//           <div className="flex flex-col gap-4 text-white/50 text-sm font-semibold">
//             <Link href="#" className="hover:text-cyan-400 transition">Cardiology</Link>
//             <Link href="#" className="hover:text-cyan-400 transition">Neurology</Link>
//             <Link href="#" className="hover:text-cyan-400 transition">Pediatrics</Link>
//             <Link href="#" className="hover:text-cyan-400 transition">Emergency Care</Link>
//           </div>
//         </div>

//         {/* Contact */}
//         <div>
//           <h4 className="font-black uppercase tracking-widest text-xs mb-6 text-white">Contact Us</h4>
//           <div className="flex flex-col gap-4 text-white/50 text-sm font-semibold">
//             <p className="flex items-center gap-3 hover:text-cyan-400 transition"><MapPin size={14} /> New York, USA</p>
//             <p className="flex items-center gap-3 hover:text-cyan-400 transition"><Phone size={14} /> +012 345 6789</p>
//             <p className="flex items-center gap-3 hover:text-cyan-400 transition"><Mail size={14} /> info@medpro.com</p>
//           </div>
//         </div>
//       </div>

//       {/* Copyright */}
//       <div className="text-center mt-20 pt-8 border-t border-white/5">
//         <p className="text-white/30 text-xs font-bold uppercase tracking-[0.4em]">
//           © 2026 MedPro Healthcare. All Rights Reserved.
//         </p>
//       </div>
//     </footer>
//   );
// }

// /components/Footer.tsx
"use client";
import Link from "next/link";
import { Stethoscope, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 pt-24 pb-12 border-t border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-14">
        {/* Logo */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
              <Stethoscope className="text-white w-5 h-5" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase">
              MED<span className="text-cyan-400">PRO</span>
            </span>
          </div>
          <p className="text-white/40 text-sm leading-relaxed max-w-xs">
            Providing high-quality medical services with modern technology and patient-first care. Secure, fast & reliable healthcare solutions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-black uppercase tracking-widest text-xs mb-6 text-white">Quick Links</h4>
          <div className="flex flex-col gap-4 text-white/50 text-sm font-semibold">
            <Link href="#" className="hover:text-cyan-400 transition">About Us</Link>
            <Link href="#" className="hover:text-cyan-400 transition">Services</Link>
            <Link href="#" className="hover:text-cyan-400 transition">Doctors</Link>
            <Link href="#" className="hover:text-cyan-400 transition">Contact</Link>
          </div>
        </div>

        {/* Popular Services */}
        <div>
          <h4 className="font-black uppercase tracking-widest text-xs mb-6 text-white">Popular Services</h4>
          <div className="flex flex-col gap-4 text-white/50 text-sm font-semibold">
            <Link href="#" className="hover:text-cyan-400 transition">Cardiology</Link>
            <Link href="#" className="hover:text-cyan-400 transition">Neurology</Link>
            <Link href="#" className="hover:text-cyan-400 transition">Pediatrics</Link>
            <Link href="#" className="hover:text-cyan-400 transition">Emergency Care</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-black uppercase tracking-widest text-xs mb-6 text-white">Contact Us</h4>
          <div className="flex flex-col gap-4 text-white/50 text-sm font-semibold">
            <p className="flex items-center gap-3 hover:text-cyan-400 transition"><MapPin size={14} /> New York, USA</p>
            <p className="flex items-center gap-3 hover:text-cyan-400 transition"><Phone size={14} /> +012 345 6789</p>
            <p className="flex items-center gap-3 hover:text-cyan-400 transition"><Mail size={14} /> info@medpro.com</p>
          </div>
        </div>
      </div>

      <div className="text-center mt-20 pt-8 border-t border-white/5">
        <p className="text-white/30 text-xs font-bold uppercase tracking-[0.4em]">
          © 2026 MedPro Healthcare. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}