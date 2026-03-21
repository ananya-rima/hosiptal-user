import ProfileView from "@/components/profile/profileView";

export const metadata = {
  title: "Profile | Medical Dashboard",
  description: "Manage your account settings and personal information",
};

export default function ProfilePage() {
  return (
    <main className="min-h-screen">
      <ProfileView />
    </main>
  );
}
