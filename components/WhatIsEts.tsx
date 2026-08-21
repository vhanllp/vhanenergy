"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export function WhatIsEts() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Video References
  const vid1Ref = useRef<HTMLVideoElement>(null);
  const vid2Ref = useRef<HTMLVideoElement>(null);
  const vid3Ref = useRef<HTMLVideoElement>(null);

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

  // Map overall progress to specific chapter progress (0 to 1)
  const p1 = useTransform(smoothProgress, [0, 0.25], [0, 1]); // 0-100vh
  const p2 = useTransform(smoothProgress, [0.25, 0.5], [0, 1]); // 100-200vh
  const p3 = useTransform(smoothProgress, [0.5, 0.75], [0, 1]); // 200-300vh

  // Video Opacities (Smoother Crossfading)
  const v1Opacity = useTransform(smoothProgress, [0, 0.20, 0.33], [1, 1, 0]);
  const v2Opacity = useTransform(smoothProgress, [0.20, 0.33, 0.53, 0.66], [0, 1, 1, 0]);
  const v3Opacity = useTransform(smoothProgress, [0.53, 0.66, 0.86, 0.95], [0, 1, 1, 0]);

  // Cinematic Video Scale (slowly zooming in)
  const v1Scale = useTransform(smoothProgress, [0, 0.33], [1, 1.1]);
  const v2Scale = useTransform(smoothProgress, [0.20, 0.66], [1, 1.1]);
  const v3Scale = useTransform(smoothProgress, [0.53, 1], [1, 1.1]);

  // Cinematic Video Blur on transition
  const v1Blur = useTransform(smoothProgress, [0.20, 0.33], ["blur(0px)", "blur(10px)"]);
  const v2Blur = useTransform(smoothProgress, [0.20, 0.33, 0.53, 0.66], ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]);
  const v3Blur = useTransform(smoothProgress, [0.53, 0.66], ["blur(10px)", "blur(0px)"]);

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

  return (
    <section ref={containerRef} className="relative w-full h-[400vh] bg-vhan-bg">
      <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex flex-col">
        
        {/* Cinematic Viewport */}
        <div className="flex-1 w-full relative flex items-center justify-center">
          
          {/* ----- VIDEOS ----- */}
          <div className="absolute inset-0 z-10 pointer-events-none bg-black">
            <motion.video 
              ref={vid1Ref} src="/Energy.mp4" 
              className="absolute w-full h-full object-cover" 
              style={{ opacity: v1Opacity, scale: v1Scale, filter: v1Blur }} autoPlay loop muted playsInline preload="auto" 
            />
            <motion.video 
              ref={vid2Ref} src="/Technology.mp4" 
              className="absolute w-full h-full object-cover" 
              style={{ opacity: v2Opacity, scale: v2Scale, filter: v2Blur }} autoPlay loop muted playsInline preload="auto" 
            />
            <motion.video 
              ref={vid3Ref} src="/Engineering.mp4" 
              className="absolute w-full h-full object-cover" 
              style={{ opacity: v3Opacity, scale: v3Scale, filter: v3Blur }} autoPlay loop muted playsInline preload="auto" 
            />
            {/* Extremely subtle dark gradient to protect text, leaving video fully visible */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-vhan-bg" />
          </div>

          {/* ----- TYPOGRAPHY ----- */}
          {/* ENERGY */}
          <motion.div 
            className="absolute top-[10%] left-6 md:left-24 z-20 pointer-events-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
            style={{ opacity: v1Opacity, y: t1Y, scale: t1Scale }}
          >
            <h2 className="text-6xl md:text-8xl lg:text-[10rem] font-bold text-white tracking-tighter leading-none">
              ENERGY
            </h2>
          </motion.div>

          {/* TECHNOLOGY */}
          <motion.div 
            className="absolute top-[30%] right-6 md:right-24 z-20 pointer-events-none text-right drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
            style={{ opacity: v2Opacity, y: t2Y, scale: t2Scale }}
          >
            <h2 className="text-6xl md:text-8xl lg:text-[10rem] font-bold text-white tracking-tighter leading-none">
              TECHNOLOGY
            </h2>
          </motion.div>

          {/* ENGINEERING */}
          <motion.div 
            className="absolute top-[50%] left-6 md:left-24 z-20 pointer-events-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
            style={{ opacity: v3Opacity, y: t3Y, scale: t3Scale }}
          >
            <h2 className="text-6xl md:text-8xl lg:text-[10rem] font-bold text-white tracking-tighter leading-none">
              ENGINEERING
            </h2>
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
              Energy Technology Solutions
            </h3>
            
            <p className="text-base md:text-xl text-vhan-navy max-w-2xl font-medium leading-relaxed">
              ETS brings energy, technology and engineering together to create smarter infrastructure for the real world.
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
