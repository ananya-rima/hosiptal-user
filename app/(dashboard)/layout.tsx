// import Header from "@/components/dashboard/header/header";
// import Sidebar from "@/components/dashboard/sidebar/sidebar";
// export default function DashboardLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="flex min-h-screen bg-[#1a1d26]">
//       <Sidebar />
//       <div className="flex-1 flex flex-col">
//         <Header />
//         <main className="flex-1 p-8 overflow-y-auto">{children}</main>
//       </div>
//     </div>
//   );
// }


// (dashboard)/layout.tsx
import Sidebar from "@/components/dashboard/sidebar/sidebar";
import Header from "@/components/dashboard/header/header";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#12151f]">
      {/* 1. Sidebar Fixed (Always Visible) */}
      <Sidebar />

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col relative">
        {/* Dynamic Header */}
        <Header />

        {/* Page Content (ProfileView or DoctorList) */}
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}