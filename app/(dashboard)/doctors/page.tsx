import DoctorList from "@/components/doctors/doctorsList";

/**
 * Doctor Page: (dashboard) --> doctor --> page.tsx
 * Eikhane Sidebar ar Dynamic Header auto-render hobe Layout.tsx theke.
 * Amra sudhu DoctorList component-ta call korchi.
 */
export default function DoctorPage() {
  return (
    <main className="w-full h-full pb-10">
      {/* Container for the Doctor List. 
          Puro design ar functionality DoctorList component handle korche.
      */}
      <DoctorList />
    </main>
  );
}