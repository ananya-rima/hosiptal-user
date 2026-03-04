// // /components/Doctors.tsx
// "use client";
// import { useState } from "react";

// const specialists = [
//   {
//     name: "Dr. Arindam Das",
//     role: "Senior Cardiologist",
//     img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400",
//   },
//   {
//     name: "Dr. Sarah Williams",
//     role: "Neurology Expert",
//     img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400",
//   },
//   {
//     name: "Dr. Pritam Ghosh",
//     role: "Orthopedic Surgeon",
//     img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400",
//   },
// ];

// export default function Doctors() {
//   return (
//     <section id="specialists" className="py-32">
//       <div className="max-w-7xl mx-auto px-6 text-center mb-20">
//         <h2 className="text-5xl font-black italic">Our Top Specialists</h2>
//       </div>

//       <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
//         {specialists.map((doc, i) => (
//           <div
//             key={i}
//             className="group relative h-[450px] rounded-[2.5rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm"
//           >
//             <img
//               src={doc.img}
//               alt={doc.name}
//               className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-700 opacity-60 group-hover:opacity-100"
//             />
//             <div className="absolute bottom-0 p-8 w-full text-center">
//               <h4 className="text-2xl font-black">{doc.name}</h4>
//               <p className="text-cyan-400 text-xs uppercase tracking-widest mt-2">{doc.role}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// /components/Doctors.tsx
"use client";

const specialists = [
  {
    name: "Dr. Arindam Das",
    role: "Senior Cardiologist",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400",
  },
  {
    name: "Dr. Sarah Williams",
    role: "Neurology Expert",
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400",
  },
  {
    name: "Dr. Pritam Ghosh",
    role: "Orthopedic Surgeon",
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400",
  },
];

export default function Doctors() {
  return (
    <section id="specialists" className="py-32">
      <div className="max-w-7xl mx-auto px-6 text-center mb-20">
        <h2 className="text-5xl font-black italic">Our Top Specialists</h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {specialists.map((doc, i) => (
          <div
            key={i}
            className="group relative h-[450px] rounded-[2.5rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <img
              src={doc.img}
              alt={doc.name}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-700 opacity-60 group-hover:opacity-100"
            />
            <div className="absolute bottom-0 p-8 w-full text-center">
              <h4 className="text-2xl font-black">{doc.name}</h4>
              <p className="text-cyan-400 text-xs uppercase tracking-widest mt-2">
                {doc.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}