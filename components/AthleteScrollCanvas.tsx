"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

interface AthleteScrollCanvasProps {
  totalFrames?: number;
  folderPath?: string;
}

export const AthleteScrollCanvas: React.FC<AthleteScrollCanvasProps> = ({
  totalFrames = 120,
  folderPath = "/images/primo-strength",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const currentFrameRef = useRef(0);
  const requestRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Preload frames with multiple extension fallbacks
  useEffect(() => {
    let isMounted = true;
    const images: (HTMLImageElement | null)[] = new Array(totalFrames).fill(null);
    let count = 0;

    const loadFrame = (index: number) => {
      const img = new Image();
      const frameNumber = index + 1;
      const paddedNum = String(frameNumber).padStart(3, "0");

      // List of candidate paths to try
      const candidates = [
        `${folderPath}/${frameNumber}.webp`,
        `${folderPath}/${frameNumber}.jpg`,
        `${folderPath}/ezgif-frame-${paddedNum}.jpg`,
      ];

      let candidateIndex = 0;

      const tryNextCandidate = () => {
        if (candidateIndex < candidates.length) {
          img.src = candidates[candidateIndex++];
        } else {
          // If all candidates fail, leave as null (canvas draw will handle fallback)
          count++;
          if (isMounted) setLoadedCount(count);
        }
      };

      img.onload = () => {
        if (!isMounted) return;
        images[index] = img;
        count++;
        setLoadedCount(count);
        if (count === totalFrames || count >= 50) {
          setIsLoaded(true);
        }
      };

      img.onerror = () => {
        tryNextCandidate();
      };

      tryNextCandidate();
    };

    for (let i = 0; i < totalFrames; i++) {
      loadFrame(i);
    }

    imagesRef.current = images;

    return () => {
      isMounted = false;
    };
  }, [totalFrames, folderPath]);

  // Render a specific frame onto canvas with cover aspect ratio & particle atmospheric enhancements
  const renderCanvasFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Dark industrial gradient base on canvas
    const gradient = ctx.createRadialGradient(
      width / 2,
      height * 0.4,
      50,
      width / 2,
      height / 2,
      Math.max(width, height)
    );
    gradient.addColorStop(0, "#1a080a");
    gradient.addColorStop(0.5, "#0d0d0d");
    gradient.addColorStop(1, "#050505");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Try finding the closest loaded image if exact frame isn't ready
    let img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      // Find nearest available image frame
      for (let offset = 1; offset < totalFrames; offset++) {
        const prev = imagesRef.current[frameIndex - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[frameIndex + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }

    if (img && img.complete && img.naturalWidth > 0) {
      // Scale cover maintain aspect ratio
      const imgWidth = img.naturalWidth;
      const imgHeight = img.naturalHeight;

      const scale = Math.max(width / imgWidth, height / imgHeight);
      const drawWidth = imgWidth * scale;
      const drawHeight = imgHeight * scale;
      const drawX = (width - drawWidth) / 2;
      const drawY = (height - drawHeight) / 2;

      // Draw image
      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);

      // Vignette & Atmosphere Overlays
      const vignette = ctx.createRadialGradient(
        width / 2,
        height / 2,
        Math.min(width, height) * 0.3,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.75
      );
      vignette.addColorStop(0, "rgba(0,0,0,0)");
      vignette.addColorStop(0.7, "rgba(10,10,10,0.4)");
      vignette.addColorStop(1, "rgba(5,5,5,0.92)");

      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);
    } else {
      // Procedural Canvas Fallback: Glowing Athlete Silhouette & Airborne Chalk Dust Particles
      const progress = frameIndex / Math.max(1, totalFrames - 1);
      const athleteY = height * 0.6 - progress * 80;

      // Athlete Core Crimson Glow
      const coreGlow = ctx.createRadialGradient(
        width / 2,
        athleteY,
        20,
        width / 2,
        athleteY,
        Math.min(width, height) * 0.35
      );
      coreGlow.addColorStop(0, "rgba(230, 57, 70, 0.45)");
      coreGlow.addColorStop(0.5, "rgba(255, 183, 3, 0.15)");
      coreGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      // Stylized Deadlift Barbell & Lifter Silhouette
      ctx.save();
      ctx.strokeStyle = "#E63946";
      ctx.lineWidth = 6;
      ctx.shadowColor = "#E63946";
      ctx.shadowBlur = 20;

      // Barbell Line
      const barY = athleteY + 40;
      ctx.beginPath();
      ctx.moveTo(width * 0.2, barY);
      ctx.lineTo(width * 0.8, barY);
      ctx.stroke();

      // Barbell Plates
      ctx.fillStyle = "#FFB703";
      ctx.fillRect(width * 0.2 - 15, barY - 45, 30, 90);
      ctx.fillRect(width * 0.8 - 15, barY - 45, 30, 90);

      // Athlete Torso / Head
      ctx.fillStyle = "#F8F9FA";
      ctx.beginPath();
      ctx.arc(width / 2, athleteY - 70, 24, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    // Dynamic Chalk Particles Layer
    drawChalkParticles(ctx, width, height, frameIndex);
  };

  // Chalk particle generator linked to scroll position
  const drawChalkParticles = (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    frameIndex: number
  ) => {
    const seed = frameIndex * 17;
    const numParticles = 40;
    ctx.fillStyle = "rgba(248, 249, 250, 0.35)";

    for (let i = 0; i < numParticles; i++) {
      const px = (Math.sin(seed + i * 3.7) * 0.5 + 0.5) * w;
      const py = (Math.cos(seed + i * 2.3) * 0.5 + 0.5) * h;
      const radius = ((i % 5) + 1) * 1.2;

      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  // Update canvas sizing dynamically
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        renderCanvasFrame(currentFrameRef.current);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Sync scroll motion value to canvas frame rendering
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const frameIndex = Math.min(
      totalFrames - 1,
      Math.max(0, Math.floor(latest * totalFrames))
    );

    if (frameIndex !== currentFrameRef.current) {
      currentFrameRef.current = frameIndex;
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
      requestRef.current = requestAnimationFrame(() => {
        renderCanvasFrame(frameIndex);
      });
    }
  });

  // Initial render when images load
  useEffect(() => {
    renderCanvasFrame(0);
  }, [loadedCount]);

  return (
    <div ref={containerRef} className="relative w-full h-[500vh] bg-black">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover block transition-opacity duration-300"
        />

        {/* Subtle grid lines background overlay */}
        <div className="absolute inset-0 bg-industrial-noise opacity-30 pointer-events-none" />

        {/* Initial Preloader Banner */}
        {!isLoaded && loadedCount < 10 && (
          <div className="absolute bottom-10 left-10 z-20 flex items-center space-x-3 bg-black/80 backdrop-blur-md px-4 py-2 rounded-full border border-iron-crimson/30 text-xs tracking-widest text-chalk-white uppercase">
            <div className="w-2 h-2 rounded-full bg-iron-crimson animate-ping" />
            <span>Loading Kinetic Frame Engine ({loadedCount}/{totalFrames})</span>
          </div>
        )}
      </div>
    </div>
  );
};
