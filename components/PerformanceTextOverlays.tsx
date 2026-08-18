"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { StorySection } from "@/data/performance";

interface PerformanceTextOverlaysProps {
  storySections: StorySection[];
}

export const PerformanceTextOverlays: React.FC<PerformanceTextOverlaysProps> = ({
  storySections,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Section 1 Transforms (around 0.10)
  const opacity1 = useTransform(scrollYProgress, [0.02, 0.1, 0.18, 0.24], [0, 1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0.02, 0.1, 0.18, 0.24], [60, 0, 0, -60]);

  // Section 2 Transforms (around 0.30)
  const opacity2 = useTransform(scrollYProgress, [0.24, 0.32, 0.42, 0.50], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.24, 0.32, 0.42, 0.50], [60, 0, 0, -60]);

  // Section 3 Transforms (around 0.60)
  const opacity3 = useTransform(scrollYProgress, [0.50, 0.58, 0.68, 0.76], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.50, 0.58, 0.68, 0.76], [60, 0, 0, -60]);

  // Section 4 Transforms (around 0.85)
  const opacity4 = useTransform(scrollYProgress, [0.76, 0.84, 0.92, 0.98], [0, 1, 1, 0]);
  const y4 = useTransform(scrollYProgress, [0.76, 0.84, 0.92, 0.98], [60, 0, 0, -60]);

  const sectionConfigs = [
    { section: storySections[0], opacity: opacity1, y: y1, alignment: "items-start text-left" },
    { section: storySections[1], opacity: opacity2, y: y2, alignment: "items-end text-right" },
    { section: storySections[2], opacity: opacity3, y: y3, alignment: "items-start text-left" },
    { section: storySections[3], opacity: opacity4, y: y4, alignment: "items-center text-center" },
  ];

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-10 pointer-events-none h-[500vh]"
    >
      <div className="sticky top-0 w-full h-screen flex items-center justify-center p-6 md:p-16">
        {sectionConfigs.map(({ section, opacity, y, alignment }, idx) => {
          if (!section) return null;
          return (
            <motion.div
              key={section.id || idx}
              style={{ opacity, y }}
              className={`absolute max-w-4xl w-full flex flex-col ${alignment} px-4`}
            >
              {/* Badge */}
              <span className="inline-block px-3 py-1 mb-4 rounded-full bg-iron-crimson/20 border border-iron-crimson/50 text-iron-crimson text-xs font-bold tracking-widest uppercase backdrop-blur-md">
                {section.badge}
              </span>

              {/* Huge Bold Title */}
              <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter uppercase leading-none text-chalk-white drop-shadow-2xl">
                {section.title}
              </h2>

              {/* Highlight Subtitle */}
              <p className="mt-3 text-lg sm:text-2xl md:text-3xl font-black text-glow-amber tracking-tight uppercase glow-text-crimson">
                {section.highlight}
              </p>

              {/* Description */}
              <p className="mt-4 max-w-xl text-sm sm:text-base md:text-lg text-gray-300 font-medium leading-relaxed bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10">
                {section.description}
              </p>

              {/* Stat Metric Chip */}
              <div className="mt-6 flex items-center space-x-4 bg-steel-dark/80 backdrop-blur-xl border border-iron-crimson/40 px-5 py-3 rounded-2xl shadow-2xl">
                <div>
                  <div className="text-[10px] tracking-widest text-gray-400 font-bold uppercase">
                    {section.statLabel}
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-iron-crimson">
                    {section.statValue}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
