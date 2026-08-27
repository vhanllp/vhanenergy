"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export function WhatIsEts() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track raw scroll progress through the 400vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Apply a spring to smooth out the user's mouse wheel / trackpad scroll
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 25,
    restDelta: 0.001
  });

  // Typography Visibility (Smoother Crossfading)
  const v1Opacity = useTransform(smoothProgress, [0, 0.20, 0.33], [1, 1, 0]);
  const v2Opacity = useTransform(smoothProgress, [0.20, 0.33, 0.53, 0.66], [0, 1, 1, 0]);
  const v3Opacity = useTransform(smoothProgress, [0.53, 0.66, 0.86, 0.95], [0, 1, 1, 0]);

  // Typography Y Parallax & Scale
  const t1Y = useTransform(smoothProgress, [0, 0.33], ["0vh", "-20vh"]);
  const t1Scale = useTransform(smoothProgress, [0, 0.33], [1, 1.05]);
  
  const t2Y = useTransform(smoothProgress, [0.20, 0.66], ["10vh", "-10vh"]);
  const t2Scale = useTransform(smoothProgress, [0.33, 0.66], [1, 1.05]);
  
  const t3Y = useTransform(smoothProgress, [0.53, 0.95], ["10vh", "-10vh"]);
  const t3Scale = useTransform(smoothProgress, [0.66, 0.95], [1, 1.05]);

  // Reveal Opacity
  const finalOpacity = useTransform(smoothProgress, [0.85, 0.95], [0, 1]);
  const finalY = useTransform(smoothProgress, [0.85, 0.95], [50, 0]);

  // Background Animations based on progress
  const bgScale = useTransform(smoothProgress, [0, 1], [1, 1.5]);
  const bgRotate = useTransform(smoothProgress, [0, 1], [0, 45]);
  const bgOpacity1 = useTransform(smoothProgress, [0, 0.33, 0.66, 1], [1, 0.5, 0.2, 0]);
  const bgOpacity2 = useTransform(smoothProgress, [0, 0.33, 0.66, 1], [0, 1, 0.5, 0]);
  const bgOpacity3 = useTransform(smoothProgress, [0, 0.33, 0.66, 1], [0, 0, 1, 0]);

  return (
    <section ref={containerRef} className="relative w-full h-[400vh] bg-[#050B14]">
      <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex flex-col">
        
        {/* Cinematic Viewport */}
        <div className="flex-1 w-full relative flex items-center justify-center bg-[#050B14]">
          
          {/* ----- CREATIVE BACKGROUND (No Videos) ----- */}
          <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden flex items-center justify-center">
            
            {/* Base Grid */}
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'linear-gradient(rgba(22, 119, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(22, 119, 255, 0.2) 1px, transparent 1px)',
                backgroundSize: '40px 40px'
              }}
            />

            {/* Stage 1: Energy (Warm Glows) */}
            <motion.div 
              className="absolute w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(255,165,0,0.15)_0%,transparent_70%)] blur-3xl"
              style={{ opacity: bgOpacity1, scale: bgScale }}
            />
            
            {/* Stage 2: Tech (Electric Blue Patterns) */}
            <motion.div 
              className="absolute w-[100vw] h-[100vh] flex items-center justify-center"
              style={{ opacity: bgOpacity2, rotate: bgRotate, scale: bgScale }}
            >
               <div className="w-[120%] md:w-[80vw] aspect-square border-[1px] border-vhan-accent/30 rounded-full border-dashed animate-[spin_30s_linear_infinite]" />
               <div className="absolute w-[80%] md:w-[60vw] aspect-square border-[2px] border-vhan-accent/20 rounded-full border-dotted animate-[spin_20s_linear_infinite_reverse]" />
            </motion.div>

            {/* Stage 3: Engineering (Structural Geometry) */}
            <motion.div 
              className="absolute w-full h-full flex items-center justify-center"
              style={{ opacity: bgOpacity3, scale: bgScale }}
            >
              <svg width="100%" height="100%" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" fill="none" className="opacity-40">
                <path d="M0,500 L1000,500 M500,0 L500,1000" stroke="#1677FF" strokeWidth="2" strokeDasharray="10 10" />
                <rect x="250" y="250" width="500" height="500" stroke="#1677FF" strokeWidth="1" fill="none" />
                <circle cx="500" cy="500" r="350" stroke="#1677FF" strokeWidth="1" fill="none" />
              </svg>
            </motion.div>

            {/* Subtly darkened overlay to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050B14]/50 to-[#050B14]" />
          </div>

          {/* ----- TYPOGRAPHY ----- */}
          {/* ENERGY */}
          <motion.div 
            className="absolute top-[20%] left-6 md:left-24 z-20 pointer-events-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] max-w-xl"
            style={{ opacity: v1Opacity, y: t1Y, scale: t1Scale }}
          >
            <h2 className="text-6xl md:text-8xl lg:text-[10rem] font-bold text-white tracking-tighter leading-none mb-4">
              ENERGY
            </h2>
            <p className="text-lg md:text-xl text-white/70 font-medium leading-relaxed">
              We architect high-capacity renewable infrastructure—from commercial solar arrays to advanced energy storage—designed specifically for industrial demands.
            </p>
          </motion.div>

          {/* TECH */}
          <motion.div 
            className="absolute top-[40%] right-6 md:right-24 z-20 pointer-events-none text-right drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] max-w-xl flex flex-col items-end"
            style={{ opacity: v2Opacity, y: t2Y, scale: t2Scale }}
          >
            <h2 className="text-6xl md:text-8xl lg:text-[10rem] font-bold text-white tracking-tighter leading-none mb-4">
              TECH
            </h2>
            <p className="text-lg md:text-xl text-white/70 font-medium leading-relaxed text-right">
              Hardware is only half the solution. We build the intelligent software layer that monitors, analyzes, and optimizes your entire energy ecosystem in real-time.
            </p>
          </motion.div>

          {/* ENGINEERING */}
          <motion.div 
            className="absolute top-[60%] left-6 md:left-24 z-20 pointer-events-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] max-w-xl"
            style={{ opacity: v3Opacity, y: t3Y, scale: t3Scale }}
          >
            <h2 className="text-6xl md:text-8xl lg:text-[10rem] font-bold text-white tracking-tighter leading-none mb-4">
              ENGINEERING
            </h2>
            <p className="text-lg md:text-xl text-white/70 font-medium leading-relaxed">
              We don't just supply parts. We seamlessly integrate generation, mobility, and storage into a unified system engineered around how your business operates.
            </p>
          </motion.div>

          {/* ----- FINAL REVEAL ----- */}
          <motion.div 
            className="absolute inset-0 bg-vhan-bg z-30 flex flex-col justify-center items-center text-center px-6"
            style={{ opacity: finalOpacity, y: finalY, pointerEvents: "none" }}
          >
            <h2 className="text-7xl md:text-[8rem] font-bold text-vhan-navy tracking-tight leading-none mb-4">
              ETS
            </h2>
            <h3 className="text-sm md:text-base font-bold tracking-[0.2em] text-vhan-steel uppercase mb-12">
              Energy Tech Solutions
            </h3>
            
            <p className="text-base md:text-xl text-vhan-navy max-w-2xl font-medium leading-relaxed">
              ETS brings energy, tech and engineering together to create smarter infrastructure for the real world.
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
