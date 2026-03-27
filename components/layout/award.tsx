"use client";

import React from "react";
import { Star, ShieldCheck, Zap, Heart } from "lucide-react";

const awardsData = [
  { icon: <Star />, title: "Best Hospital 2025" },
  { icon: <ShieldCheck />, title: "ISO Certified" },
  { icon: <Zap />, title: "Advanced Technology" },
  { icon: <Heart />, title: "Patient Care Excellence" },
];

const Awards = () => {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <h2 className="text-4xl font-black tracking-tight text-white">
          Awards & Certifications
        </h2>
      </div>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        {awardsData.map((item, i) => (
          <div
            key={i}
            className="p-10 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-cyan-400 transition-all"
          >
            <div className="text-cyan-400 mb-6">{item.icon}</div>
            <h3 className="text-xl font-bold text-white">{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Awards;
