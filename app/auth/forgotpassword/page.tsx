import ForgotPasswordForm from "@/components/auth/forgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Universal Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop')" }} 
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      <ForgotPasswordForm />
    </div>
  );
}