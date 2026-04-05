"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Calendar, Trophy, MapPin, Users } from "lucide-react";

export default function Home() {
  const categories = [
    { name: "Cricket", icon: Trophy, bg: "bg-blue-900/50" },
    { name: "Football", icon: Users, bg: "bg-green-900/50" },
    { name: "Kabaddi", icon: MapPin, bg: "bg-orange-900/50" },
    { name: "Volleyball", icon: Calendar, bg: "bg-purple-900/50" },
  ];

  const featuredEvents = [
    {
      id: 1,
      name: "Premier Cricket League",
      sport: "Cricket",
      date: "Oct 15 - Oct 20",
      location: "City Central Stadium",
      image: "/images/cricket.png",
      spots: "8 Teams"
    },
    {
      id: 2,
      name: "Midnight Football Tourney",
      sport: "Football",
      date: "Nov 5 - Nov 7",
      location: "Trident Turf",
      image: "/images/turf.png",
      spots: "16 Teams"
    },
    {
      id: 3,
      name: "Community Kabaddi Championship",
      sport: "Kabaddi",
      date: "Dec 10 - Dec 12",
      location: "Downtown Arena",
      image: "/images/news.png",
      spots: "Open"
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.png"
            alt="Sports Action"
            fill
            className="object-cover"
            priority
          />
          {/* Dark Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-black-900/70 via-black-900/50 to-black-900"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-extrabold text-gold-500 mb-6 tracking-tight uppercase"
          >
            Unleash Your Game
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-3xl text-gray-200 mb-10 max-w-3xl mx-auto"
          >
            Find grounds, join tournaments, and compete locally
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link 
              href="/grounds" 
              className="bg-gold-500 hover:bg-gold-400 text-black-900 px-8 py-4 rounded-full font-bold text-lg transition-all glow-gold flex items-center justify-center gap-2"
            >
              Explore Now <ChevronRight className="w-5 h-5" />
            </Link>
            <Link 
              href="/register" 
              className="bg-black-800 border-2 border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black-900 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2"
            >
              Register
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 bg-black-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Sports <span className="text-gold-500">Categories</span></h2>
              <p className="text-gray-400">Discover activities and events by sport</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className={`${cat.bg} border border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:glow-gold hover:border-gold-500/50`}
              >
                <div className="p-4 bg-black-900/50 rounded-full mb-4">
                  <cat.icon className="w-10 h-10 text-gold-400" />
                </div>
                <h3 className="text-xl font-bold text-white">{cat.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-black-800/50 transform -skew-y-2 z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Featured <span className="text-gold-500">Events</span></h2>
              <p className="text-gray-400">Top tournaments happening near you</p>
            </div>
            <Link href="/events" className="hidden md:flex items-center gap-1 text-gold-500 hover:text-gold-400 font-medium">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <div key={event.id} className="bg-black-800 border border-white/10 rounded-2xl overflow-hidden group hover:border-gold-500/50 transition-colors">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image 
                    src={event.image} 
                    alt={event.name} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 left-4 bg-black-900/80 backdrop-blur-sm px-3 py-1 rounded-full border border-gold-500/30 text-gold-500 text-xs font-bold uppercase">
                    {event.sport}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-gold-400 transition-colors">{event.name}</h3>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center text-gray-400 text-sm">
                      <Calendar className="w-4 h-4 mr-2 text-gold-500" /> {event.date}
                    </div>
                    <div className="flex items-center text-gray-400 text-sm">
                      <MapPin className="w-4 h-4 mr-2 text-gold-500" /> {event.location}
                    </div>
                    <div className="flex items-center text-gray-400 text-sm">
                      <Users className="w-4 h-4 mr-2 text-gold-500" /> {event.spots} limit
                    </div>
                  </div>
                  <Link href={`/events/${event.id}`} className="block w-full text-center bg-white/5 hover:bg-gold-500 hover:text-black-900 text-gold-500 py-3 rounded-xl font-bold transition-all">
                    Register Team
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <Link href="/events" className="md:hidden mt-8 flex items-center justify-center gap-1 text-gold-500 hover:text-gold-400 font-medium">
            View All Events <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Quick Access CTA */}
      <section className="py-24 px-4 bg-black-900 relative">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-black-800 to-black-900 border border-gold-500/20 rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl rounded-full"></div>
          
          <h2 className="text-4xl font-bold text-white mb-6 relative z-10">Ready to conquer the field?</h2>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto relative z-10 text-lg">
            Join thousands of local athletes. Rank up on our leaderboards, book premium turfs, and make every match count.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
            <Link href="/grounds" className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2">
              Book a Turf
            </Link>
            <Link href="/ranking" className="bg-gold-500 hover:bg-gold-400 text-black-900 px-8 py-4 rounded-xl font-bold transition-all glow-gold flex items-center justify-center gap-2">
              <Trophy className="w-5 h-5" /> View Leaderboard
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
