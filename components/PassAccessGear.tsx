"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { APEX_SHOWCASE } from "@/data/performance";
import { ShieldCheck, CheckCircle2, Zap, ArrowRight, Lock, Award } from "lucide-react";

interface PassAccessGearProps {
  onSuccessOrder?: () => void;
}

export const PassAccessGear: React.FC<PassAccessGearProps> = ({ onSuccessOrder }) => {
  const { name, tagline, price, buyNowSection, description } = APEX_SHOWCASE;
  const [added, setAdded] = useState(false);

  const handleEnroll = () => {
    setAdded(true);
    if (onSuccessOrder) onSuccessOrder();
    setTimeout(() => setAdded(false), 4000);
  };

  return (
    <section id="access-pass" className="relative py-28 bg-pitch-black overflow-hidden">
      {/* Glow background circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-iron-crimson/15 rounded-full filter blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-steel-dark via-concrete-dark to-black p-8 sm:p-14 rounded-3xl border border-iron-crimson/40 shadow-2xl relative overflow-hidden"
        >
          {/* Top Slanted Accent Strip */}
          <div className="absolute top-0 right-0 bg-gradient-to-l from-iron-crimson to-glow-amber text-black text-[10px] font-black tracking-widest uppercase py-1.5 px-10 transform rotate-12 translate-x-8 translate-y-4 shadow-md">
            OFFICIAL APEX GEAR PASS
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column Info */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-iron-crimson/20 border border-iron-crimson/50 text-iron-crimson text-xs font-black tracking-widest uppercase">
                <Award className="w-3.5 h-3.5" />
                <span>{buyNowSection.badge}</span>
              </span>

              <h2 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase text-chalk-white leading-none">
                {name}
              </h2>

              <p className="text-xl font-bold text-glow-amber tracking-tight uppercase">
                {tagline}
              </p>

              <p className="text-sm sm:text-base text-gray-300 font-medium leading-relaxed">
                {description}
              </p>

              {/* Perks List */}
              <div className="space-y-3 pt-2">
                {buyNowSection.perks.map((perk, idx) => (
                  <div key={idx} className="flex items-start space-x-3 text-sm text-chalk-white font-medium">
                    <CheckCircle2 className="w-5 h-5 text-iron-crimson flex-shrink-0 mt-0.5" />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column Action Card */}
            <div className="lg:col-span-5 bg-black/70 backdrop-blur-xl p-8 rounded-3xl border border-white/10 flex flex-col justify-between space-y-6 shadow-2xl">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Full Pass & Gear Membership
                </span>

                <div className="mt-2 flex items-baseline space-x-3">
                  <span className="text-5xl sm:text-6xl font-black text-chalk-white tracking-tight">
                    {price}
                  </span>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                    / All Access
                  </span>
                </div>

                <div className="mt-3 flex items-center space-x-2 text-xs font-bold text-emerald-400">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Instant Digital Authorization Included</span>
                </div>
              </div>

              {/* Enroll Button */}
              <button
                onClick={handleEnroll}
                disabled={added}
                className="w-full py-4 px-6 rounded-2xl font-black text-sm tracking-wider uppercase text-white bg-gradient-to-r from-iron-crimson via-red-600 to-iron-crimson hover:from-red-600 hover:to-iron-crimson border border-red-400/50 shadow-xl glow-crimson hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center space-x-3"
              >
                {added ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-glow-amber animate-bounce" />
                    <span>APEX ACCESS GRANTED!</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5 text-glow-amber" />
                    <span>CLAIM APEX GEAR PASS NOW</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </>
                )}
              </button>

              {/* Guarantee */}
              <div className="flex items-center space-x-3 pt-2 border-t border-white/10 text-xs text-gray-400">
                <ShieldCheck className="w-7 h-7 text-glow-amber flex-shrink-0" />
                <p className="leading-snug">{buyNowSection.guaranteeText}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
