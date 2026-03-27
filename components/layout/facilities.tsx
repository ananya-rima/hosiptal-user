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
          <div
            key={i}
            className="relative w-full h-64 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
          >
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
