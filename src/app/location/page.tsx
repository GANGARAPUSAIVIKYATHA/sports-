"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, MapPin, Navigation, ChevronRight, Trophy } from "lucide-react";

export default function LocationSelection() {
  const [searchQuery, setSearchQuery] = useState("");

  const recentLocations = [
    { city: "Mumbai", area: "Andheri West" },
    { city: "Delhi", area: "Connaught Place" },
    { city: "Bangalore", area: "Koramangala" },
  ];

  const popularCities = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Pune", "Chennai", "Kolkata", "Ahmedabad"];

  return (
    <div className="min-h-screen bg-black-900 pt-24 pb-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-4 bg-gold-500/10 rounded-full mb-4">
            <MapPin className="w-10 h-10 text-gold-500" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Where are you playing?</h1>
          <p className="text-gray-400">Select your location to find nearby grounds and tournaments.</p>
        </div>

        {/* Search Input */}
        <div className="bg-black-800 border border-white/10 rounded-2xl p-2 mb-8 flex items-center focus-within:border-gold-500 transition-colors shadow-lg">
          <div className="pl-4 pr-2">
            <Search className="w-6 h-6 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search for your city, town or area..."
            className="flex-grow bg-transparent border-none text-white outline-none py-4 text-lg placeholder:text-gray-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="bg-gold-500 text-black-900 px-6 py-3 rounded-xl font-bold transition-transform hover:scale-105 active:scale-95">
              Search
            </button>
          )}
        </div>

        {/* Current Location Option */}
        <button className="w-full bg-black-800 border border-white/10 hover:border-gold-500/50 p-6 rounded-2xl flex items-center mb-10 transition-all group">
          <div className="p-3 bg-gold-500/10 text-gold-500 rounded-full mr-4 group-hover:bg-gold-500 group-hover:text-black-900 transition-colors">
            <Navigation className="w-6 h-6" />
          </div>
          <div className="text-left">
            <h3 className="text-xl font-bold text-white group-hover:text-gold-400 transition-colors">Use current location</h3>
            <p className="text-gray-400 text-sm">Enable GPS to find nearest grounds automatically</p>
          </div>
          <ChevronRight className="w-6 h-6 text-gray-500 ml-auto group-hover:text-gold-500" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Recent Locations */}
          <div>
            <h3 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-4">Recent Locations</h3>
            <div className="space-y-3">
              {recentLocations.map((loc, idx) => (
                <Link key={idx} href="/" className="bg-black-800 border border-white/5 hover:border-gold-500/30 p-4 rounded-xl flex items-center transition-colors">
                  <MapPin className="w-5 h-5 text-gray-500 mr-3" />
                  <div>
                    <h4 className="text-white font-medium">{loc.area}</h4>
                    <span className="text-gray-500 text-xs">{loc.city}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Popular Cities */}
          <div>
            <h3 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-4">Popular Cities</h3>
            <div className="flex flex-wrap gap-3">
              {popularCities.map((city, idx) => (
                <Link key={idx} href="/" className="bg-black-800 border border-white/5 hover:border-gold-500 hover:text-gold-400 text-gray-300 px-4 py-2 rounded-full text-sm transition-colors">
                  {city}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
