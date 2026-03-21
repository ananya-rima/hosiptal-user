import ResetPasswordForm from "@/components/auth/restPasswordForm";

export default function ResetPasswordPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Blur Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop')" }} 
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Logic Component Call */}
      <ResetPasswordForm />
    </div>
  );
}