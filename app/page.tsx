// "use client";

// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import {
//   Stethoscope,
//   ArrowRight,
//   ShieldCheck,
//   Activity,
//   Heart,
//   Star,
//   Zap,
//   PlayCircle,
//   MapPin,
//   Phone,
//   Mail,
// } from "lucide-react";

// // --- Glow Button ---
// const GlowButton = ({ children, variant = "primary", className = "" }: any) => {
//   const base =
//     "px-8 py-3.5 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2 uppercase tracking-widest text-sm";

//   const styles: any = {
//     primary:
//       "bg-gradient-to-r from-cyan-400 to-blue-600 text-white shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-105 active:scale-95",
//     outline:
//       "border border-white/20 bg-white/5 backdrop-blur-xl text-white hover:bg-white/10",
//   };

//   return (
//     <button className={`${base} ${styles[variant]} ${className}`}>
//       {children}
//     </button>
//   );
// };

// // --- Doctors Data ---
// const specialists = [
//   {
//     name: "Dr. Arindam Das",
//     role: "Senior Cardiologist",
//     img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400",
//     rating: 4.9,
//   },
//   {
//     name: "Dr. Sarah Williams",
//     role: "Neurology Expert",
//     img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400",
//     rating: 4.8,
//   },
//   {
//     name: "Dr. Pritam Ghosh",
//     role: "Orthopedic Surgeon",
//     img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400",
//     rating: 5.0,
//   },
// ];

// export default function Page() {
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setIsScrolled(window.scrollY > 40);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <div className="relative min-h-screen text-white overflow-x-hidden">
//       {/* --- BACKGROUND IMAGE + BLUR --- */}
//       <div className="fixed inset-0 -z-10">
//         <div
//           className="absolute inset-0 bg-cover bg-center"
//           style={{
//             backgroundImage:
//               "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2670&auto=format&fit=crop')",
//           }}
//         />
//         <div className="absolute inset-0 bg-black/60 backdrop-blur-[6px]" />
//       </div>

//       {/* --- NAVBAR (GLASS) --- */}
//       <nav
//         className={`fixed w-full z-50 transition-all duration-500 ${
//           isScrolled
//             ? "py-4 bg-black/40 backdrop-blur-xl border-b border-white/10"
//             : "py-6 bg-transparent"
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
//               <Stethoscope className="text-white w-6 h-6" />
//             </div>
//             <span className="text-2xl font-black tracking-tighter">
//               MED<span className="text-cyan-400">PRO</span>
//             </span>
//           </div>

//           <div className="hidden lg:flex gap-10 text-xs uppercase tracking-widest text-white/60 font-bold">
//             <Link href="#services" className="hover:text-cyan-400 transition">
//               Services
//             </Link>
//             <Link
//               href="#specialists"
//               className="hover:text-cyan-400 transition"
//             >
//               Doctors
//             </Link>
//             <Link href="#about" className="hover:text-cyan-400 transition">
//               About
//             </Link>
//           </div>

//           <div className="flex items-center gap-6">
//             <Link
//               href="/auth/signin"
//               className="font-bold text-white/70 hover:text-white"
//             >
//               Login
//             </Link>
//             <Link href="/auth/signup">
//               <GlowButton>Register</GlowButton>
//             </Link>
//           </div>
//         </div>
//       </nav>

//       {/* --- HERO --- */}
//       <section className="relative pt-44 pb-32 min-h-screen flex items-center">
//         <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
//           <motion.div
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//           >
//             <h4 className="text-cyan-400 font-bold uppercase tracking-[0.4em] text-xs mb-6">
//               Welcome To MedPro
//             </h4>

//             <h1 className="text-6xl lg:text-7xl font-black leading-tight mb-8 tracking-tighter">
//               Premium Healthcare <br />
//               <span className="text-white/40 italic">
//                 With Modern Precision
//               </span>
//             </h1>

//             <p className="text-white/60 text-lg mb-10 max-w-md">
//               Secure, digital & intelligent hospital management platform. Book
//               appointments, manage records & consult experts seamlessly.
//             </p>

//             <div className="flex gap-5">
//               <GlowButton>
//                 Book Appointment <ArrowRight size={18} />
//               </GlowButton>
//               <GlowButton variant="outline">
//                 <PlayCircle size={18} /> Learn More
//               </GlowButton>
//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//           >
//             <div className="rounded-[3rem] overflow-hidden border border-white/10 backdrop-blur-xl bg-white/5 shadow-2xl">
//               <img
//                 src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
//                 className="w-full h-[550px] object-cover opacity-80"
//                 alt="Hospital"
//               />
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* --- SERVICES (GLASS CARDS) --- */}
//       <section id="services" className="py-24">
//         <div className="max-w-7xl mx-auto px-6 text-center mb-16">
//           <h2 className="text-4xl font-black tracking-tight">
//             Our Premium Services
//           </h2>
//         </div>

//         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
//           {[
//             { icon: <ShieldCheck />, title: "24/7 Support" },
//             { icon: <Activity />, title: "Advanced Diagnostics" },
//             { icon: <Heart />, title: "Patient First Care" },
//           ].map((item, i) => (
//             <div
//               key={i}
//               className="p-10 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-cyan-400 transition-all"
//             >
//               <div className="text-cyan-400 mb-6">{item.icon}</div>
//               <h3 className="text-xl font-bold">{item.title}</h3>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* --- DOCTORS --- */}
//       <section id="specialists" className="py-32">
//         <div className="max-w-7xl mx-auto px-6 text-center mb-20">
//           <h2 className="text-5xl font-black italic">Our Top Specialists</h2>
//         </div>

//         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
//           {specialists.map((doc, i) => (
//             <div
//               key={i}
//               className="group relative h-[450px] rounded-[2.5rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm"
//             >
//               <img
//                 src={doc.img}
//                 alt={doc.name}
//                 className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-700 opacity-60 group-hover:opacity-100"
//               />
//               <div className="absolute bottom-0 p-8 w-full text-center">
//                 <h4 className="text-2xl font-black">{doc.name}</h4>
//                 <p className="text-cyan-400 text-xs uppercase tracking-widest mt-2">
//                   {doc.role}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//       {/* --- STATS SECTION --- */}
//       <section className="py-28 border-y border-white/10 bg-white/5 backdrop-blur-xl">
//         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10 text-center">
//           {[
//             { number: "15K+", label: "Happy Patients" },
//             { number: "120+", label: "Expert Doctors" },
//             { number: "25+", label: "Medical Awards" },
//             { number: "24/7", label: "Emergency Support" },
//           ].map((item, i) => (
//             <div key={i}>
//               <h3 className="text-5xl font-black text-cyan-400 mb-4">
//                 {item.number}
//               </h3>
//               <p className="text-white/50 uppercase tracking-widest text-xs font-bold">
//                 {item.label}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>
//       {/* --- TESTIMONIALS --- */}
//       <section className="py-32">
//         <div className="max-w-7xl mx-auto px-6 text-center mb-20">
//           <h2 className="text-5xl font-black italic">What Our Patients Say</h2>
//         </div>

//         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
//           {[
//             {
//               name: "Emily Johnson",
//               text: "The doctors are extremely professional and the digital system is very smooth.",
//             },
//             {
//               name: "Rahul Sharma",
//               text: "Best hospital experience I've had. Booking was seamless.",
//             },
//             {
//               name: "Sophia Lee",
//               text: "Modern facilities and very caring staff.",
//             },
//           ].map((review, i) => (
//             <div
//               key={i}
//               className="p-10 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10"
//             >
//               <Star className="text-cyan-400 mb-6" />
//               <p className="text-white/60 mb-6">{review.text}</p>
//               <h4 className="font-bold">{review.name}</h4>
//             </div>
//           ))}
//         </div>
//       </section>
//       {/* --- EMERGENCY CTA --- */}
//       <section className="py-24 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border-y border-white/10 backdrop-blur-xl">
//         <div className="max-w-7xl mx-auto px-6 text-center">
//           <h2 className="text-4xl font-black mb-6">
//             Need Immediate Medical Help?
//           </h2>
//           <p className="text-white/60 mb-10">
//             Our emergency support team is available 24/7 for urgent care.
//           </p>
//           <GlowButton>
//             Call Emergency <Phone size={18} />
//           </GlowButton>
//         </div>
//       </section>

//       {/* --- FOOTER --- */}
//       <footer className="relative z-10 pt-24 pb-12 border-t border-white/10 bg-black/60 backdrop-blur-xl">
//         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-14">
//           {/* Logo Section */}
//           <div>
//             <div className="flex items-center gap-3 mb-6">
//               <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
//                 <Stethoscope className="text-white w-5 h-5" />
//               </div>
//               <span className="text-2xl font-black tracking-tighter uppercase">
//                 MED<span className="text-cyan-400">PRO</span>
//               </span>
//             </div>

//             <p className="text-white/40 text-sm leading-relaxed max-w-xs">
//               Providing high-quality medical services with modern technology and
//               patient-first care. Secure, fast & reliable healthcare solutions.
//             </p>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h4 className="font-black uppercase tracking-widest text-xs mb-6 text-white">
//               Quick Links
//             </h4>
//             <div className="flex flex-col gap-4 text-white/50 text-sm font-semibold">
//               <Link href="#" className="hover:text-cyan-400 transition">
//                 About Us
//               </Link>
//               <Link href="#" className="hover:text-cyan-400 transition">
//                 Services
//               </Link>
//               <Link href="#" className="hover:text-cyan-400 transition">
//                 Doctors
//               </Link>
//               <Link href="#" className="hover:text-cyan-400 transition">
//                 Contact
//               </Link>
//             </div>
//           </div>

//           {/* Popular Services */}
//           <div>
//             <h4 className="font-black uppercase tracking-widest text-xs mb-6 text-white">
//               Popular Services
//             </h4>
//             <div className="flex flex-col gap-4 text-white/50 text-sm font-semibold">
//               <Link href="#" className="hover:text-cyan-400 transition">
//                 Cardiology
//               </Link>
//               <Link href="#" className="hover:text-cyan-400 transition">
//                 Neurology
//               </Link>
//               <Link href="#" className="hover:text-cyan-400 transition">
//                 Pediatrics
//               </Link>
//               <Link href="#" className="hover:text-cyan-400 transition">
//                 Emergency Care
//               </Link>
//             </div>
//           </div>

//           {/* Contact */}
//           <div>
//             <h4 className="font-black uppercase tracking-widest text-xs mb-6 text-white">
//               Contact Us
//             </h4>
//             <div className="flex flex-col gap-4 text-white/50 text-sm font-semibold">
//               <p className="flex items-center gap-3 hover:text-cyan-400 transition">
//                 <MapPin size={14} /> New York, USA
//               </p>
//               <p className="flex items-center gap-3 hover:text-cyan-400 transition">
//                 <Phone size={14} /> +012 345 6789
//               </p>
//               <p className="flex items-center gap-3 hover:text-cyan-400 transition">
//                 <Mail size={14} /> info@medpro.com
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Copyright */}
//         <div className="text-center mt-20 pt-8 border-t border-white/5">
//           <p className="text-white/30 text-xs font-bold uppercase tracking-[0.4em]">
//             © 2026 MedPro Healthcare. All Rights Reserved.
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// }
// /app/page.tsx
import HomePage from "@/components/pages/homepage";

export default function Page() {
  return <HomePage />;
}