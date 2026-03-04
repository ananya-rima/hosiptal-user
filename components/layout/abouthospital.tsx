// "use client";

// import React from "react";

// const AboutHospital = () => {
//   return (
//     <section className="py-32 bg-gradient-to-r from-blue-900/10 to-cyan-900/10 backdrop-blur-xl">
//       <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
//         <div>
//           <h2 className="text-5xl font-black mb-6 text-white">
//             About Our Hospital
//           </h2>
//           <p className="text-white/70 mb-4">
//             MedPro has been serving the community for over 25 years with top-class healthcare services, advanced diagnostics, and compassionate care. Our mission is to provide modern precision healthcare with a patient-first approach.
//           </p>
//           <p className="text-white/60">
//             With state-of-the-art facilities and expert doctors, we ensure every patient receives the best possible care, from consultation to recovery.
//           </p>
//         </div>
//         <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
//           <img
//             src="https://images.unsplash.com/photo-1588776814546-876f121d30d1?q=80&w=2070&auto=format&fit=crop"
//             alt="Hospital Interior"
//             className="w-full h-full object-cover"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };


//  export default AboutSection;

// "use client";

// import React from "react";
// import { Stethoscope } from "lucide-react";

// const AboutSection = () => {
//   return (
//     <section
//       id="about"
//       className="relative py-32 bg-white/5 backdrop-blur-xl"
//     >
//       {/* Background image */}
//       <div className="absolute inset-0 -z-10">
//         <img
//           src="https://images.unsplash.com/photo-1628372095387-017d1099fc19?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//           alt="Hospital"
//           className="w-full h-full object-cover opacity-30"
//         />
//         <div className="absolute inset-0 bg-black/50" />
//       </div>

//       <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
//         <div>
//           <h2 className="text-5xl font-black mb-6">
//             About Our Hospital
//           </h2>
//           <p className="text-white/60 mb-6">
//             MedPro Hospital combines modern medical technology with patient-first care.
//             Our highly trained specialists and state-of-the-art facilities ensure 
//             every patient receives the best care possible.
//           </p>
//           <p className="text-white/60">
//             We offer comprehensive healthcare services, from diagnostics and surgeries
//             to preventive care and wellness programs. Our mission is to make healthcare
//             accessible, reliable, and innovative.
//           </p>
//         </div>

//         <div className="rounded-3xl overflow-hidden border border-white/10 backdrop-blur-xl bg-white/5 shadow-2xl">
//           <img
//             src="https://images.unsplash.com/photo-1600345981293-0047e71e7f7b?auto=format&fit=crop&w=800&q=80"
//             alt="Hospital Interior"
//             className="w-full h-[400px] object-cover"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

//  export default AboutSection;

// import Image from "next/image";

// export default function AboutSection() {
//   return (
//     <section id="about" className="py-24">
//       <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
//         {/* Text Content */}
//         <div>
//           <h2 className="text-5xl font-black mb-6">About Our Hospital</h2>
//           <p className="text-white/60 mb-6">
//             MedPro provides high-quality medical care with modern technology 
//             and patient-first approach. Our facilities are designed for comfort 
//             and efficiency.
//           </p>
//           <ul className="text-white/50 list-disc pl-5 space-y-2">
//             <li>Advanced Diagnostics</li>
//             <li>Experienced Specialists</li>
//             <li>24/7 Emergency Support</li>
//           </ul>
//         </div>

//         {/* Image */}
//         <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10">
//           <Image
//             src="https://images.unsplash.com/photo-1628372095387-017d1099fc19?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//             alt="Hospital"
//             width={200}
//             height={200}
//             className="rounded-3xl object-cover w-full h-full"
//           />
//         </div>
//       </div>
//     </section>
//   );
// }


import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div>
          <h2 className="text-5xl font-black mb-6">About Our Hospital</h2>
          <p className="text-white/60 mb-6">
            MedPro provides high-quality medical care with modern technology 
            and patient-first approach. Our facilities are designed for comfort 
            and efficiency.
          </p>
          <ul className="text-white/50 list-disc pl-5 space-y-2">
            <li>Advanced Diagnostics</li>
            <li>Experienced Specialists</li>
            <li>24/7 Emergency Support</li>
          </ul>
        </div>

        {/* Image */}
        <div className="relative w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
          <Image
            src="https://images.unsplash.com/photo-1615770922480-0b9ae80afeba?q=80&w=988&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Hospital"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}