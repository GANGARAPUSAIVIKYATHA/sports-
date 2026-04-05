"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Trophy } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Grounds", href: "/grounds" },
    { name: "Events", href: "/events" },
    { name: "Live Score", href: "/scoreboard" },
    { name: "Rankings", href: "/ranking" },
    { name: "News", href: "/news" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-black-900/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-gold-500 rounded-lg group-hover:glow-gold transition-all duration-300">
                <Trophy className="w-6 h-6 text-black-900" />
              </div>
              <span className="text-2xl font-bold text-white tracking-widest uppercase flex items-center">
                Trident <span className="text-gold-500 ml-1">Sports</span>
              </span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-gold-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex gap-4 items-center pl-4 border-l border-white/10">
                <Link href="/location" className="text-sm font-medium text-gray-300 hover:text-gold-400 flex items-center gap-1">
                  📍 Location
                </Link>
                <Link
                  href="/login"
                  className="bg-gold-500 text-black-900 hover:bg-gold-400 px-5 py-2 rounded-full font-bold text-sm transition-all glow-gold-hover"
                >
                  Login
                </Link>
              </div>
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-black-800 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-white/10 bg-black-900"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-gold-400 block px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/location"
                className="text-gray-300 hover:text-gold-400 block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                📍 Select Location
              </Link>
              <Link
                href="/login"
                className="w-full text-center block mt-4 bg-gold-500 text-black-900 hover:bg-gold-400 px-5 py-3 rounded-md font-bold text-base transition-all"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
