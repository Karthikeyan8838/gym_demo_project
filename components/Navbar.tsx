"use client";

import React, { useState, useEffect } from "react";
import { ShieldAlert, Zap, Dumbbell } from "lucide-react";

interface NavbarProps {
  onClaimGearClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onClaimGearClick }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-pitch-black/85 backdrop-blur-xl border-b border-iron-crimson/30 py-3 shadow-2xl shadow-red-950/20"
          : "bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Custom Barbell SVG Icon */}
        <a href="#" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-iron-crimson via-red-900 to-black flex items-center justify-center border border-iron-crimson/50 shadow-lg group-hover:scale-105 transition-transform duration-300">
            <svg
              className="w-6 h-6 text-chalk-white group-hover:text-glow-amber transition-colors"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Abstract Barbell & Lightning Path */}
              <path d="M2 12h20" />
              <path d="M6 6v12" />
              <path d="M4 8v8" />
              <path d="M18 6v12" />
              <path d="M20 8v8" />
              <path d="m11 7 2-3" />
              <path d="m13 17-2 3" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xl sm:text-2xl font-black tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-iron-crimson via-glow-amber to-chalk-white">
              PRIMO STRENGTH
            </span>
            <span className="text-[9px] tracking-widest text-gray-400 font-bold uppercase -mt-1">
              Apex Heavy Athletics
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 text-xs uppercase font-bold tracking-widest text-gray-300">
          <button
            onClick={() => scrollToSection("biomechanics")}
            className="hover:text-iron-crimson transition-colors"
          >
            Biomechanics
          </button>
          <button
            onClick={() => scrollToSection("physics")}
            className="hover:text-iron-crimson transition-colors"
          >
            Kinetic Physics
          </button>
          <button
            onClick={() => scrollToSection("access-pass")}
            className="hover:text-iron-crimson transition-colors"
          >
            Apex Pass
          </button>
        </nav>

        {/* Action Button */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => {
              if (onClaimGearClick) onClaimGearClick();
              else scrollToSection("access-pass");
            }}
            className="relative inline-flex items-center justify-center px-5 py-2.5 rounded-xl font-extrabold text-xs tracking-wider uppercase text-white bg-gradient-to-r from-iron-crimson to-red-700 hover:from-red-600 hover:to-iron-crimson border border-red-500/40 shadow-lg glow-crimson hover:shadow-red-600/50 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <Zap className="w-4 h-4 mr-2 text-glow-amber animate-pulse" />
            Claim Gear & Pass
          </button>
        </div>
      </div>
    </header>
  );
};
