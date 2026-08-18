"use client";

import React from "react";
import { motion } from "framer-motion";
import { APEX_SHOWCASE } from "@/data/performance";
import { Activity, ShieldCheck, Zap, Layers } from "lucide-react";

export const BiomechanicalDetails: React.FC = () => {
  const { detailsSection, stats } = APEX_SHOWCASE;

  return (
    <section id="biomechanics" className="relative py-28 bg-pitch-black border-t border-white/10 overflow-hidden">
      {/* Background Accent Mesh */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-iron-crimson/10 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-glow-amber/10 rounded-full filter blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-iron-crimson/20 border border-iron-crimson/40 text-iron-crimson text-xs font-black tracking-widest uppercase mb-4">
            <Activity className="w-3.5 h-3.5" />
            <span>Biomechanical Engineering</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase text-chalk-white">
            {detailsSection.headline}
          </h2>

          <p className="mt-4 text-base sm:text-lg text-gray-400 font-medium">
            {detailsSection.subheadline}
          </p>
        </motion.div>

        {/* Live Performance Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-20"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-steel-dark/90 backdrop-blur-md border border-white/10 p-6 rounded-2xl relative overflow-hidden group hover:border-iron-crimson/50 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-iron-crimson/5 rounded-full filter blur-xl group-hover:bg-iron-crimson/20 transition-all" />
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">
                {stat.label}
              </div>
              <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-chalk-white via-white to-iron-crimson">
                {stat.value}
              </div>
              <div className="text-[11px] text-gray-500 font-medium mt-2">
                {stat.subtext}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Muscle Activation Bar Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Activation List */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 bg-concrete-dark/60 p-6 sm:p-8 rounded-3xl border border-white/10 backdrop-blur-xl"
          >
            <h3 className="text-2xl font-black uppercase text-chalk-white tracking-tight flex items-center">
              <Layers className="w-5 h-5 mr-3 text-iron-crimson" />
              Primary Motor Unit Activation
            </h3>

            {detailsSection.biomechanics.map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between items-center text-sm font-bold tracking-wide">
                  <span className="text-chalk-white uppercase">{item.zone}</span>
                  <span className="text-glow-amber font-mono">{item.activation}%</span>
                </div>

                {/* Progress Bar Container */}
                <div className="w-full bg-steel-dark h-3 rounded-full overflow-hidden p-0.5 border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.activation}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3 + idx * 0.1 }}
                    className="h-full rounded-full bg-gradient-to-r from-iron-crimson via-red-500 to-glow-amber shadow-lg"
                  />
                </div>

                <div className="flex justify-between text-[11px] text-gray-400">
                  <span>Vector: {item.vector}</span>
                  <span className="text-gray-400 italic">{item.impact}</span>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Interactive Visual Graphic */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative bg-gradient-to-br from-steel-dark to-black p-8 rounded-3xl border border-iron-crimson/30 flex flex-col justify-between min-h-[420px] shadow-2xl"
          >
            <div className="flex justify-between items-start">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-glow-amber/20 border border-glow-amber/40 text-glow-amber text-xs font-bold uppercase">
                <Zap className="w-3.5 h-3.5" />
                <span>Kinetic Transfer Index</span>
              </div>
              <span className="text-4xl font-black text-iron-crimson">100%</span>
            </div>

            <div className="my-8 space-y-4">
              <h4 className="text-3xl font-extrabold tracking-tighter uppercase text-chalk-white">
                Zero Lat-Slack Structural Integrity
              </h4>
              <p className="text-sm text-gray-300 leading-relaxed">
                By eliminating rotational micro-torsion during heavy lockout pulls, the Apex Series design forces maximum mechanical leverage into the barbell vector.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div className="flex items-center space-x-3">
                <ShieldCheck className="w-6 h-6 text-iron-crimson flex-shrink-0" />
                <span className="text-xs font-bold uppercase text-gray-300">Spinal Shear Protection</span>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="w-6 h-6 text-glow-amber flex-shrink-0" />
                <span className="text-xs font-bold uppercase text-gray-300">Burst Neural Acceleration</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
