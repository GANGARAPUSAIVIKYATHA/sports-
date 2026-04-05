"use client";

import { User, Calendar, MapPin, Trophy, Edit } from "lucide-react";
import Image from "next/image";

export default function UserDashboard() {
  return (
    <div className="min-h-screen bg-black-900 pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-8 tracking-tight">
          Welcome back, <span className="text-transparent bg-clip-text bg-gold-gradient">Arjun Kumar</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-black-800 border border-white/10 rounded-2xl p-6 shadow-xl sticky top-28">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-gradient-to-tr from-gold-600 to-gold-400 rounded-full mb-4 flex items-center justify-center p-1">
                  <div className="w-full h-full bg-black-800 rounded-full flex items-center justify-center border-2 border-black-900 overflow-hidden">
                    <User className="w-12 h-12 text-gray-400" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">Arjun Kumar</h2>
                <p className="text-gold-500 text-sm font-bold mb-4 uppercase tracking-wider">Trident Knights • Cricket</p>
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-6 pb-6 border-b border-white/10 w-full justify-center">
                  <MapPin className="w-4 h-4" /> Mumbai, Andheri West
                </div>
                
                <div className="w-full flex justify-between bg-black-900 rounded-xl p-4 mb-6 border border-white/5">
                  <div className="text-center">
                    <div className="text-gray-400 text-xs uppercase mb-1">Rank</div>
                    <div className="text-xl font-bold text-white">#1</div>
                  </div>
                  <div className="w-px bg-white/10"></div>
                  <div className="text-center">
                    <div className="text-gray-400 text-xs uppercase mb-1">Points</div>
                    <div className="text-xl font-bold text-gold-500">2,450</div>
                  </div>
                  <div className="w-px bg-white/10"></div>
                  <div className="text-center">
                    <div className="text-gray-400 text-xs uppercase mb-1">Matches</div>
                    <div className="text-xl font-bold text-white">42</div>
                  </div>
                </div>
                
                <button className="w-full bg-white/5 hover:bg-white/10 text-white font-medium py-3 rounded-xl transition-colors border border-white/10 flex items-center justify-center gap-2">
                  <Edit className="w-4 h-4" /> Edit Profile
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            {/* Registered Events */}
            <div className="bg-black-800 border border-white/10 rounded-2xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-gold-500" /> Registered Events
                </h3>
              </div>
              
              <div className="space-y-4">
                <div className="bg-black-900 border border-gold-500/30 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4">
                  <div className="relative w-full sm:w-24 h-24 sm:h-20 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src="/images/cricket.png" alt="Cricket" fill className="object-cover" />
                  </div>
                  <div className="flex-grow text-center sm:text-left w-full">
                    <div className="bg-gold-500/10 text-gold-500 text-[10px] font-bold px-2 py-1 rounded w-fit mb-1 inline-block">UPCOMING</div>
                    <h4 className="font-bold text-white">Premier Cricket League 2026</h4>
                    <p className="text-gray-400 text-sm flex items-center gap-1 mt-1 justify-center sm:justify-start">
                      <Calendar className="w-3 h-3" /> Oct 15 - Oct 20
                    </p>
                  </div>
                  <div className="w-full sm:w-auto h-full">
                    <button className="w-full sm:auto bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-lg text-sm border border-white/10 font-medium">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Booked Grounds */}
            <div className="bg-black-800 border border-white/10 rounded-2xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-gold-500" /> Booked Grounds
                </h3>
              </div>
              
              <div className="space-y-4">
                <div className="bg-black-900 border border-white/10 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4 border-l-4 border-l-green-500">
                  <div className="relative w-full sm:w-24 h-24 sm:h-20 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src="/images/turf.png" alt="Turf" fill className="object-cover" />
                  </div>
                  <div className="flex-grow text-center sm:text-left w-full">
                    <div className="bg-green-500/10 text-green-500 text-[10px] font-bold px-2 py-1 rounded w-fit mb-1 inline-block">CONFIRMED</div>
                    <h4 className="font-bold text-white">Trident Master Turf</h4>
                    <p className="text-gray-400 text-sm flex items-center gap-1 mt-1 justify-center sm:justify-start">
                      <Calendar className="w-3 h-3" /> Tomorrow, 08:00 PM - 10:00 PM
                    </p>
                  </div>
                  <div className="text-center sm:text-right w-full sm:w-auto">
                    <div className="text-lg font-bold text-white">₹2,400</div>
                    <div className="text-xs text-gray-500">Fully Paid</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
