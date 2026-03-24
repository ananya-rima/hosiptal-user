
"use client";

import dynamic from "next/dynamic";
import HistorySkeleton from "@/components/skeleton/historySkeleton";

const UserHistory = dynamic(
  () => import("@/components/userDetails/userHistory"),
  {
    loading: () => <HistorySkeleton rows={3} />,
    ssr: false,
  }
);

export default function UserHistoryPage() {
  return (
    <section className="p-4 md:p-8">
      <UserHistory />
    </section>
  );
}