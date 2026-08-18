"use client";

import React from "react";
import { motion } from "framer-motion";
import { APEX_SHOWCASE } from "@/data/performance";
import { Gauge, Sparkles, Wind, Crosshair } from "lucide-react";

export const ExplosivePowerGrip: React.FC = () => {
  const { freshnessSection, features } = APEX_SHOWCASE;

  return (
    <section id="physics" className="relative py-28 bg-steel-dark overflow-hidden border-t border-b border-white/10">
      {/* Parallax Atmospheric Elements */}
      <div className="absolute inset-0 bg-industrial-noise opacity-20 pointer-events-none" />

      {/* Airborne Chalk Mist Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-r from-iron-crimson/20 via-glow-amber/15 to-transparent rounded-full filter blur-[150px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading & Features */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-glow-amber/20 border border-glow-amber/40 text-glow-amber text-xs font-black tracking-widest uppercase">
              <Wind className="w-3.5 h-3.5" />
              <span>Chalk Mist & Vapor Physics</span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase leading-none text-chalk-white">
              {freshnessSection.title}
            </h2>

            <p className="text-lg text-gray-300 font-medium leading-relaxed">
              {freshnessSection.subtitle} Tested under extreme maximum effort conditions to guarantee zero grip decay at absolute peak tension.
            </p>

            {/* Feature Checklist */}
            <div className="space-y-4 pt-4">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                  className="flex items-center space-x-4 bg-black/50 p-4 rounded-2xl border border-white/10 hover:border-iron-crimson/40 transition-colors"
                >
                  <div className="w-8 h-8 rounded-xl bg-iron-crimson/20 flex items-center justify-center text-iron-crimson border border-iron-crimson/40 flex-shrink-0">
                    <Crosshair className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold uppercase tracking-wide text-chalk-white">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Physics Metrics Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {freshnessSection.physicsPoints.map((point, idx) => (
              <div
                key={idx}
                className="bg-concrete-dark/90 backdrop-blur-md p-6 rounded-3xl border border-white/10 flex flex-col justify-between hover:border-glow-amber/50 hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-2xl bg-glow-amber/10 flex items-center justify-center text-glow-amber mb-6 group-hover:scale-110 transition-transform">
                  <Gauge className="w-5 h-5" />
                </div>

                <div>
                  <div className="text-3xl sm:text-4xl font-black text-glow-amber mb-2 group-hover:text-iron-crimson transition-colors">
                    {point.value}
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-chalk-white mb-2">
                    {point.title}
                  </div>
                  <p className="text-[11px] text-gray-400 font-medium leading-normal">
                    {point.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
