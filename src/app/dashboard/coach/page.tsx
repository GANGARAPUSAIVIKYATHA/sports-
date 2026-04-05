"use client";

import { useState, useEffect } from "react";
import { Users, Edit2, Eye, Image as ImageIcon, MessageSquare } from "lucide-react";

export default function CoachDashboard() {
  const [email, setEmail] = useState("");
  const [players, setPlayers] = useState<any[]>([]);

  const [scoringPlayer, setScoringPlayer] = useState<number | null>(null);
  const [newScore, setNewScore] = useState("");
  
  const [viewPlayer, setViewPlayer] = useState<any | null>(null);
  
  const [updateMsg, setUpdateMsg] = useState("");
  const [savedUpdate, setSavedUpdate] = useState("");

  useEffect(() => {
    const userEmail = localStorage.getItem("userEmail") || "";
    setEmail(userEmail);
    fetchData(userEmail);
  }, []);

  const fetchData = (coachIdentifier: string) => {
    const allPlayers = JSON.parse(localStorage.getItem("sh_players") || "[]");
    const myPlayers = allPlayers.filter((p: any) => p.coachEmail === coachIdentifier);
    setPlayers(myPlayers);
    
    // Fetch pre-existing update if any
    const updates = JSON.parse(localStorage.getItem("sh_coach_updates") || "{}");
    if (updates[coachIdentifier]) {
      setSavedUpdate(updates[coachIdentifier]);
      setUpdateMsg(updates[coachIdentifier]);
    }
  };

  const syncToDB = (updatedPlayers: any[]) => {
    setPlayers(updatedPlayers);
    const allPlayers = JSON.parse(localStorage.getItem("sh_players") || "[]");
    
    const finalDB = allPlayers.map((p: any) => {
      const match = updatedPlayers.find(up => up.id === p.id);
      return match ? match : p;
    });
    
    localStorage.setItem("sh_players", JSON.stringify(finalDB));
  };

  const handleApprove = (id: number) => {
    const updated = players.map(p => p.id === id ? { ...p, status: "approved" } : p);
    syncToDB(updated);
  };

  const handleReject = (id: number) => {
    // Delete from my array and globally
    const updated = players.filter(p => p.id !== id);
    syncToDB(updated);
    
    // Globally purge
    const all = JSON.parse(localStorage.getItem("sh_players") || "[]");
    localStorage.setItem("sh_players", JSON.stringify(all.filter((p: any) => p.id !== id)));
  };

  const handleAssignScore = (id: number) => {
    const updated = players.map(p => p.id === id ? { ...p, score: parseInt(newScore) } : p);
    syncToDB(updated);
    setScoringPlayer(null);
    setNewScore("");
  };

  const saveUpdateMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const updates = JSON.parse(localStorage.getItem("sh_coach_updates") || "{}");
    updates[email] = updateMsg;
    localStorage.setItem("sh_coach_updates", JSON.stringify(updates));
    setSavedUpdate(updateMsg);
    alert("Team Announcement broadcasted to all your assigned players!");
  };

  const approvedPlayers = players.filter(p => p.status === "approved");
  const pendingPlayers = players.filter(p => p.status === "pending");

  return (
    <div className="min-h-screen bg-black-900 pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">
          Coach <span className="text-gold-500">Dashboard</span>
        </h1>
        <p className="text-gray-400 mb-8 inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-lg">
          Logged in as Head Coach: <strong className="text-white">{email}</strong>
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            {/* Pending Verifications */}
            {pendingPlayers.length > 0 && (
              <div className="bg-black-800 border-2 border-gold-500/30 rounded-2xl overflow-hidden shadow-[0_0_15px_rgba(234,179,8,0.1)]">
                <div className="p-6 border-b border-white/10 flex justify-between items-center bg-gold-500/5">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                     Pending Player Approvals
                  </h2>
                </div>
                
                <div className="p-4 space-y-4">
                   {pendingPlayers.map(player => (
                     <div key={player.id} className="bg-black-900 border border-white/10 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                             <div className="font-bold text-lg text-white">{player.name}</div>
                             <span className="bg-red-500/20 text-red-500 px-2 rounded text-xs font-bold uppercase tracking-wide">Needs Verification</span>
                          </div>
                          <div className="text-gray-500 text-sm">Age: {player.age} • Location: {player.location}</div>
                          <div className="text-sm mt-2 text-gray-400 flex items-center gap-2">
                             <ImageIcon className="w-4 h-4 text-gray-500" /> Payment uploaded: <span className="text-gold-500 italic cursor-pointer hover:underline" onClick={() => alert("Simulation: Viewing uploaded screenshot popup")}>{player.paymentProof || "None attached"}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                           <button onClick={() => handleApprove(player.id)} className="bg-green-500 text-black-900 px-4 py-2 hover:bg-green-400 rounded-lg font-bold shadow-lg">Verify & Accept</button>
                           <button onClick={() => handleReject(player.id)} className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white px-3 py-2 rounded-lg font-bold border border-red-500/20">Decline</button>
                        </div>
                     </div>
                   ))}
                </div>
              </div>
            )}

            {/* Main Roster Panel */}
            <div className="bg-black-800 border border-white/10 rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-white/10 flex justify-between items-center">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-gold-500" /> Active Player Roster
                </h2>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-black-900/50">
                    <tr>
                      <th className="px-6 py-4 text-gray-400">Player</th>
                      <th className="px-6 py-4 text-gray-400 text-center">Evaluated Score</th>
                      <th className="px-6 py-4 text-gray-400 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {approvedPlayers.length === 0 ? (
                      <tr><td colSpan={3} className="text-center py-8 text-gray-500">Your approved active roster is empty.</td></tr>
                    ) : approvedPlayers.map(player => (
                      <tr key={player.id} className="hover:bg-white/5">
                        <td className="px-6 py-4">
                          <div className="font-bold text-white">{player.name}</div>
                          <div className="text-gray-500 text-xs">Email: {player.email}</div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="text-gold-500 font-bold text-xl">{player.score}</span>
                          <span className="text-gray-500 text-xs"> / 100</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          {scoringPlayer === player.id ? (
                            <div className="flex justify-end items-center gap-2">
                              <input 
                                type="number" min="0" max="100" 
                                className="w-16 bg-black-900 border border-white/10 text-white rounded p-1 text-center" 
                                placeholder="Score"
                                value={newScore} onChange={e => setNewScore(e.target.value)}
                              />
                              <button onClick={() => handleAssignScore(player.id)} className="bg-gold-500 text-black-900 px-3 py-1 rounded font-bold text-sm">Save</button>
                              <button onClick={() => setScoringPlayer(null)} className="text-gray-400 text-sm ml-2 hover:text-white">Cancel</button>
                            </div>
                          ) : (
                            <div className="flex justify-end gap-3">
                              <button onClick={() => setViewPlayer(player)} className="text-sm bg-black-900 border border-white/10 p-2 rounded-lg text-gray-300 hover:text-white hover:border-white/30 transition-colors">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button onClick={() => setScoringPlayer(player.id)} className="text-sm bg-black-900 border border-white/10 px-3 py-2 rounded-lg text-gray-300 hover:text-gold-500 transition-colors flex items-center gap-1">
                                <Edit2 className="w-4 h-4" /> Score
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {/* Team Announcement Setup */}
            <div className="bg-black-800 border border-white/10 rounded-2xl p-6 self-start relative overflow-hidden">
              <MessageSquare className="absolute -right-4 -top-4 w-24 h-24 text-white/5" />
              <h2 className="text-xl font-bold text-white mb-4 relative z-10 flex items-center gap-2">
                Broadcast Announcement
              </h2>
              <p className="text-gray-400 text-sm mb-4">Post an update that will appear instantly on all your players' dashboard screens.</p>
              
              <form onSubmit={saveUpdateMessage} className="space-y-4 relative z-10">
                <textarea 
                  required rows={4}
                  value={updateMsg} 
                  onChange={e => setUpdateMsg(e.target.value)} 
                  className="w-full bg-black-900 border border-white/10 p-3 rounded-xl text-white outline-none focus:border-gold-500 placeholder-gray-600" 
                  placeholder="E.g. Practice tomorrow at 6 PM sharp at turf field 2!"
                />
                <button type="submit" className="w-full bg-white hover:bg-gray-200 text-black-900 font-bold py-3 rounded-xl transition-colors shadow-lg">
                  Deploy Update
                </button>
              </form>
              
              {savedUpdate && (
                <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-green-500 text-sm">
                  <strong>Currently Broadcasting:</strong> "{savedUpdate}"
                </div>
              )}
            </div>

            {/* View Player Card Modal/Section */}
            {viewPlayer && (
              <div className="bg-black-800 border border-gold-500/50 shadow-[0_0_20px_rgba(234,179,8,0.15)] rounded-2xl p-6 relative">
                <button onClick={() => setViewPlayer(null)} className="absolute top-4 right-4 text-gray-500 hover:text-white">✕</button>
                <div className="flex flex-col items-center border-b border-white/10 pb-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-tr from-gold-600 to-gold-400 rounded-full flex items-center justify-center p-0.5 mb-3">
                     <div className="w-full h-full bg-black-900 rounded-full flex items-center justify-center text-gold-500 font-bold text-xl">
                       {viewPlayer.name.charAt(0)}
                     </div>
                  </div>
                  <h3 className="text-xl font-bold text-white">{viewPlayer.name}</h3>
                  <span className="text-sm text-gray-500">{viewPlayer.email}</span>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between"><span className="text-gray-400 text-sm">Age</span> <span className="text-white font-medium">{viewPlayer.age}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400 text-sm">Location</span> <span className="text-white font-medium">{viewPlayer.location}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400 text-sm">Sport</span> <span className="text-white font-medium">{viewPlayer.sport}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400 text-sm">Status</span> <span className="text-green-500 font-medium">{viewPlayer.status}</span></div>
                  <div className="flex justify-between items-center"><span className="text-gray-400 text-sm">Coach Score</span> <span className="text-gold-500 font-black text-2xl">{viewPlayer.score}</span></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
