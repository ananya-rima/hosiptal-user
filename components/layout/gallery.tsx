"use client";

import React from "react";

const galleryImages = [
  "https://images.unsplash.com/photo-1588776814546-876f121d30d1?q=80&w=800",
  "https://images.unsplash.com/photo-1576765607922-77c282fcb19b?q=80&w=800",
  "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=800",
  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800",
];

const Gallery = () => {
  return (
    <section className="py-32 bg-white/5 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <h2 className="text-4xl font-black tracking-tight text-white">
          Hospital Gallery
        </h2>
      </div>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-6">
        {galleryImages.map((img, i) => (
          <div key={i} className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl shadow-lg">
            <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-60 object-cover hover:scale-105 transition duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;