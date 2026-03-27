"use client";
import React, { useState } from "react";
import { useDoctorListQuery } from "@/customHooks/query/doctor.query.hooks";
import { Search, ChevronLeft, ChevronRight, UserX, Star } from "lucide-react";
import { Doctor } from "@/typeScript/doctorInterface/doctor.interface";
import BookingModal from "../modal/bookingModal";
import DoctorListSkeleton from "../skeleton/doctorSkeleton";

export default function DoctorList() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 10;

  const { data, isLoading, isError } = useDoctorListQuery(page, limit, search);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const totalPages = data?.totalPages || 1;
  const doctors = data?.data || [];

  if (isError)
    return (
      <div className="p-10 text-red-400 italic font-black">
        SYSTEM ERROR: CONNECTION FAILED
      </div>
    );

  return (
    <div className="space-y-10">
      <div className="relative z-40 bg-white/5 backdrop-blur-3xl p-6 rounded-[2.5rem] border border-white/10 flex justify-center items-center shadow-2xl">
        <div className="relative w-full max-w-2xl">
          <Search
            className="absolute left-5 top-1/2 -translate-y-1/2 text-cyan-500/50"
            size={20}
          />
          <input
            type="text"
            placeholder="Search by Specialist Name or Department..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm text-white focus:border-cyan-500/40 outline-none transition-all shadow-inner"
          />
        </div>
      </div>

      {isLoading ? (
        <DoctorListSkeleton />
      ) : doctors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor: Doctor) => (
            <div
              key={doctor._id}
              className="group bg-[#083344]/20 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-8 hover:bg-[#1a2133]/80 hover:border-cyan-500/40 transition-all duration-500 shadow-2xl relative overflow-hidden"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-3xl bg-white p-1 mb-6 shadow-2xl group-hover:-translate-y-2 transition-transform duration-500">
                  <div className="w-full h-full rounded-[1.2rem] bg-[#0f111a] flex items-center justify-center text-3xl font-black text-[#0f111a] italic bg-gradient-to-br from-white to-gray-400">
                    {doctor.name?.charAt(0)}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                  {doctor.name}
                </h3>

                <div className="flex items-center gap-1.5 mb-2">
                  <div className="flex text-yellow-500">
                    <Star size={10} fill="currentColor" />
                    <Star size={10} fill="currentColor" />
                    <Star size={10} fill="currentColor" />
                    <Star size={10} fill="currentColor" />
                    <Star
                      size={10}
                      fill="currentColor"
                      className="opacity-50"
                    />
                  </div>
                  <span className="text-white/30 text-[9px] font-black tracking-widest italic uppercase">
                    4.8 (120+)
                  </span>
                </div>

                <p className="text-cyan-500/60 font-black text-[9px] uppercase tracking-[0.3em] mb-6 italic">
                  {doctor.specialization}
                </p>

                <div className="w-full space-y-3 bg-black/30 border border-white/5 p-5 rounded-[1.5rem] mb-8">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-white/40 italic">Department</span>
                    <span className="text-white/60">
                      {doctor.department?.name || "General"}
                    </span>
                  </div>
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-white/40 italic">Visit Fees</span>
                    <span className="text-cyan-400 font-bold tracking-tighter italic">
                      ₹{doctor.fees}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedDoctor(doctor)}
                  className="w-full py-4 bg-white hover:bg-cyan-500 text-black font-black text-[10px] uppercase tracking-[0.3em] rounded-xl transition-all shadow-lg active:scale-95"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-white/5 rounded-[3rem] border border-dashed border-white/10">
          <UserX className="text-red-400/20 mb-6" size={60} />
          <h3 className="text-white/60 font-bold text-xl uppercase tracking-tighter">
            No Specialist Found
          </h3>
          <button
            onClick={() => setSearch("")}
            className="mt-4 text-cyan-500 text-[10px] font-black uppercase tracking-widest border-b border-cyan-500/30 pb-1"
          >
            Clear Search
          </button>
        </div>
      )}

      {doctors.length > 0 && totalPages > 1 && (
        <div className="flex justify-center items-center gap-6 pt-10 pb-20">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="p-4 bg-white/5 border border-white/10 rounded-xl text-white/20 hover:text-cyan-500 transition-all disabled:opacity-10"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="px-6 py-2 bg-white/5 border border-white/5 rounded-full">
            <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">
              Page <span className="text-cyan-400 text-sm ml-2">{page}</span> /{" "}
              {totalPages}
            </span>
          </div>

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="p-4 bg-white/5 border border-white/10 rounded-xl text-white/20 hover:text-cyan-500 transition-all disabled:opacity-10"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}

      {selectedDoctor && (
        <BookingModal
          doctor={selectedDoctor}
          onClose={() => setSelectedDoctor(null)}
        />
      )}
    </div>
  );
}
