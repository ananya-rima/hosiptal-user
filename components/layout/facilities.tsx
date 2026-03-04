// // "use client";

// // import React from "react";

// // const facilitiesData = [
// //   { name: "ICU", img: "https://images.unsplash.com/photo-1588776814546-876f121d30d1?q=80&w=400" },
// //   { name: "Cardiology", img: "https://images.unsplash.com/photo-1576765607922-77c282fcb19b?q=80&w=400" },
// //   { name: "Radiology", img: "https://images.unsplash.com/photo-1576765607922-77c282fcb19b?q=80&w=400" },
// //   { name: "Pediatrics", img: "https://images.unsplash.com/photo-1588776814546-876f121d30d1?q=80&w=400" },
// // ];

// // const Facilities = () => {
// //   return (
// //     <section className="py-24">
// //       <div className="max-w-7xl mx-auto px-6 text-center mb-16">
// //         <h2 className="text-4xl font-black tracking-tight text-white">
// //           Our Facilities
// //         </h2>
// //       </div>
// //       <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
// //         {facilitiesData.map((item, i) => (
// //           <div key={i} className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl shadow-lg group">
// //             <img src={item.img} alt={item.name} className="w-full h-64 object-cover group-hover:scale-105 transition duration-500" />
// //             <div className="absolute bottom-0 w-full text-center py-4 bg-black/30 backdrop-blur-xl text-white font-bold">
// //               {item.name}
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </section>
// //   );
// // };

// // export default Facilities;

// // layout/facilities.tsx
// "use client";
// import React from "react";

// const facilities = [
//   { title: "Cardiology", img: "https://images.unsplash.com/photo-1588776814546-47f0e243e8d1?q=80&w=600" },
//   { title: "Neurology", img: "https://images.unsplash.com/photo-1581091215361-6d2a8057d214?q=80&w=600" },
//   { title: "Pediatrics", img: "https://images.unsplash.com/photo-1588776814547-1234567890?q=80&w=600" },
// ];

// export default function Facilities() {
//   return (
//     <section id="facilities" className="py-32">
//       <div className="max-w-7xl mx-auto px-6 text-center mb-16">
//         <h2 className="text-4xl font-black tracking-tight">Our Facilities</h2>
//       </div>

//       <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
//         {facilities.map((facility, i) => (
//           <div key={i} className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm h-60">
//             <img
//               src={facility.img}
//               alt={facility.title}
//               className="w-full h-full object-cover"
//             />
//             <h3 className="text-center text-xl font-bold mt-2">{facility.title}</h3>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

import Image from "next/image";

const facilities = [
  {
    title: "State-of-the-Art Operation Theater",
    img: "https://plus.unsplash.com/premium_photo-1702599099948-5ed43d0a3048?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Advanced Diagnostic Lab",
    img: "https://images.unsplash.com/photo-1722407348192-a44ce83704da?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Intensive Care Unit (ICU)",
    img: "https://plus.unsplash.com/premium_photo-1664303535827-78a06a7b25a7?q=80&w=1379&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Pediatric Care Center",
    img: "https://images.unsplash.com/photo-1632053002928-1919605ee6f7?q=80&w=2078&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    
  },
];

export default function Facilities() {
  return (
    <section id="facilities" className="py-24 bg-white/5 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <h2 className="text-5xl font-black mb-4">Our Facilities</h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          Explore our top-notch facilities designed for patient comfort, safety, 
          and advanced medical care.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        {facilities.map((facility, i) => (
          <div key={i} className="relative w-full h-64 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <Image
              src={facility.img}
              alt={facility.title}
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 w-full bg-black/40 text-white p-3 text-center font-semibold">
              {facility.title}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}