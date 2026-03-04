// // /components/EmergencyCTA.tsx
// "use client";
// import GlowButton from "./glowbutton";
// import { Phone } from "lucide-react";

// export default function EmergencyCTA() {
//   return (
//     <section className="py-24 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border-y border-white/10 backdrop-blur-xl">
//       <div className="max-w-7xl mx-auto px-6 text-center">
//         <h2 className="text-4xl font-black mb-6">Need Immediate Medical Help?</h2>
//         <p className="text-white/60 mb-10">
//           Our emergency support team is available 24/7 for urgent care.
//         </p>
//         <GlowButton>
//           Call Emergency <Phone size={18} />
//         </GlowButton>
//       </div>
//     </section>
//   );
// }


// /components/EmergencyCTA.tsx
"use client";
import GlowButton from "./glowbutton";
import { Phone } from "lucide-react";

export default function EmergencyCTA() {
  return (
    <section className="py-24 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border-y border-white/10 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-black mb-6">Need Immediate Medical Help?</h2>
        <p className="text-white/60 mb-10">Our emergency support team is available 24/7 for urgent care.</p>
        <GlowButton>
          Call Emergency <Phone size={18} />
        </GlowButton>
      </div>
    </section>
  );
}