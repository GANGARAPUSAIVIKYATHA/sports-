"use client";

import { useState, useEffect } from "react";
import { Search, MapPin, Star, Calendar, Clock, Edit2, Users } from "lucide-react";
import Link from "next/link";

export default function GroundsPage() {
  const [grounds, setGrounds] = useState<any[]>([]);
  const [role, setRole] = useState("");

  const [newGround, setNewGround] = useState({ name: "", sport: "", location: "", price: "", rating: "5.0" });
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    // Check if role is admin to show Create Ground
    setRole(localStorage.getItem("userRole") || "");
    const locals = JSON.parse(localStorage.getItem("sh_grounds") || "[]");
    setGrounds(locals);
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const locals = JSON.parse(localStorage.getItem("sh_grounds") || "[]");
    const ng = { id: Date.now(), ...newGround, available: true };
    const updated = [...locals, ng];
    localStorage.setItem("sh_grounds", JSON.stringify(updated));
    setGrounds(updated);
    setNewGround({ name: "", sport: "", location: "", price: "", rating: "5.0" });
    setAdding(false);
  };

  const handleBook = (id: number) => {
    const email = localStorage.getItem("userEmail");
    if (!email) {
      alert("Please login first to book a ground!");
      return;
    }
    const bookings = JSON.parse(localStorage.getItem("sh_bookings") || "[]");
    
    // update ground status
    const updatedGrounds = grounds.map(g => g.id === id ? { ...g, available: false } : g);
    localStorage.setItem("sh_grounds", JSON.stringify(updatedGrounds));
    setGrounds(updatedGrounds);
    
    const targetGround = grounds.find(g => g.id === id);

    localStorage.setItem("sh_bookings", JSON.stringify([...bookings, { id: Date.now(), groundId: id, name: targetGround.name, bookedBy: email }]));
    alert(`Successfully booked ${targetGround.name}!`);
  };

  return (
    <div className="min-h-screen bg-black-900 pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 uppercase tracking-tight">
              Book <span className="text-gold-500">Grounds</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl">
              Discover and book top-rated turfs and grounds creatively managed by admins.
            </p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search turfs..." 
                className="w-full bg-black-800 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-gold-500 transition-colors"
              />
            </div>
            
            {role === "admin" && (
               <button onClick={() => setAdding(!adding)} className="bg-black-800 border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black-900 px-4 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 whitespace-nowrap">
                 <Edit2 className="w-5 h-5"/> Add Turf
               </button>
            )}
          </div>
        </div>

        {adding && role === "admin" && (
           <form onSubmit={handleAdd} className="bg-black-800 border border-white/10 p-6 rounded-2xl mb-8 flex flex-col md:flex-row gap-4 flex-wrap items-end animate-fade-in-up">
              <div className="flex-1 min-w-[200px]">
                <label className="block text-sm text-gray-400 mb-1">Turf Name</label>
                <input required type="text" value={newGround.name} onChange={e => setNewGround({...newGround, name: e.target.value})} className="w-full bg-black-900 border border-white/10 p-2 rounded text-white outline-none focus:border-gold-500" />
              </div>
              <div className="flex-1 min-w-[150px]">
                <label className="block text-sm text-gray-400 mb-1">Sport Type</label>
                <input required type="text" value={newGround.sport} onChange={e => setNewGround({...newGround, sport: e.target.value})} className="w-full bg-black-900 border border-white/10 p-2 rounded text-white outline-none focus:border-gold-500" placeholder="e.g. Football" />
              </div>
              <div className="flex-1 min-w-[150px]">
                <label className="block text-sm text-gray-400 mb-1">Location</label>
                <input required type="text" value={newGround.location} onChange={e => setNewGround({...newGround, location: e.target.value})} className="w-full bg-black-900 border border-white/10 p-2 rounded text-white outline-none focus:border-gold-500" />
              </div>
              <div className="w-24">
                <label className="block text-sm text-gray-400 mb-1">Price (₹)</label>
                <input required type="number" value={newGround.price} onChange={e => setNewGround({...newGround, price: e.target.value})} className="w-full bg-black-900 border border-white/10 p-2 rounded text-white outline-none focus:border-gold-500" />
              </div>
              <button type="submit" className="bg-green-500 text-black px-6 py-2 rounded font-bold h-10 hover:bg-green-400">Save</button>
              <button type="button" onClick={() => setAdding(false)} className="text-gray-500 hover:text-white h-10 px-4">Cancel</button>
           </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {grounds.length === 0 ? (
             <div className="col-span-full py-20 text-center text-gray-500 bg-black-800 rounded-xl border border-white/10">
               No grounds created yet. Log in as an admin to add new turfs.
             </div>
          ) : grounds.map((ground) => (
            <div key={ground.id} className="bg-black-800 border border-white/10 rounded-2xl overflow-hidden group hover:border-gold-500/50 transition-all duration-300">
              <div className="h-48 bg-gradient-to-br from-black-900 to-black-800 relative">
                 <div className="absolute top-4 left-4 bg-gold-500 text-black-900 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                  {ground.sport}
                 </div>
                 <div className="absolute top-4 right-4 bg-black-900/80 backdrop-blur-sm border border-white/10 text-white font-bold text-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3 text-gold-500 fill-gold-500" />
                  {ground.rating}
                 </div>
                 {/* Visual Mock Placeholder for Grounds without Image imports */}
                 <div className="w-full h-full opacity-20 flex justify-center items-center">
                    <MapPin className="w-24 h-24 text-gold-500" />
                 </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gold-500 transition-colors">{ground.name}</h3>
                
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                  <MapPin className="w-4 h-4" />
                  {ground.location}
                </div>
                
                <div className="flex justify-between items-center pt-4 border-t border-white/10">
                  <div className="font-bold">
                    <span className="text-gold-500 text-xl">₹{ground.price}</span>
                    <span className="text-gray-500 text-sm"> / hr</span>
                  </div>
                  
                  {ground.available ? (
                    <button onClick={() => handleBook(ground.id)} className="bg-gold-500 text-black-900 hover:bg-gold-400 px-5 py-2 rounded-lg font-bold text-sm transition-all shadow-lg glow-gold-hover">
                      Book Now
                    </button>
                  ) : (
                    <button disabled className="bg-gray-800 text-gray-500 px-5 py-2 rounded-lg font-bold text-sm cursor-not-allowed">
                      Booked
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
