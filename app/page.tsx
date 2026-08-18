"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { APEX_SHOWCASE } from "@/data/performance";
import { Navbar } from "@/components/Navbar";
import { AthleteScrollCanvas } from "@/components/AthleteScrollCanvas";
import { PerformanceTextOverlays } from "@/components/PerformanceTextOverlays";
import { BiomechanicalDetails } from "@/components/BiomechanicalDetails";
import { ExplosivePowerGrip } from "@/components/ExplosivePowerGrip";
import { PassAccessGear } from "@/components/PassAccessGear";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentIndex]);

  const handleClaimClick = () => {
    const el = document.getElementById("access-pass");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen bg-black text-chalk-white selection:bg-red-600 selection:text-white">
      {/* Top Fixed Blur Navigation */}
      <Navbar onClaimGearClick={handleClaimClick} />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="relative w-full"
        >
          {/* Hero Scrollytelling Section (500vh Sticky Scroll Container) */}
          <div className="relative w-full">
            <AthleteScrollCanvas
              totalFrames={120}
              folderPath={APEX_SHOWCASE.folderPath}
            />
            <PerformanceTextOverlays
              storySections={APEX_SHOWCASE.storySections}
            />
          </div>

          {/* Section 2: Biomechanical Details */}
          <BiomechanicalDetails />

          {/* Section 3: Explosive Power & Grip (Vapor/Chalk Physics) */}
          <ExplosivePowerGrip />

          {/* Section 4: Pass Access & Gear Pre-Order */}
          <PassAccessGear onSuccessOrder={handleClaimClick} />

          {/* Section 5: Final Aggressive CTA */}
          <FinalCTA onUnleashClick={handleClaimClick} />
        </motion.div>
      </AnimatePresence>

      {/* Footer */}
      <Footer />
    </main>
  );
}
