
"use client";
import { ShieldCheck, Activity, Heart } from "lucide-react";

const services = [
  { icon: <ShieldCheck />, title: "24/7 Support" },
  { icon: <Activity />, title: "Advanced Diagnostics" },
  { icon: <Heart />, title: "Patient First Care" },
];

export default function Services() {
  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <h2 className="text-4xl font-black tracking-tight">Our Premium Services</h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {services.map((item, i) => (
          <div
            key={i}
            className="p-10 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-cyan-400 transition-all"
          >
            <div className="text-cyan-400 mb-6">{item.icon}</div>
            <h3 className="text-xl font-bold">{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}