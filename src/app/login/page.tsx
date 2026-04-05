"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, ChevronRight, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  // Initialize DB on first load
  useEffect(() => {
    if (!localStorage.getItem("sh_coaches")) {
      localStorage.setItem("sh_coaches", JSON.stringify([]));
    }
    if (!localStorage.getItem("sh_players")) {
      localStorage.setItem("sh_players", JSON.stringify([]));
    }
    if (!localStorage.getItem("sh_pending")) {
      localStorage.setItem("sh_pending", JSON.stringify([]));
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Fetch DB
    const coaches = JSON.parse(localStorage.getItem("sh_coaches") || "[]");
    const players = JSON.parse(localStorage.getItem("sh_players") || "[]");
    
    if (email === "admin@gmail.com") {
      localStorage.setItem("userRole", "admin");
      localStorage.setItem("userEmail", email);
      router.push("/dashboard/admin");
    } else if (coaches.some((c: any) => c.email === email && c.status === "approved")) {
      localStorage.setItem("userRole", "coach");
      localStorage.setItem("userEmail", email);
      router.push("/dashboard/coach");
    } else if (coaches.some((c: any) => c.email === email)) {
       setError("Your Coach application is still pending Admin approval.");
    } else if (players.some((p: any) => p.email === email)) {
      localStorage.setItem("userRole", "player");
      localStorage.setItem("userEmail", email);
      router.push("/dashboard/player");
    } else {
      setError("Email not registered yet! Please register or wait for admin approval.");
    }
  };

  return (
    <div className="min-h-screen bg-black-900 pt-24 pb-20 px-4 flex items-center justify-center">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-white mb-4 uppercase tracking-tight">
            Account <span className="text-gold-500">Login</span>
          </h1>
          <p className="text-gray-400">
            Sign in to access your dashboard. Role will be detected securely.
          </p>
        </div>

        <form onSubmit={handleLogin} className="bg-black-800 border border-white/10 p-8 rounded-2xl shadow-xl">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-500 px-4 py-3 rounded-lg mb-6 flex items-center gap-2 text-sm">
              <AlertCircle className="w-5 h-5 flex-shrink-0" /> {error}
            </div>
          )}

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                  className="w-full bg-black-900 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black-900 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  placeholder="Enter any password"
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-gold-500 hover:bg-gold-400 text-black-900 font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2">
              Sign In <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <div className="flex flex-col gap-2 text-xs text-gray-500 text-left bg-black-900 p-4 rounded-lg">
              <p>👉 <strong className="text-gold-500">admin@gmail.com</strong> for Admin Panel</p>
              <p>👉 <strong className="text-gold-500">coach.mike@test.com</strong> for Coach Panel</p>
              <p>👉 <strong className="text-gold-500">arjun@gmail.com</strong> for Player Panel</p>
            </div>
            <p className="mt-6 text-sm text-gray-400">
              Don't have an account? <Link href="/register" className="text-gold-500 hover:underline">Apply here</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
