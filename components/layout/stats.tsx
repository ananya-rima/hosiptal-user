
"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

const stats = [
  { number: 15000, suffix: "+", label: "Happy Patients" },
  { number: 120, suffix: "+", label: "Expert Doctors" },
  { number: 25, suffix: "+", label: "Medical Awards" },
  { number: 24, suffix: "/7", label: "Emergency Support" },
];

export default function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const [counts, setCounts] = useState(Array(stats.length).fill(0));

  useEffect(() => {
    if (!inView) return;

    const duration = 2000; // animation duration in ms
    const stepTime = 30; // ms per increment
    const intervals = stats.map((stat, i) => {
      let start = 0;
      const increment = stat.number / (duration / stepTime);
      return setInterval(() => {
        start += increment;
        if (start >= stat.number) {
          start = stat.number;
          clearInterval(intervals[i]);
        }
        setCounts((prev) => {
          const copy = [...prev];
          copy[i] = Math.floor(start);
          return copy;
        });
      }, stepTime);
    });

    return () => intervals.forEach(clearInterval);
  }, [inView]);

  return (
    <section
      ref={ref}
      className="py-28 border-y border-white/10 bg-white/5 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10 text-center">
        {stats.map((item, i) => (
          <div
            key={i}
            className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl transition-transform hover:scale-105"
          >
            <h3 className="text-5xl font-black text-cyan-400 mb-4">
              {counts[i]}
              {item.suffix}
            </h3>
            <p className="text-white/50 uppercase tracking-widest text-xs font-bold">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}