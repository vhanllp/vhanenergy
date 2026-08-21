"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function WhatIsVhan() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress through the 300vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Choreography Mapping (0 to 1)
  
  // ENERGY: Starts top-right, moves to top-left
  const energyX = useTransform(scrollYProgress, [0, 0.4], ["30vw", "0vw"]);
  const energyY = useTransform(scrollYProgress, [0, 0.4], ["0vh", "0vh"]); // Keeps its vertical pos

  // TECHNOLOGY: Starts middle-center, moves to middle-left (under ENERGY)
  const techX = useTransform(scrollYProgress, [0.1, 0.5], ["15vw", "0vw"]);
  const techY = useTransform(scrollYProgress, [0.1, 0.5], ["10vh", "0vh"]);

  // ENGINEERING: Starts bottom-right, moves to bottom-left (under TECHNOLOGY)
  const engX = useTransform(scrollYProgress, [0.2, 0.6], ["40vw", "0vw"]);
  const engY = useTransform(scrollYProgress, [0.2, 0.6], ["20vh", "0vh"]);

  // The Reveal: VHAN and Supporting Text
  const revealOpacity = useTransform(scrollYProgress, [0.65, 0.8], [0, 1]);
  const revealY = useTransform(scrollYProgress, [0.65, 0.8], [20, 0]);

  // SVG Line Path Length
  const pathLength = useTransform(scrollYProgress, [0, 0.7], [0, 1]);

  return (
    <section ref={containerRef} className="relative w-full h-[300vh] bg-vhan-bg">
      {/* Sticky Viewport */}
      <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex flex-col justify-between pt-24 pb-8">
        
        {/* Top Label */}
        <div className="px-6 md:px-12 w-full max-w-[1600px] mx-auto shrink-0 relative z-10">
          <span className="text-[10px] md:text-xs font-bold tracking-widest text-vhan-steel uppercase">
            02 / WHAT VHAN IS
          </span>
        </div>

        {/* The Typographic Composition */}
        <div className="flex-1 w-full max-w-[1600px] mx-auto px-6 md:px-12 flex items-center relative">
          
          {/* Abstract SVG Energy Line linking the words conceptually */}
          <div className="absolute inset-0 pointer-events-none z-0 hidden lg:block">
            <svg className="w-full h-full" preserveAspectRatio="none">
              <motion.path
                d="M 200 150 C 400 150, 400 300, 200 300 C 100 300, 100 450, 200 450"
                fill="none"
                stroke="#1677FF"
                strokeWidth="1"
                style={{ pathLength, opacity: pathLength }}
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          <div className="relative w-full flex flex-col gap-2 md:gap-4 z-10">
            
            {/* The 3 Core Words */}
            <div className="flex flex-col relative h-[300px] md:h-[450px] justify-center">
              <motion.div style={{ x: energyX, y: energyY }} className="absolute top-0">
                <h2 className="text-5xl md:text-7xl lg:text-[7rem] font-bold text-vhan-navy tracking-tight leading-[0.9]">
                  ENERGY.
                </h2>
              </motion.div>
              
              <motion.div style={{ x: techX, y: techY }} className="absolute top-[33%]">
                <h2 className="text-5xl md:text-7xl lg:text-[7rem] font-medium text-vhan-navy tracking-tight leading-[0.9]">
                  TECHNOLOGY.
                </h2>
              </motion.div>
              
              <motion.div style={{ x: engX, y: engY }} className="absolute top-[66%]">
                <h2 className="text-5xl md:text-7xl lg:text-[7rem] font-bold text-vhan-navy tracking-tight leading-[0.9]">
                  ENGINEERING.
                </h2>
              </motion.div>
            </div>

            {/* The Reveal */}
            <motion.div 
              style={{ opacity: revealOpacity, y: revealY }}
              className="mt-8 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-end"
            >
              <div className="md:col-span-5 lg:col-span-4">
                <h2 className="text-4xl md:text-6xl font-bold text-vhan-accent tracking-tight leading-none mb-4">
                  VHAN
                </h2>
                <h3 className="text-2xl md:text-3xl font-bold text-vhan-navy tracking-tight leading-[1.1]">
                  WHERE ENERGY <br />
                  MEETS TECHNOLOGY.
                </h3>
              </div>
              <div className="md:col-span-7 lg:col-span-6">
                <p className="text-base md:text-xl text-vhan-steel font-medium leading-relaxed max-w-xl">
                  VHAN designs, integrates and delivers intelligent energy infrastructure for organisations looking beyond conventional solutions.
                </p>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Secondary Identity Strip */}
        <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 shrink-0">
          <motion.div 
            style={{ opacity: revealOpacity }}
            className="border-t border-[#DCE3E8] pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[9px] md:text-[10px] font-bold tracking-widest text-vhan-steel uppercase">
              <span>ENERGY INFRASTRUCTURE</span>
              <span className="text-[#DCE3E8]">/</span>
              <span>ENGINEERING</span>
              <span className="text-[#DCE3E8]">/</span>
              <span>SYSTEM INTEGRATION</span>
              <span className="text-[#DCE3E8]">/</span>
              <span>INTELLIGENT TECHNOLOGY</span>
            </div>
            
            <a href="#solutions" className="text-[10px] font-bold tracking-widest text-vhan-accent uppercase hover:text-vhan-navy transition-colors">
              WHAT WE ENGINEER →
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
