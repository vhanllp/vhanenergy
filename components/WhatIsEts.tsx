"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export function WhatIsEts() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Vertical wipe animations
  const section1Y = useTransform(scrollYProgress, [0, 0.33], ["0%", "-100%"]);
  const section2Y = useTransform(scrollYProgress, [0, 0.33, 0.66], ["100%", "0%", "-100%"]);
  const section3Y = useTransform(scrollYProgress, [0.33, 0.66, 1], ["100%", "0%", "0%"]);

  return (
    <section ref={containerRef} className="relative w-full h-[300vh] bg-white">
      <div className="sticky top-0 w-full h-[100dvh] overflow-hidden bg-white">
        
        {/* Absolute Background Structural Grid */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.03] z-0"
          style={{
            backgroundImage: 'linear-gradient(#0B1F33 1px, transparent 1px), linear-gradient(90deg, #0B1F33 1px, transparent 1px)',
            backgroundSize: '100px 100px'
          }}
        />

        {/* SECTION 1: ENERGY */}
        <motion.div 
          className="absolute inset-0 z-10 flex flex-col md:flex-row items-center justify-center p-6 md:p-12 bg-white"
          style={{ y: section1Y }}
        >
          <div className="w-full max-w-[1600px] flex flex-col md:flex-row items-center gap-12 lg:gap-24">
            <div className="flex-1">
              <span className="text-xs font-bold tracking-widest text-vhan-steel uppercase mb-6 block border-l-2 border-vhan-accent pl-4">Core Capability 01</span>
              <h2 className="text-6xl md:text-8xl lg:text-[9rem] font-bold text-vhan-navy tracking-tighter leading-none mb-8">
                ENERGY.
              </h2>
              <p className="text-xl md:text-2xl text-[#55738F] font-medium leading-relaxed max-w-xl">
                We architect high-capacity renewable infrastructure—from commercial solar arrays to advanced energy storage—designed strictly for industrial scale.
              </p>
            </div>
            <div className="flex-1 relative w-full aspect-square md:aspect-[4/3] bg-[#F7F9FA] rounded-sm overflow-hidden border border-[#DCE3E8]/50 shadow-2xl">
              <Image src="https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?q=80&w=2000&auto=format&fit=crop" alt="Energy Infrastructure" fill className="object-cover mix-blend-multiply opacity-90" unoptimized />
            </div>
          </div>
        </motion.div>

        {/* SECTION 2: TECH */}
        <motion.div 
          className="absolute inset-0 z-20 flex flex-col md:flex-row items-center justify-center p-6 md:p-12 bg-[#F7F9FA]"
          style={{ y: section2Y }}
        >
          <div className="w-full max-w-[1600px] flex flex-col md:flex-row-reverse items-center gap-12 lg:gap-24">
            <div className="flex-1">
              <span className="text-xs font-bold tracking-widest text-vhan-steel uppercase mb-6 block border-l-2 border-vhan-accent pl-4">Core Capability 02</span>
              <h2 className="text-6xl md:text-8xl lg:text-[9rem] font-bold text-vhan-navy tracking-tighter leading-none mb-8">
                TECH.
              </h2>
              <p className="text-xl md:text-2xl text-[#55738F] font-medium leading-relaxed max-w-xl">
                Hardware is only half the solution. We build the intelligent software layer that monitors, analyzes, and optimizes your entire energy ecosystem in real-time.
              </p>
            </div>
            <div className="flex-1 relative w-full aspect-square md:aspect-[4/3] bg-white rounded-sm overflow-hidden border border-[#DCE3E8]/50 shadow-2xl">
              <Image src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop" alt="Technology" fill className="object-cover mix-blend-multiply opacity-90" unoptimized />
            </div>
          </div>
        </motion.div>

        {/* SECTION 3: ENGINEERING */}
        <motion.div 
          className="absolute inset-0 z-30 flex flex-col md:flex-row items-center justify-center p-6 md:p-12 bg-vhan-navy text-white"
          style={{ y: section3Y }}
        >
          <div className="w-full max-w-[1600px] flex flex-col md:flex-row items-center gap-12 lg:gap-24">
            <div className="flex-1">
              <span className="text-xs font-bold tracking-widest text-vhan-steel uppercase mb-6 block border-l-2 border-vhan-accent pl-4">Core Capability 03</span>
              <h2 className="text-6xl md:text-8xl lg:text-[9rem] font-bold text-white tracking-tighter leading-none mb-8">
                ENGINEERING.
              </h2>
              <p className="text-xl md:text-2xl text-[#DCE3E8] font-medium leading-relaxed max-w-xl">
                We don&apos;t just supply parts. We seamlessly integrate generation, mobility, and storage into a unified system engineered around how your business operates.
              </p>
            </div>
            <div className="flex-1 relative w-full aspect-square md:aspect-[4/3] bg-[#050B14] rounded-sm overflow-hidden border border-vhan-steel/20 shadow-2xl">
              <Image src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop" alt="Engineering" fill className="object-cover mix-blend-luminosity opacity-60" unoptimized />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
