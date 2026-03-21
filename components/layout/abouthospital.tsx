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
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
            alt="Hospital"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}