import React from "react";

export default function DoctorListSkeleton() {
  // এখানে আমরা ৬টি আইটেমের একটি নকল অ্যারে তৈরি করছি যা ডাটার ওপর নির্ভর করে না
  const skeletonCards = Array.from({ length: 6 });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
      {skeletonCards.map((_, index) => (
        <div 
          key={index} 
          className="bg-[#083344]/10 border border-white/5 rounded-[3rem] p-8 flex flex-col items-center"
        >
          {/* প্রোফাইল আইকন স্কেলিটন */}
          <div className="w-20 h-20 rounded-3xl bg-white/5 mb-6 shadow-2xl"></div>
          
          {/* নাম এবং রেটিং স্কেলিটন */}
          <div className="w-32 h-4 bg-white/10 rounded-full mb-3"></div>
          <div className="w-24 h-2 bg-yellow-500/10 rounded-full mb-4"></div>
          
          {/* স্পেশালাইজেশন স্কেলিটন */}
          <div className="w-20 h-2 bg-cyan-500/10 rounded-full mb-6"></div>

          {/* ইনফো বক্স স্কেলিটন */}
          <div className="w-full space-y-3 bg-black/20 border border-white/5 p-5 rounded-[1.5rem] mb-8">
            <div className="flex justify-between">
              <div className="w-12 h-2 bg-white/5 rounded-full"></div>
              <div className="w-16 h-2 bg-white/10 rounded-full"></div>
            </div>
            <div className="flex justify-between">
              <div className="w-12 h-2 bg-white/5 rounded-full"></div>
              <div className="w-10 h-2 bg-cyan-400/20 rounded-full"></div>
            </div>
          </div>

          {/* বাটন স্কেলিটন */}
          <div className="w-full h-12 bg-white/5 rounded-xl"></div>
        </div>
      ))}
    </div>
  );
}