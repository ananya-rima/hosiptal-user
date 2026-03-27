"use client";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function HistorySkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="bg-[#1a1f2e] border border-white/5 rounded-[2.5rem] p-8 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="flex items-center gap-6 flex-1 w-full">
            <Skeleton
              width={64}
              height={64}
              borderRadius={24}
              baseColor="#1e2536"
              highlightColor="#2a3245"
            />
            <div className="space-y-2">
              <Skeleton
                width={140}
                height={15}
                baseColor="#1e2536"
                highlightColor="#2a3245"
              />
              <Skeleton
                width={100}
                height={10}
                baseColor="#1e2536"
                highlightColor="#2a3245"
              />
            </div>
          </div>

          <div className="flex items-center gap-10 md:gap-16 w-full md:w-auto justify-between">
            <div className="space-y-2">
              <Skeleton width={80} height={8} baseColor="#1e2536" />
              <Skeleton width={100} height={12} baseColor="#1e2536" />
            </div>
            <div className="space-y-2">
              <Skeleton width={80} height={8} baseColor="#1e2536" />
              <Skeleton width={100} height={12} baseColor="#1e2536" />
            </div>
          </div>

          <div className="w-full md:w-auto">
            <Skeleton
              width={120}
              height={40}
              borderRadius={16}
              baseColor="#1e2536"
              highlightColor="#2a3245"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
