import { LoginForm } from "@/components/login-form";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 relative overflow-hidden">
      {/* Floating background shapes */}
      <div className="floating-shapes" />

      {/* Background decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute top-3/4 left-1/2 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      {/* Main login content */}
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
            Glassmorphism
          </h1>
          <p className="text-white/60">
            Beautiful glass-effect login experience
          </p>
        </div>

        <LoginForm />

        {/* Footer */}
        <div className="text-center mt-8 text-white/40 text-sm">
          <p>© 2025 Glassmorphism Design. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
