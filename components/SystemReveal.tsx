"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export function SystemReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress through the massive 400vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Choreography Mapping
  // 1. Image Zoom out: Starts zoomed on the bottom-right charger, ends at full scale
  const imageScale = useTransform(scrollYProgress, [0, 0.4], [2.5, 1]);
  
  // 2. Sequence 1: "DON'T LOOK AT THE CHARGER."
  const text1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.25, 0.35], [0, 1, 1, 0]);
  const text1Y = useTransform(scrollYProgress, [0, 0.1], [30, 0]);

  // 3. Sequence 2: "LOOK AT EVERYTHING AROUND IT."
  const text2Opacity = useTransform(scrollYProgress, [0.35, 0.45, 0.6, 0.7], [0, 1, 1, 0]);
  const text2Y = useTransform(scrollYProgress, [0.35, 0.45], [30, 0]);

  // 4. Engineering Annotations & Technical Line
  const annotationsOpacity = useTransform(scrollYProgress, [0.65, 0.75], [0, 1]);
  const pathLength = useTransform(scrollYProgress, [0.7, 0.85], [0, 1]);

  // 5. Final VHAN Reveal
  const finalRevealOpacity = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]);
  const finalRevealY = useTransform(scrollYProgress, [0.85, 0.95], [30, 0]);

  return (
    <section ref={containerRef} className="relative w-full h-[400vh] bg-vhan-bg">
      {/* Sticky Viewport */}
      <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex flex-col justify-center items-center">
        
        {/* Cinematic Image Background */}
        <motion.div 
          className="absolute inset-0 w-full h-full origin-bottom-left"
          style={{ scale: imageScale }}
        >
          <Image 
            src="/system-reveal-light.jpg"
            alt="VHAN Energy Integrated System"
            fill
            className="object-cover"
            priority
          />
          {/* Strong frosted wash overlay to ensure Deep Navy text legibility over any part of the image */}
          <div className="absolute inset-0 bg-vhan-bg/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-vhan-bg via-transparent to-vhan-bg/90" />
        </motion.div>

        {/* Content Overlay Container */}
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-12 h-full flex flex-col">
          
          {/* Top Editorial Label */}
          <div className="absolute top-24 md:top-32 left-6 md:left-12">
            <span className="text-[10px] md:text-xs font-bold tracking-widest text-vhan-steel uppercase">
              01 / HOW VHAN SEES ENERGY
            </span>
          </div>

          {/* Centered Typography Sequences */}
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            
            {/* Sequence 1 */}
            <motion.div 
              className="absolute flex flex-col items-center"
              style={{ opacity: text1Opacity, y: text1Y }}
            >
              <h2 className="text-5xl md:text-7xl lg:text-[6rem] font-bold text-vhan-navy tracking-tight leading-[1.05] mb-6">
                DON&apos;T LOOK AT <br /> THE CHARGER.
              </h2>
            </motion.div>

            {/* Sequence 2 */}
            <motion.div 
              className="absolute flex flex-col items-center"
              style={{ opacity: text2Opacity, y: text2Y }}
            >
              <h2 className="text-5xl md:text-7xl lg:text-[6rem] font-bold text-vhan-navy tracking-tight leading-[1.05] mb-6">
                LOOK AT EVERYTHING <br /> AROUND IT.
              </h2>
              <p className="text-base md:text-xl text-[#17212B] max-w-xl font-medium">
                Every energy asset exists within a larger system. <br />
                VHAN engineers that system.
              </p>
            </motion.div>

            {/* Sequence 3: Final Reveal */}
            <motion.div 
              className="absolute flex flex-col items-center w-full max-w-4xl"
              style={{ opacity: finalRevealOpacity, y: finalRevealY }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-vhan-navy tracking-tight mb-4">
                THAT&apos;S WHERE VHAN WORKS.
              </h2>
              <p className="text-base md:text-lg text-vhan-steel font-medium mb-16">
                We engineer the infrastructure between the technologies.
              </p>

              {/* Abstract Architectural Connected System */}
              <div className="flex flex-col items-start text-[10px] font-mono tracking-widest text-vhan-navy relative">
                
                {/* Vertical Spine Line */}
                <div className="absolute left-[36px] top-4 bottom-8 w-px bg-vhan-accent/50" />
                
                <div className="flex items-center gap-4 mb-8 z-10">
                  <span className="bg-vhan-bg px-2 py-1">GENERATION</span>
                  <div className="w-12 h-px bg-vhan-accent/50" />
                </div>
                
                <div className="flex items-center gap-4 mb-8 z-10 ml-[36px]">
                  <div className="w-12 h-px bg-vhan-accent/50" />
                  <span className="bg-vhan-bg px-2 py-1">MOBILITY</span>
                </div>
                
                <div className="flex items-center gap-4 mb-8 z-10 ml-[36px]">
                  <div className="w-12 h-px bg-vhan-accent/50" />
                  <span className="bg-vhan-bg px-2 py-1">STORAGE</span>
                </div>
                
                <div className="flex items-center gap-4 z-10 ml-[36px]">
                  <div className="w-12 h-px bg-vhan-accent/50" />
                  <span className="bg-vhan-bg px-2 py-1">INTELLIGENCE</span>
                </div>
                
                {/* Branch down to Facility */}
                <div className="absolute left-[165px] bottom-[-20px] w-px h-6 bg-vhan-accent/50" />
                <div className="absolute left-[142px] bottom-[-44px] z-10">
                  <span className="bg-vhan-bg px-2 py-1 font-bold">FACILITY</span>
                </div>

              </div>
            </motion.div>

          </div>
        </div>

        {/* 
          Engineering Annotations Overlay 
          (Positions correspond to elements in the image)
        */}
        <motion.div 
          className="absolute inset-0 pointer-events-none"
          style={{ opacity: annotationsOpacity }}
        >
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            {/* Energy Line tracing through the system */}
            <motion.path
              d="M 65 75 L 65 45 L 30 45 L 30 55 L 20 55 L 20 30 L 40 30"
              fill="none"
              stroke="#1677FF"
              strokeWidth="0.15"
              style={{ pathLength }}
            />
            
            {/* Nodes */}
            <motion.circle cx="65" cy="75" r="0.4" fill="#1677FF" style={{ opacity: pathLength }} />
            <motion.circle cx="30" cy="45" r="0.4" fill="#1677FF" style={{ opacity: pathLength }} />
            <motion.circle cx="20" cy="55" r="0.4" fill="#1677FF" style={{ opacity: pathLength }} />
            <motion.circle cx="40" cy="30" r="0.4" fill="#1677FF" style={{ opacity: pathLength }} />
          </svg>

          {/* Technical Labels */}
          <div className="absolute top-[72%] left-[67%]">
            <span className="text-[9px] text-vhan-navy font-mono tracking-widest bg-vhan-bg/80 px-2 py-1">EV CHARGING</span>
          </div>
          <div className="absolute top-[42%] left-[32%]">
            <span className="text-[9px] text-vhan-navy font-mono tracking-widest bg-vhan-bg/80 px-2 py-1">STORAGE</span>
          </div>
          <div className="absolute top-[52%] left-[10%]">
            <span className="text-[9px] text-vhan-navy font-mono tracking-widest bg-vhan-bg/80 px-2 py-1">GRID INFRASTRUCTURE</span>
          </div>
          <div className="absolute top-[27%] left-[42%]">
            <span className="text-[9px] text-vhan-navy font-mono tracking-widest bg-vhan-bg/80 px-2 py-1">SOLAR GENERATION</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
