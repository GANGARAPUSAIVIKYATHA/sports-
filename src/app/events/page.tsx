"use client";

import { useState, useEffect } from "react";
import { Search, Calendar, MapPin, Trophy, Users, PlusCircle } from "lucide-react";

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [role, setRole] = useState("");
  const [adding, setAdding] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: "", date: "", sport: "", location: "", prize: "", teamSize: "" });

  useEffect(() => {
    setRole(localStorage.getItem("userRole") || "");
    const locals = JSON.parse(localStorage.getItem("sh_events") || "[]");
    setEvents(locals);
  }, []);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const locals = JSON.parse(localStorage.getItem("sh_events") || "[]");
    const created = { id: Date.now(), ...newEvent };
    const updated = [...locals, created];
    localStorage.setItem("sh_events", JSON.stringify(updated));
    setEvents(updated);
    setNewEvent({ title: "", date: "", sport: "", location: "", prize: "", teamSize: "" });
    setAdding(false);
  };

  return (
    <div className="min-h-screen bg-black-900 pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 uppercase tracking-tight">
              Tournaments <span className="text-gold-500">& Events</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl">
              Compete in local tournaments, showcase your skills, and win exciting prizes.
            </p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search events..." 
                className="w-full bg-black-800 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-gold-500 transition-colors"
              />
            </div>
            
            {role && (
               <button onClick={() => setAdding(!adding)} className="bg-gold-500 hover:bg-gold-400 text-black-900 px-4 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 whitespace-nowrap glow-gold-hover">
                 <PlusCircle className="w-5 h-5"/> Host Event
               </button>
            )}
          </div>
        </div>

        {adding && role && (
           <form onSubmit={handleCreate} className="bg-black-800 border border-white/10 p-6 rounded-2xl mb-8 flex flex-col md:flex-row gap-4 flex-wrap items-end animate-fade-in-up">
              <div className="flex-1 min-w-[200px]">
                <label className="block text-sm text-gray-400 mb-1">Tournament Title</label>
                <input required type="text" value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} className="w-full bg-black-900 border border-white/10 p-2 rounded text-white outline-none focus:border-gold-500" />
              </div>
              <div className="flex-1 min-w-[150px]">
                <label className="block text-sm text-gray-400 mb-1">Sport</label>
                <input required type="text" value={newEvent.sport} onChange={e => setNewEvent({...newEvent, sport: e.target.value})} className="w-full bg-black-900 border border-white/10 p-2 rounded text-white outline-none focus:border-gold-500" placeholder="e.g. Cricket" />
              </div>
              <div className="flex-1 min-w-[140px]">
                <label className="block text-sm text-gray-400 mb-1">Date</label>
                <input required type="date" value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} className="w-full bg-black-900 border border-white/10 p-2 rounded text-white outline-none focus:border-gold-500" />
              </div>
              <div className="flex-1 min-w-[150px]">
                <label className="block text-sm text-gray-400 mb-1">Location</label>
                <input required type="text" value={newEvent.location} onChange={e => setNewEvent({...newEvent, location: e.target.value})} className="w-full bg-black-900 border border-white/10 p-2 rounded text-white outline-none focus:border-gold-500" />
              </div>
              <div className="w-24">
                <label className="block text-sm text-gray-400 mb-1">Prize (₹)</label>
                <input required type="number" value={newEvent.prize} onChange={e => setNewEvent({...newEvent, prize: e.target.value})} className="w-full bg-black-900 border border-white/10 p-2 rounded text-white outline-none focus:border-gold-500" />
              </div>
               <div className="w-24">
                <label className="block text-sm text-gray-400 mb-1">Team Size</label>
                <input required type="number" value={newEvent.teamSize} onChange={e => setNewEvent({...newEvent, teamSize: e.target.value})} className="w-full bg-black-900 border border-white/10 p-2 rounded text-white outline-none focus:border-gold-500" />
              </div>
              <button type="submit" className="bg-green-500 text-black px-6 py-2 rounded font-bold h-10 hover:bg-green-400">Post</button>
              <button type="button" onClick={() => setAdding(false)} className="text-gray-500 hover:text-white h-10 px-4">Cancel</button>
           </form>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {events.length === 0 ? (
            <div className="col-span-full py-20 text-center text-gray-500 bg-black-800 rounded-xl border border-white/10">
               No events hosted yet. Log in to create your own sporting tournament!
             </div>
          ) : events.map((event) => (
            <div key={event.id} className="bg-black-800 border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 hover:border-gold-500/50 transition-colors group">
              <div className="md:w-1/3 shrink-0 flex flex-col justify-center items-center bg-black-900 rounded-xl p-4 border border-white/5 relative overflow-hidden">
                <div className="absolute -right-4 -bottom-4 opacity-5">
                  <Trophy className="w-32 h-32" />
                </div>
                <span className="text-gold-500 font-bold mb-1 text-sm uppercase tracking-wider">{event.sport}</span>
                <span className="text-3xl font-black text-white">{new Date(event.date || Date.now()).getDate()}</span>
                <span className="text-gray-500 uppercase">{new Date(event.date || Date.now()).toLocaleString('default', { month: 'short' })}</span>
              </div>
              
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-gold-500 transition-colors">{event.title}</h3>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <MapPin className="w-4 h-4 text-gray-500" /> {event.location}
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Trophy className="w-4 h-4 text-gold-500" /> ₹{event.prize} Prize Pool
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                     <Users className="w-4 h-4 text-gray-500" /> {event.teamSize}v{event.teamSize} Teams
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <button onClick={() => alert("Registration pending portal implementation.")} className="bg-gold-500 text-black-900 hover:bg-gold-400 px-6 py-2.5 rounded-lg font-bold text-sm transition-all shadow-lg">
                    Register Team
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
