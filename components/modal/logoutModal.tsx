"use client";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { LogOut, X, AlertTriangle } from "lucide-react";

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isPending: boolean;
}

export default function LogoutModal({ isOpen, onClose, onConfirm, isPending }: LogoutModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div className="fixed inset-0 w-full h-full flex items-center justify-center p-4" 
         style={{ zIndex: 9999999, position: 'fixed', top: 0, left: 0 }}>
      
      {/* ১. পাওয়ারফুল ব্যাকড্রপ: এটি হেডার, হিরো সেকশন সব ঢেকে দেবে */}
      <div 
        className="fixed inset-0 bg-[#000000] backdrop-blur-[50px] animate-in fade-in duration-500" 
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.98)' }} // একদম সলিড কালো
        onClick={onClose} 
      />
      
      {/* ২. মোডাল কার্ড: সাইজ ছোট (max-w-sm) */}
      <div className="relative w-full max-w-sm bg-[#0f111a] border border-white/10 rounded-[2.5rem] p-8 shadow-[0_50px_100px_rgba(0,0,0,1)] animate-in zoom-in-95 duration-300"
           style={{ zIndex: 10000000 }}>
        
        {/* Glow Effect */}
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-red-600/10 blur-[60px] rounded-full"></div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div className="h-14 w-14 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center justify-center text-red-500">
              <AlertTriangle size={28} />
            </div>
            <button 
              onClick={onClose} 
              className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/20 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          <h2 className="text-xl font-black text-white mb-2 uppercase tracking-tighter italic">
            Confirm Logout
          </h2>
          <p className="text-[10px] font-bold text-white/30 mb-8 uppercase tracking-[0.2em]">
            Terminating secure session... Are you sure?
          </p>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              disabled={isPending}
              className="flex-1 py-4 rounded-2xl bg-white/5 border border-white/5 text-white/40 text-[9px] font-black uppercase tracking-[0.2em] hover:bg-white/10 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={isPending}
              className="flex-1 py-4 rounded-2xl bg-red-600 text-white text-[9px] font-black uppercase tracking-[0.2em] hover:bg-red-500 shadow-xl transition-all disabled:opacity-50"
            >
              {isPending ? "Exiting..." : "Log Out"}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}


