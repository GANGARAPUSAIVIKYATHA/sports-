"use client";

import { useState, useEffect } from "react";
import { CheckCircle, ChevronRight, Upload, Users, Award } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
  const [role, setRole] = useState<"player" | "coach">("player");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  
  const [formData, setFormData] = useState({ name: "", email: "", sport: "", location: "", age: "", experience: "", coachEmail: "" });
  const [paymentScreenshot, setPaymentScreenshot] = useState<File | null>(null);
  
  const [availableCoaches, setAvailableCoaches] = useState<any[]>([]);

  useEffect(() => {
    const coaches = JSON.parse(localStorage.getItem("sh_coaches") || "[]");
    setAvailableCoaches(coaches.filter((c: any) => c.status === "approved"));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    setTimeout(() => {
      // Simulate file upload logic by just storing a mock name/blob tag
      const paymentMock = paymentScreenshot ? paymentScreenshot.name : "no_payment_attached.jpg";

      if (role === "player") {
        const players = JSON.parse(localStorage.getItem("sh_players") || "[]");
        const newPlayer = {
          id: Date.now(),
          name: formData.name,
          email: formData.email,
          age: parseInt(formData.age),
          sport: availableCoaches.find(c => c.email === formData.coachEmail)?.sport || formData.sport,
          location: formData.location,
          score: 0,
          coachEmail: formData.coachEmail,
          paymentProof: paymentMock,
          status: "pending"
        };
        localStorage.setItem("sh_players", JSON.stringify([...players, newPlayer]));
      } else {
        const coaches = JSON.parse(localStorage.getItem("sh_coaches") || "[]");
        const newCoach = {
          id: Date.now(),
          name: formData.name,
          email: formData.email,
          sport: formData.sport,
          location: formData.location,
          experience: formData.experience,
          status: "pending"
        };
        localStorage.setItem("sh_coaches", JSON.stringify([...coaches, newCoach]));
      }

      setStatus("success");
    }, 1200);
  };

  if (status === "success") {
    return (
      <div className="min-h-screen bg-black-900 flex items-center justify-center p-4">
        <div className="bg-black-800 border border-gold-500 p-10 rounded-2xl max-w-md w-full text-center shadow-[0_0_40px_rgba(234,179,8,0.15)] animate-fade-in-up">
          <CheckCircle className="w-20 h-20 text-gold-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">Application Sent!</h2>
          <p className="text-gray-400 mb-8">
            {role === "player" 
              ? "Your registration and payment have been sent to your selected coach for approval. Log in later to check your status!"
              : "Your coach application has been sent to the Admin. You will be able to log in once they approve you."}
          </p>
          <Link href="/login" className="bg-gold-500 hover:bg-gold-400 text-black-900 font-bold py-3 px-8 rounded-xl transition-all inline-flex items-center gap-2">
            Proceed to Login <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black-900 pt-32 pb-20 px-4 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold-500/10 rounded-full blur-[120px] pointer-events-none -z-10 translate-x-1/3 -translate-y-1/2"></div>
      
      <div className="max-w-2xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-white mb-4 uppercase tracking-tight">
             Join <span className="text-gold-500">Trident Hub</span>
          </h1>
          <p className="text-gray-400">
            Sign up securely to get drafted into local teams under verified authorities.
          </p>
        </div>

        <div className="bg-black-800 border border-white/10 rounded-2xl p-8 shadow-2xl relative">
          
          <div className="flex gap-4 mb-8">
            <button 
              onClick={() => setRole("player")}
              className={`flex-1 flex flex-col items-center gap-2 py-4 rounded-xl border-2 transition-colors ${role === "player" ? "border-gold-500 bg-gold-500/10 text-white" : "border-white/5 bg-black-900 text-gray-500 hover:border-white/20"}`}
            >
              <Users className={`w-8 h-8 ${role === "player" ? "text-gold-500" : ""}`} />
              <span className="font-bold">Register as Player</span>
            </button>
             <button 
              onClick={() => setRole("coach")}
              className={`flex-1 flex flex-col items-center gap-2 py-4 rounded-xl border-2 transition-colors ${role === "coach" ? "border-gold-500 bg-gold-500/10 text-white" : "border-white/5 bg-black-900 text-gray-500 hover:border-white/20"}`}
            >
              <Award className={`w-8 h-8 ${role === "coach" ? "text-gold-500" : ""}`} />
              <span className="font-bold">Apply as Coach</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Full Name</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-black-900 border border-white/10 p-3.5 rounded-xl text-white outline-none focus:border-gold-500 focus:bg-white/5 transition-all" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Email Address</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-black-900 border border-white/10 p-3.5 rounded-xl text-white outline-none focus:border-gold-500 focus:bg-white/5 transition-all" placeholder="name@example.com" />
              </div>
            </div>

            {role === "player" && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Age</label>
                    <input required type="number" min="5" max="100" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} className="w-full bg-black-900 border border-white/10 p-3.5 rounded-xl text-white outline-none focus:border-gold-500 focus:bg-white/5 transition-all" placeholder="24" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Primary Location</label>
                    <input required type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full bg-black-900 border border-white/10 p-3.5 rounded-xl text-white outline-none focus:border-gold-500 focus:bg-white/5 transition-all" placeholder="Mumbai, MH" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Select Your Coach</label>
                  <select required value={formData.coachEmail} onChange={e => setFormData({...formData, coachEmail: e.target.value})} className="w-full bg-black-900 border border-white/10 p-3.5 rounded-xl text-white outline-none focus:border-gold-500 focus:bg-white/5 transition-all appearance-none">
                    <option value="" disabled>-- Select a Verified Coach --</option>
                    {availableCoaches.map((c: any) => (
                      <option key={c.id} value={c.email}>{c.name} ({c.sport} - {c.location})</option>
                    ))}
                  </select>
                  {availableCoaches.length === 0 && <span className="text-xs text-red-500">No approved coaches available in the system yet!</span>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Upload Payment Proof (Screenshot)</label>
                  <div className="relative border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-gold-500/50 hover:bg-gold-500/5 transition-all group">
                    <input required type="file" accept="image/*" onChange={(e) => setPaymentScreenshot(e.target.files ? e.target.files[0] : null)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    <Upload className="w-8 h-8 text-gray-500 mx-auto mb-3 group-hover:text-gold-500 transition-colors" />
                    <p className="text-gray-400 font-medium">{paymentScreenshot ? paymentScreenshot.name : "Drag & drop or click to upload"}</p>
                    <p className="text-xs text-gray-500 mt-1">JPEG, PNG up to 5MB</p>
                  </div>
                </div>
              </>
            )}

            {role === "coach" && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Sport Category</label>
                    <input required type="text" value={formData.sport} onChange={e => setFormData({...formData, sport: e.target.value})} className="w-full bg-black-900 border border-white/10 p-3.5 rounded-xl text-white outline-none focus:border-gold-500 focus:bg-white/5 transition-all" placeholder="e.g. Football" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Operating Location</label>
                    <input required type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full bg-black-900 border border-white/10 p-3.5 rounded-xl text-white outline-none focus:border-gold-500 focus:bg-white/5 transition-all" placeholder="e.g. Navi Mumbai" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Professional Experience</label>
                  <textarea required rows={3} value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})} className="w-full bg-black-900 border border-white/10 p-3.5 rounded-xl text-white outline-none focus:border-gold-500 focus:bg-white/5 transition-all" placeholder="E.g. 5 Years Coaching at State Level..."></textarea>
                </div>
              </>
            )}

            <button disabled={status === "submitting"} type="submit" className="w-full bg-gold-500 hover:bg-gold-400 text-black-900 font-bold py-4 rounded-xl transition-all shadow-lg glow-gold-hover flex items-center justify-center gap-2">
              {status === "submitting" ? (
                 <span className="w-6 h-6 border-4 border-black-900/30 border-t-black-900 rounded-full animate-spin"></span>
              ) : (
                role === "player" ? "Submit Player Application" : "Submit Coach Application"
              )}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-8">
            Already registered? <Link href="/login" className="text-gold-500 hover:underline">Log in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
