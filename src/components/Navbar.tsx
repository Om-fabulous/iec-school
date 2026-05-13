"use client";

import { useState, useEffect } from "react";
import { Menu, X, BrainCircuit } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass py-4 shadow-lg shadow-black/20" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Image src="/images/logo.png" alt="IEC Analytics" width={150} height={50} className="h-10 w-auto" />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#curriculum" className="hover:text-red-400 transition-colors">Curriculum</a>
          <a href="#career" className="hover:text-red-400 transition-colors">Career</a>
          <a href="#why-iec" className="hover:text-red-400 transition-colors">Why IEC</a>
          <a href="#apply">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-red-600 hover:bg-red-500 text-white px-5 py-2.5 rounded-full font-semibold transition-colors shadow-[0_0_15px_rgba(237,32,36,0.5)]"
            >
              Apply Now
            </motion.button>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden glass absolute top-full left-0 right-0 p-4 flex flex-col gap-4 shadow-xl border-t border-white/10">
          <a href="#curriculum" className="p-2 hover:bg-white/5 rounded" onClick={() => setMobileMenuOpen(false)}>Curriculum</a>
          <a href="#career" className="p-2 hover:bg-white/5 rounded" onClick={() => setMobileMenuOpen(false)}>Career</a>
          <a href="#why-iec" className="p-2 hover:bg-white/5 rounded" onClick={() => setMobileMenuOpen(false)}>Why IEC</a>
          <a href="#apply" onClick={() => setMobileMenuOpen(false)}>
            <button className="w-full bg-red-600 text-white px-5 py-3 rounded-lg font-semibold mt-2">
              Apply Now
            </button>
          </a>
        </div>
      )}
    </header>
  );
}
