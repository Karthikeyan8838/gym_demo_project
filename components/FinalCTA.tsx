"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame, Dumbbell } from "lucide-react";

interface FinalCTAProps {
  onUnleashClick?: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onUnleashClick }) => {
  const handleClick = () => {
    if (onUnleashClick) {
      onUnleashClick();
    } else {
      const el = document.getElementById("access-pass");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative py-32 bg-pitch-black overflow-hidden">
      {/* Aggressive Slanted Background Banner */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-950 via-iron-crimson to-black transform -skew-y-3 scale-110 shadow-2xl opacity-90" />

      {/* Atmospheric Industrial Grid & Glow */}
      <div className="absolute inset-0 bg-industrial-noise opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-glow-amber/20 rounded-full filter blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-black/60 border border-glow-amber/50 text-glow-amber text-xs font-black tracking-widest uppercase backdrop-blur-md">
            <Flame className="w-4 h-4 text-iron-crimson animate-bounce" />
            <span>NO COMPROMISE. NO LIMITS.</span>
          </div>

          <h2 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter uppercase leading-none text-chalk-white drop-shadow-2xl">
            DOMINATE THE HEAVY IRON
          </h2>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-200 font-bold uppercase tracking-tight">
            Step onto the platform with ruthless grip, peak kinetic energy, and unyielding focus.
          </p>

          {/* Glowing Call to Action Button */}
          <div className="pt-4">
            <button
              onClick={handleClick}
              className="inline-flex items-center justify-center px-10 py-5 rounded-2xl font-black text-lg sm:text-xl tracking-widest uppercase text-white bg-gradient-to-r from-iron-crimson via-red-600 to-glow-amber hover:from-glow-amber hover:to-iron-crimson border-2 border-white/20 shadow-2xl glow-crimson hover:scale-105 active:scale-95 transition-all duration-300 group"
            >
              <Dumbbell className="w-6 h-6 mr-3 text-chalk-white group-hover:rotate-45 transition-transform duration-300" />
              <span>UNLEASH THE BEAST</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
