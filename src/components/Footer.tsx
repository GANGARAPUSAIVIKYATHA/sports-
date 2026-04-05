import Link from "next/link";
import { Trophy, Mail, Phone, MapPin, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black-900 border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1 border-white/10">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="p-2 bg-gold-500 rounded-lg">
                <Trophy className="w-5 h-5 text-black-900" />
              </div>
              <span className="text-xl font-bold text-white tracking-widest uppercase">
                Trident <span className="text-gold-500">Sports</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm mb-6">
              Unleash your game. Find grounds, join tournaments, and compete locally. Elevate your sports experience.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Phone className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/grounds" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Book Grounds</Link></li>
              <li><Link href="/events" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Tournaments</Link></li>
              <li><Link href="/ranking" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Leaderboard</Link></li>
              <li><Link href="/news" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Sports News</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link href="/help" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Help Center</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Contact Us</Link></li>
              <li><Link href="/terms" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">Subscribe to get updates on upcoming tournaments and offers.</p>
            <form className="flex border border-white/20 rounded-md overflow-hidden focus-within:border-gold-500 transition-colors">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-black-800 text-white px-4 py-2 w-full outline-none text-sm"
              />
              <button 
                type="submit" 
                className="bg-gold-500 hover:bg-gold-400 text-black-900 font-bold px-4 py-2 transition-colors text-sm"
              >
                Join
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Trident Sports Hub. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <Link href="/dashboard/player" className="text-gray-500 hover:text-white transition-colors">Player Portal</Link>
            <Link href="/dashboard/admin" className="text-gray-500 hover:text-white transition-colors">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
