"use client";
import React, { useState, useEffect, useMemo } from "react";
import {
  X,
  Calendar,
  Clock,
  Sparkles,
  Activity,
  BadgeCheck,
  Loader2,
} from "lucide-react";
import { Doctor } from "@/typeScript/doctorInterface/doctor.interface";
import { useAppointmentMutation } from "@/customHooks/mutation/appointment.mutation.hooks";
import { useProfileQuery } from "@/customHooks/query/profile.query.hooks";
import { useDoctorSlotsQuery } from "@/customHooks/query/doctor.query.hooks";

interface BookingModalProps {
  doctor: Doctor;
  onClose: () => void;
}

export default function BookingModal({ doctor, onClose }: BookingModalProps) {
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<string>("");

  const { data: profileData } = useProfileQuery();
  const { mutate: bookAppointment, isPending: isBooking } =
    useAppointmentMutation();

  const { data: slotData, isLoading: isLoadingSlots } = useDoctorSlotsQuery(
    doctor._id,
    selectedDate,
  );

  // 🟢 স্লট ফিল্টারিং এবং সর্টিং লজিক
  const processedSlots = useMemo(() => {
    if (!slotData?.data) return [];

    const now = new Date();
    // Local date string comparison jonno (YYYY-MM-DD)
    const todayStr = now.toLocaleDateString("en-CA");

    return [...slotData.data]
      .filter((slot: any) => {
        // ১. যদি তারিখ আজকের হয়, তবে অতীত সময়গুলো বাদ দাও
        if (selectedDate === todayStr) {
          const [time, modifier] = slot.time.split(" ");
          let [hours, minutes] = time.split(":");

          if (hours === "12") hours = "00";
          if (modifier === "PM") hours = parseInt(hours, 10) + 12;

          const slotTime = new Date();
          slotTime.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0, 0);

          return slotTime > now; // শুধু ভবিষ্যতের সময়গুলো দেখাবে
        }
        return true; // অন্য দিনের জন্য সব স্লট দেখাবে
      })
      .sort((a: any, b: any) => {
        // ২. সময়গুলোকে ক্রমানুসারে সাজানো (Sequential Sorting)
        const timeA = new Date(`1970/01/01 ${a.time}`).getTime();
        const timeB = new Date(`1970/01/01 ${b.time}`).getTime();
        return timeA - timeB;
      });
  }, [slotData, selectedDate]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const handleConfirm = () => {
    // ১. চেক করা হচ্ছে সব ডেটা আছে কি না
    if (!selectedDate || !selectedSlot || !profileData?.data?._id) {
      console.error("Missing booking details or profile data");
      return;
    }

    // ২. প্রোফাইল থেকে ইউজারের (পেশেন্টের) নাম ডাইনামিকভাবে নেওয়া হচ্ছে
    const patientFirstName = profileData.data.first_name || "";
    const patientLastName = profileData.data.last_name || "";
    const fullPatientName = `${patientFirstName} ${patientLastName}`.trim();

    // ৩. পেলোড তৈরি (এখানে 'name' এখন পেশেন্টের নাম)
    const payload = {
      doctorId: doctor._id,
      userId: profileData.data._id,
      name: fullPatientName || "Anonymous Patient", // পেশেন্টের নাম পাঠানো হচ্ছে
      date: selectedDate,
      time: selectedSlot,
      status:"panding",
    };

    // ৪. অ্যাপয়েন্টমেন্ট বুকিং কল
    bookAppointment(payload as any, {
      onSuccess: () => {
        onClose(); // সাকসেস হলে মোডাল বন্ধ হবে
      },
      onError: (err: any) => {
        console.error("Booking failed:", err);
      },
    });
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center w-full h-full">
      <div
        className="absolute inset-0 bg-[#06080c]/85 backdrop-blur-2xl w-full h-full"
        onClick={() => !isBooking && onClose()}
      ></div>

      <div className="relative z-[10000] bg-[#083344]/20 border border-white/10 w-[95%] max-w-2xl rounded-[3rem] p-8 md:p-12 shadow-2xl overflow-y-auto max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white/20 hover:text-cyan-400 transition-all"
        >
          <X size={24} />
        </button>

        <div className="space-y-8">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-2xl font-black text-black italic">
              {doctor.name?.charAt(0)}
            </div>
            <div>
              <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">
                {doctor.name}
              </h3>
              <p className="text-cyan-400 text-[10px] font-black uppercase tracking-[0.3em]">
                {doctor.specialization}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/5 pt-8">
            <div className="space-y-4">
              <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] flex items-center gap-2">
                <Calendar size={14} className="text-cyan-500" /> Select Date
              </label>
              <input
                type="date"
                min={new Date().toLocaleDateString("en-CA")}
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setSelectedSlot("");
                }}
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-sm outline-none focus:border-cyan-500 color-scheme-dark"
              />
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] flex items-center gap-2">
                <Clock size={14} className="text-cyan-500" /> Available Slots
              </label>

              <div className="grid grid-cols-2 gap-2 max-h-[150px] overflow-y-auto pr-2 custom-scrollbar">
                {isLoadingSlots ? (
                  <div className="col-span-2 py-4 flex justify-center">
                    <Loader2 className="animate-spin text-cyan-500" size={20} />
                  </div>
                ) : !selectedDate ? (
                  <p className="col-span-2 text-[9px] text-white/20 uppercase text-center py-4 tracking-widest">
                    Please select a date first
                  </p>
                ) : processedSlots.length > 0 ? (
                  processedSlots.map((slot: any) => (
                    <button
                      key={slot._id}
                      onClick={() => setSelectedSlot(slot.time)}
                      className={`py-3 rounded-xl text-[9px] font-black tracking-widest transition-all border 
                        ${
                          selectedSlot === slot.time
                            ? "bg-cyan-500 border-cyan-500 text-black scale-105 shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                            : "bg-white/5 border-white/5 text-white/40 hover:border-white/20"
                        }`}
                    >
                      {slot.time}
                    </button>
                  ))
                ) : (
                  <p className="col-span-2 text-[9px] text-rose-400 uppercase text-center py-4 font-bold tracking-tighter italic">
                    {selectedDate === new Date().toLocaleDateString("en-CA")
                      ? "All slots passed for today"
                      : "No slots found for this date"}
                  </p>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={handleConfirm}
            disabled={!selectedDate || !selectedSlot || isBooking}
            className="w-full h-[60px] bg-white hover:bg-cyan-500 disabled:opacity-30 disabled:cursor-not-allowed 
             text-black font-black text-[10px] uppercase tracking-[0.3em] rounded-2xl 
             transition-all flex items-center justify-center gap-3 active:scale-95 shadow-xl"
          >
            {isBooking ? (
              <div className="flex items-center gap-3">
                {/* Lucide React-এর স্ট্যান্ডার্ড লোডার */}
                <Loader2 size={18} className="animate-spin text-black" />
                <span className="animate-pulse">Booking Now...</span>
              </div>
            ) : (
              "Confirm Appointment"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
