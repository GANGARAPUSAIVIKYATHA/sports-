"use client";

import { Trophy, TrendingUp, Medal, Activity, Edit2, Save, X, MessageSquare, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function PlayerDashboard() {
  const [email, setEmail] = useState("");
  const [playerInfo, setPlayerInfo] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ age: "", location: "" });
  
  const [coachUpdate, setCoachUpdate] = useState<string | null>(null);

  useEffect(() => {
    const userEmail = localStorage.getItem("userEmail") || "";
    setEmail(userEmail);
    fetchData(userEmail);
  }, []);

  const fetchData = (targetEmail: string) => {
    const allPlayers = JSON.parse(localStorage.getItem("sh_players") || "[]");
    const me = allPlayers.find((p: any) => p.email === targetEmail);
    if (me) {
      setPlayerInfo(me);
      setEditForm({ age: me.age.toString(), location: me.location });
      
      const updates = JSON.parse(localStorage.getItem("sh_coach_updates") || "{}");
      if (updates[me.coachEmail]) {
        setCoachUpdate(updates[me.coachEmail]);
      }
    }
  };

  const syncToDB = (updatedPlayer: any) => {
    setPlayerInfo(updatedPlayer);
    const allPlayers = JSON.parse(localStorage.getItem("sh_players") || "[]");
    const finalDB = allPlayers.map((p: any) => p.email === updatedPlayer.email ? updatedPlayer : p);
    localStorage.setItem("sh_players", JSON.stringify(finalDB));
  };

  const handleSave = () => {
    if (playerInfo) {
      const updated = { ...playerInfo, age: parseInt(editForm.age), location: editForm.location };
      syncToDB(updated);
      setIsEditing(false);
    }
  };

  // Compute Rank based on all APPROVED players
  const getRank = () => {
    if (!playerInfo || playerInfo.status === "pending") return "-";
    const allPlayers = JSON.parse(localStorage.getItem("sh_players") || "[]");
    const rankedPlayers = allPlayers.filter((p: any) => p.status === "approved").sort((a: any, b: any) => b.score - a.score);
    const index = rankedPlayers.findIndex((p: any) => p.email === playerInfo.email);
    return index !== -1 ? `#${index + 1}` : "Unranked";
  };

  const getCoachName = () => {
    if (!playerInfo) return "Unknown";
    const coaches = JSON.parse(localStorage.getItem("sh_coaches") || "[]");
    const c = coaches.find((c: any) => c.email === playerInfo.coachEmail);
    return c ? c.name : playerInfo.coachEmail;
  };

  if (!playerInfo) return (
    <div className="min-h-screen bg-black-900 pt-24 pb-20 flex justify-center items-center">
      <div className="text-gray-500">Loading your profile securely...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black-900 pt-24 pb-20 px-4 flex flex-col">
      <div className="max-w-6xl mx-auto w-full">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-8 tracking-tight">
          Player <span className="text-gold-500">Dashboard</span>
        </h1>

        {playerInfo.status === "pending" && (
           <div className="bg-amber-500/10 border border-amber-500/30 text-amber-500 p-4 rounded-xl mb-8 flex items-start gap-4">
              <AlertCircle className="w-6 h-6 shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg mb-1">Your Application is Pending!</h3>
                <p className="text-sm">We are waiting for <strong>{getCoachName()}</strong> to review your payment screenshot and officially attach you to the roster. Your scores and ranks will remain locked until verification.</p>
              </div>
           </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-black-800 border border-white/10 rounded-2xl p-6 shadow-xl sticky top-28">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-gradient-to-tr from-gold-600 to-gold-400 rounded-full mb-4 flex items-center justify-center p-1">
                  <div className="w-full h-full bg-black-800 rounded-full flex items-center justify-center border-2 border-black-900 overflow-hidden text-gold-500 font-bold text-3xl">
                    {playerInfo.name.charAt(0)}
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">{playerInfo.name}</h2>
                <p className="text-gray-400 text-sm mb-4">{email}</p>
                
                {isEditing ? (
                  <div className="w-full bg-black-900 rounded-xl p-4 mb-6 border border-gold-500/50 space-y-3 text-left">
                     <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2">
                       <span className="text-gray-400 pr-2">Age</span>
                       <input type="number" min="5" value={editForm.age} onChange={(e) => setEditForm({...editForm, age: e.target.value})} className="w-20 bg-black-800 border border-white/20 rounded p-1 text-white text-right outline-none focus:border-gold-500" />
                     </div>
                     <div className="flex justify-between items-center text-sm">
                       <span className="text-gray-400 pr-2">Location</span>
                       <input type="text" value={editForm.location} onChange={(e) => setEditForm({...editForm, location: e.target.value})} className="w-32 bg-black-800 border border-white/20 rounded p-1 text-white text-right outline-none focus:border-gold-500" />
                     </div>
                     <div className="flex gap-2 mt-4 pt-2">
                       <button onClick={handleSave} className="flex-1 bg-green-500/20 text-green-500 hover:bg-green-500 hover:text-black-900 py-1.5 rounded-lg flex items-center justify-center gap-1 transition-colors text-sm font-bold"><Save className="w-4 h-4"/> Save</button>
                       <button onClick={() => setIsEditing(false)} className="flex-1 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white py-1.5 rounded-lg flex items-center justify-center gap-1 transition-colors text-sm"><X className="w-4 h-4"/> Cancel</button>
                     </div>
                  </div>
                ) : (
                  <div className="w-full bg-black-900 rounded-xl p-4 mb-6 border border-white/5 space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">Assigned Coach</span>
                      <span className="text-white font-medium text-right line-clamp-1 max-w-[120px]">{getCoachName()}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">Primary Sport</span>
                      <span className="text-gold-500 font-medium">{playerInfo.sport}</span>
                    </div>
                     <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">Age</span>
                      <span className="text-white font-medium">{playerInfo.age}</span>
                    </div>
                     <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">Location</span>
                      <span className="text-white font-medium text-right line-clamp-1 max-w-[120px]">{playerInfo.location}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-t border-white/10 pt-2 mt-2">
                      <span className="text-gray-400">Status</span>
                      <span className={`${playerInfo.status === "approved" ? "text-green-500 bg-green-500/10" : "text-amber-500 bg-amber-500/10"} font-bold px-2 py-0.5 rounded uppercase text-xs`}>{playerInfo.status}</span>
                    </div>
                  </div>
                )}

                {!isEditing && (
                  <button onClick={() => setIsEditing(true)} className="w-full bg-white/5 hover:bg-white/10 text-white font-medium py-3 rounded-xl transition-colors border border-white/10 flex items-center justify-center gap-2">
                    <Edit2 className="w-4 h-4" /> Edit Profile
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-8">
            {/* Coach Updates Panel */}
            <div className={`border-l-4 rounded-xl p-6 shadow-xl relative overflow-hidden ${playerInfo.status === "approved" ? "bg-black-800 border-l-gold-500" : "bg-black-800/50 border-l-gray-600 opacity-50"}`}>
               <MessageSquare className="absolute -right-4 -bottom-4 w-24 h-24 text-white/5 pointer-events-none" />
               <h3 className="text-xl font-bold text-white mb-2">Notice Board from {getCoachName()}</h3>
               {playerInfo.status !== "approved" ? (
                 <p className="text-gray-500">Coach channel will unlock upon your approval.</p>
               ) : (
                 <div className="bg-black-900 border border-white/5 rounded-lg p-5 mt-4">
                    {coachUpdate ? (
                      <p className="text-gray-200 text-lg leading-relaxed font-medium">"{coachUpdate}"</p>
                    ) : (
                      <p className="text-gray-500 italic">No recent announcements from your coach.</p>
                    )}
                 </div>
               )}
            </div>

            {/* Performance Overview */}
            <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${playerInfo.status !== "approved" ? "opacity-50 grayscale pointer-events-none" : ""}`}>
              <div className="bg-gradient-to-br from-gold-500/20 to-black-800 border border-gold-500/30 rounded-2xl p-6 relative overflow-hidden">
                <Medal className="absolute -right-4 -bottom-4 w-24 h-24 text-gold-500/10" />
                <div className="flex items-center gap-3 mb-2">
                  <Trophy className="w-6 h-6 text-gold-500" />
                  <h3 className="text-gray-300 font-bold">Current Ranking</h3>
                </div>
                <div className="text-4xl font-black text-white flex items-end gap-2 relative z-10">
                  {getRank()} <span className="text-sm font-normal text-gold-500 mb-1">Globally</span>
                </div>
                <Link href="/ranking" className="text-gold-500 text-sm hover:underline mt-4 inline-block relative z-10">View Leaderboard →</Link>
              </div>

              <div className="bg-black-800 border border-[#C0C0C0]/20 rounded-2xl p-6 relative overflow-hidden">
                <Activity className="absolute -right-4 -bottom-4 w-24 h-24 text-white/5" />
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-6 h-6 text-[#C0C0C0]" />
                  <h3 className="text-gray-300 font-bold">Coach Evaluated Score</h3>
                </div>
                <div className="text-4xl font-black text-white flex items-end gap-2 relative z-10">
                  {playerInfo.score} <span className="text-sm font-normal text-gray-500 mb-1">/ 100</span>
                </div>
                <div className="text-gray-400 text-sm mt-4 relative z-10">Scale out of 100</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
