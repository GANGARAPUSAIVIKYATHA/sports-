"use client";

import { useState, useEffect } from "react";
import { Activity, Clock, Shield, Filter, PlusSquare } from "lucide-react";

export default function ScoreboardPage() {
  const [filter, setFilter] = useState("all");
  const [matches, setMatches] = useState<any[]>([]);
  const [role, setRole] = useState("");
  
  const [adding, setAdding] = useState(false);
  const [newMatch, setNewMatch] = useState({ home: "", away: "", homeScore: "", awayScore: "", time: "", status: "live" });

  useEffect(() => {
    setRole(localStorage.getItem("userRole") || "");
    const locals = JSON.parse(localStorage.getItem("sh_matches") || "[]");
    setMatches(locals);
  }, []);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const locals = JSON.parse(localStorage.getItem("sh_matches") || "[]");
    const created = { id: Date.now(), ...newMatch };
    const updated = [created, ...locals];
    localStorage.setItem("sh_matches", JSON.stringify(updated));
    setMatches(updated);
    setNewMatch({ home: "", away: "", homeScore: "", awayScore: "", time: "", status: "live" });
    setAdding(false);
  };

  const filteredMatches = matches.filter(match => {
    if (filter === "all") return true;
    return match.status === filter;
  });

  return (
    <div className="min-h-screen bg-black-900 pt-32 pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="text-center md:text-left text-white">
            <h1 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight mb-2">Live Scores</h1>
            <p className="text-gray-400">Real-time match updates added by our coaches.</p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto items-center justify-between">
            <div className="flex bg-black-800 p-1 rounded-xl border border-white/10">
              <button 
                onClick={() => setFilter("all")}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === "all" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"}`}
              >
                All
              </button>
              <button 
                onClick={() => setFilter("live")}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${filter === "live" ? "bg-red-500/20 text-red-500" : "text-gray-400 hover:text-white"}`}
              >
                <div className={`w-2 h-2 rounded-full bg-red-500 ${filter === "live" ? "animate-pulse" : ""}`}></div>
                Live
              </button>
              <button 
                onClick={() => setFilter("finished")}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === "finished" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"}`}
              >
                Finished
              </button>
            </div>

            {(role === "coach" || role === "admin") && (
              <button onClick={() => setAdding(!adding)} className="bg-gold-500 hover:bg-gold-400 text-black-900 px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1 shadow-lg">
                 <PlusSquare className="w-5 h-5"/> Score
              </button>
            )}
          </div>
        </div>

        {adding && (role === "coach" || role === "admin") && (
           <form onSubmit={handleCreate} className="bg-black-800 border border-gold-500/30 p-6 rounded-2xl mb-8 flex flex-col gap-4 animate-fade-in-up">
               <h3 className="text-white font-bold mb-2">Add Match Box Score</h3>
               <div className="grid grid-cols-2 gap-4">
                 <div className="bg-black-900 border border-white/5 p-4 rounded-xl flex items-center gap-3">
                   <div className="flex-1">
                     <label className="text-xs text-gray-400">Team 1</label>
                     <input required placeholder="Team Name" value={newMatch.home} onChange={e => setNewMatch({...newMatch, home: e.target.value})} className="w-full bg-transparent text-white border-b border-white/20 p-1 outline-none focus:border-gold-500 font-bold" />
                   </div>
                   <div className="w-16">
                     <label className="text-xs text-gray-400">Score</label>
                     <input required type="number" value={newMatch.homeScore} onChange={e => setNewMatch({...newMatch, homeScore: e.target.value})} className="w-full bg-transparent text-gold-500 border-b border-white/20 p-1 outline-none text-xl font-black text-center" />
                   </div>
                 </div>
                 <div className="bg-black-900 border border-white/5 p-4 rounded-xl flex items-center gap-3">
                   <div className="w-16">
                     <label className="text-xs text-gray-400">Score</label>
                     <input required type="number" value={newMatch.awayScore} onChange={e => setNewMatch({...newMatch, awayScore: e.target.value})} className="w-full bg-transparent text-gold-500 border-b border-white/20 p-1 outline-none text-xl font-black text-center" />
                   </div>
                   <div className="flex-1">
                     <label className="text-xs text-gray-400">Team 2</label>
                     <input required placeholder="Team Name" value={newMatch.away} onChange={e => setNewMatch({...newMatch, away: e.target.value})} className="w-full bg-transparent text-white border-b border-white/20 p-1 outline-none focus:border-gold-500 font-bold text-right" />
                   </div>
                 </div>
               </div>
               
               <div className="flex gap-4 items-end mt-2">
                 <div className="w-32">
                   <label className="block text-sm text-gray-400 mb-1">Time Elapsed</label>
                   <input required type="text" placeholder="e.g. 45'" value={newMatch.time} onChange={e => setNewMatch({...newMatch, time: e.target.value})} className="w-full bg-black-900 border border-white/10 p-2 rounded text-white outline-none focus:border-gold-500" />
                 </div>
                 <div className="w-32">
                   <label className="block text-sm text-gray-400 mb-1">Status</label>
                   <select value={newMatch.status} onChange={e => setNewMatch({...newMatch, status: e.target.value})} className="w-full bg-black-900 border border-white/10 p-2 rounded text-white outline-none focus:border-gold-500">
                     <option value="live">Live</option>
                     <option value="finished">Finished</option>
                   </select>
                 </div>
                 <button type="submit" className="bg-green-500 text-black-900 px-8 py-2 rounded font-bold h-[42px] hover:bg-green-400">Save Match</button>
                 <button type="button" onClick={() => setAdding(false)} className="text-gray-500 hover:text-white px-4 h-[42px]">Cancel</button>
               </div>
           </form>
        )}

        <div className="space-y-4">
          {filteredMatches.length === 0 ? (
             <div className="py-20 text-center text-gray-500 bg-black-800 rounded-xl border border-white/10 flex flex-col items-center">
               <Activity className="w-10 h-10 text-gray-600 mb-4" />
               <p>No matches generated yet. Coaches can log scores here.</p>
             </div>
          ) : filteredMatches.map((match) => (
            <div key={match.id} className="bg-black-800 border border-white/10 rounded-2xl p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-white/20 transition-colors">
              <div className="flex-1 flex items-center justify-end gap-4 w-full">
                <span className="text-xl font-bold text-white text-right">{match.home}</span>
                <Shield className="w-10 h-10 text-gray-600 shrink-0" />
              </div>
              
              <div className="flex flex-col items-center shrink-0 w-32">
                <div className="bg-black-900 px-6 py-3 rounded-xl border border-white/5 shadow-inner mb-2 flex gap-4 text-3xl font-black font-mono">
                  <span className={`${match.homeScore > match.awayScore ? 'text-gold-500' : 'text-white'}`}>{match.homeScore}</span>
                  <span className="text-gray-600">-</span>
                  <span className={`${match.awayScore > match.homeScore ? 'text-gold-500' : 'text-white'}`}>{match.awayScore}</span>
                </div>
                {match.status === "live" ? (
                  <div className="flex items-center gap-1 text-red-500 text-xs font-bold bg-red-500/10 px-2 py-1 rounded">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                    {match.time}
                  </div>
                ) : (
                  <div className="flex items-center gap-1 text-gray-500 text-xs font-bold">
                    <Clock className="w-3 h-3" /> FT
                  </div>
                )}
              </div>

              <div className="flex-1 flex items-center justify-start gap-4 w-full">
                <Shield className="w-10 h-10 text-gray-600 shrink-0" />
                <span className="text-xl font-bold text-white">{match.away}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
