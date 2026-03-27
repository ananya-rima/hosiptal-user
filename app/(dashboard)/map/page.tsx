"use client";
import React, { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import { useNearbyDiagnostics } from "@/customHooks/query/useNearbyDiagnostics.query";
import {
  Loader2,
  Search,
  MapPin,
  X,
  LayoutGrid,
  MousePointer2,
  Navigation,
} from "lucide-react";

const UserMap = dynamic(() => import("@/components/map/map"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-[#1e293b] flex items-center justify-center text-cyan-500/30 font-bold uppercase tracking-widest animate-pulse">
      Initialising Tracking Canvas...
    </div>
  ),
});

export default function DiagnosticMapPage() {
  const [fetchLoc] = useState({ lat: 22.5726, lng: 88.3639 });

  const [mapFocus, setMapFocus] = useState<{ lat: number; lng: number }>({
    lat: 22.5726,
    lng: 88.3639,
  });

  const [searchTerm, setSearchTerm] = useState("");

  const { data: centers, isLoading } = useNearbyDiagnostics(
    fetchLoc.lat,
    fetchLoc.lng,
  );

  const centersList = useMemo(() => centers?.data || [], [centers]);

  const filteredCenters = useMemo(() => {
    return centersList.filter(
      (center: any) =>
        center.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        center.address.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [centersList, searchTerm]);

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] p-6 bg-[#0f172a] text-slate-200 overflow-hidden font-sans">
      <div className="flex items-center justify-between gap-6 mb-6 bg-[#1e293b]/40 backdrop-blur-xl p-4 rounded-3xl border border-white/5 shadow-2xl relative z-[20]">
        <div className="flex items-center gap-4 px-2">
          <div className="p-3 bg-cyan-500 rounded-2xl text-[#0f172a] shadow-lg shadow-cyan-500/20">
            <MapPin size={22} fill="currentColor" fillOpacity={0.3} />
          </div>
          <div className="hidden md:block">
            <h1 className="text-xl font-black text-white tracking-tight uppercase italic leading-none font-mono">
              Nearby Hub
            </h1>
            <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-[0.2em] mt-1.5 italic">
              Geospatial Registry
            </p>
          </div>
        </div>

        <div className="relative flex-1 max-w-xl group">
          <Search
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors"
            size={18}
          />
          <input
            type="text"
            placeholder="Search diagnostics by name or area..."
            className="w-full pl-14 pr-12 py-3.5 bg-[#0f172a]/60 border border-white/10 rounded-2xl outline-none text-sm text-white placeholder:text-slate-600 focus:border-cyan-500/50 focus:ring-4 focus:ring-cyan-500/5 transition-all shadow-inner"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-cyan-400"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0 relative z-10">
        <div className="col-span-12 lg:col-span-4 bg-[#1e293b]/30 rounded-[2.5rem] border border-white/5 flex flex-col overflow-hidden shadow-2xl backdrop-blur-sm">
          <div className="p-5 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <LayoutGrid size={14} className="text-cyan-400" />
              <span className="font-bold text-[11px] text-slate-400 uppercase tracking-widest font-mono italic">
                Labs List
              </span>
            </div>
            <span className="bg-cyan-500/10 text-cyan-400 text-[10px] font-black px-3 py-1 rounded-lg border border-cyan-500/20 uppercase tracking-tighter italic">
              {filteredCenters.length} Nodes Online
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {isLoading ? (
              <div className="h-full flex flex-col items-center justify-center gap-4">
                <Loader2 className="animate-spin text-cyan-500" size={32} />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">
                  Syncing...
                </span>
              </div>
            ) : filteredCenters.length > 0 ? (
              filteredCenters.map((center: any) => (
                <div
                  key={center._id}
                  onClick={() => {
                    const lat = center.location?.coordinates?.[1] || center.lat;
                    const lng = center.location?.coordinates?.[0] || center.lng;
                    if (lat && lng) setMapFocus({ lat, lng });
                  }}
                  className="p-5 rounded-[2rem] border border-white/[0.02] bg-[#1e293b]/60 hover:bg-cyan-500/[0.05] hover:border-cyan-500/30 transition-all duration-300 cursor-pointer group shadow-lg relative overflow-hidden"
                >
                  <div className="relative z-10">
                    <h3 className="font-bold text-white group-hover:text-cyan-400 transition-colors text-[14px] leading-tight uppercase tracking-tight italic">
                      {center.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-2 leading-relaxed group-hover:text-slate-300 transition-colors line-clamp-2">
                      {center.address}
                    </p>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="text-[11px] font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1.5 rounded-xl border border-cyan-500/20">
                        {center.phone}
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                        <span className="text-[9px] font-black text-cyan-500 uppercase italic">
                          Locate Node
                        </span>
                        <MousePointer2 size={12} className="text-cyan-500" />
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-[40px] rounded-full -mr-16 -mt-16 group-hover:bg-cyan-500/10 transition-all duration-500"></div>
                </div>
              ))
            ) : (
              <div className="text-center py-20 px-8">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/5">
                  <Search size={24} className="text-slate-800" />
                </div>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest italic leading-relaxed">
                  System scan: Empty
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8 rounded-[3rem] overflow-hidden border-[8px] border-[#1e293b] shadow-2xl relative bg-white z-0">
          <UserMap userLoc={mapFocus} centers={centers} />

          <div className="absolute top-6 left-6 z-10 pointer-events-none">
            <div className="bg-[#0f172a]/90 backdrop-blur-md px-4 py-2 rounded-2xl border border-cyan-500/30 flex items-center gap-3 shadow-2xl">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
              <span className="text-[10px] font-black text-white uppercase tracking-widest">
                Active Tracking
              </span>
            </div>
          </div>

          <button
            onClick={() => setMapFocus({ lat: 22.5726, lng: 88.3639 })}
            className="absolute bottom-6 right-6 z-10 p-4 bg-cyan-500 text-[#0f172a] rounded-2xl shadow-2xl hover:bg-cyan-400 transition-all hover:scale-110 active:scale-95 group"
          >
            <Navigation
              size={20}
              className="group-hover:rotate-12 transition-transform"
            />
          </button>
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(6, 182, 212, 0.1);
          border-radius: 20px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(6, 182, 212, 0.3);
        }
        .leaflet-container {
          z-index: 0 !important;
          border-radius: 0.5rem;
        }
        .leaflet-control-container {
          z-index: 40 !important;
        }
      `}</style>
    </div>
  );
}
