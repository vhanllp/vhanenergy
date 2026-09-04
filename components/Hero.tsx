"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  const [phase, setPhase] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    // Phase 0: White screen for a split second, then line appears.
    const t1 = setTimeout(() => setPhase(1), 500);
    
    // Phase 1: Preloader finishes, line extends, transition to Hero (Phase 2)
    const t2 = setTimeout(() => setPhase(2), 3200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    // Lock scrolling while preloader is active
    if (phase < 2) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  return (
    <div className="relative w-full h-[100dvh] min-h-[700px] bg-ets-bg flex flex-col pt-8 md:pt-16 pb-6 overflow-hidden">
      
      {/* 
        PRELOADER FULLSCREEN TAKEOVER
        This completely obscures the Navbar and Footer during Phase 0 & 1
      */}
      <AnimatePresence>
        {phase < 2 && (
          <motion.div 
            className="fixed inset-0 z-[100] bg-ets-bg"
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        )}
      </AnimatePresence>
      
      {/* 
        PRELOADER HORIZONTAL LINE 
        Starts in the middle, then moves to become the top structural border of the Hero
      */}
      <motion.div 
        className="fixed left-0 w-full h-px bg-ets-steel/20 z-[101]"
        initial={{ scaleX: 0, originX: 0, top: "50%" }}
        animate={
          phase === 0 ? { scaleX: 0, top: "50%" } : 
          phase === 1 ? { scaleX: 1, top: "50%" } : 
          { scaleX: 1, top: "6rem", opacity: 0 } // Fades out as the actual border of the hero takes over
        }
        transition={{ 
          scaleX: { duration: 1.5, ease: [0.25, 1, 0.5, 1] },
          top: { duration: 1.2, ease: [0.25, 1, 0.5, 1], delay: 0.2 },
          opacity: { duration: 0.5, delay: 1.2 }
        }}
      />

      {/* The Traveling Electric Point (Preloader Only) */}
      <AnimatePresence>
        {phase < 2 && (
          <motion.div 
            className="fixed top-[50%] -translate-y-1/2 w-1.5 h-1.5 bg-ets-accent rounded-full z-[102] shadow-[0_0_8px_rgba(22,119,255,0.6)]"
            initial={{ left: "0%" }}
            animate={{ left: phase >= 1 ? "100%" : "0%" }}
            transition={{ duration: 2, ease: [0.25, 1, 0.5, 1], delay: 0.2 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      {/* Preloader Composition (ETS Wordmark) */}
      <AnimatePresence>
        {phase === 1 && (
          <motion.div 
            className="fixed inset-0 flex flex-col items-center justify-center z-[101] pointer-events-none mt-[-5%]"
            exit={{ opacity: 0, y: -20, transition: { duration: 0.8, ease: "easeOut" } }}
          >
            <div className="overflow-hidden pb-4">
              <motion.div 
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: [0.25, 1, 0.5, 1], delay: 0.7 }}
              >
                <Image src="/logo.png" alt="ETS" width={400} height={120} className="w-auto h-20 md:h-32 object-contain" priority />
              </motion.div>
            </div>
            
            <div className="overflow-hidden mt-6">
              <motion.p 
                className="text-sm md:text-base text-ets-steel tracking-[0.3em] font-medium uppercase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
              >
                Energy Tech Solutions
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 
        HERO COMPOSITION (Phase 2) 
      */}
      <AnimatePresence>
        {phase === 2 && (
          <motion.div 
            className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col flex-1 min-h-0 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 flex-1 min-h-0">
              
              {/* Left Column: Typography */}
              <div className="flex flex-col justify-center flex-1 py-4 lg:pr-12">
                <span className="text-sm font-bold tracking-widest text-ets-navy uppercase mb-6 block border-l-2 border-ets-accent pl-4">Industrial Grade Architecture</span>
                
                <motion.h1 
                  className="text-5xl md:text-6xl lg:text-[5rem] font-bold text-ets-navy tracking-tighter leading-[1.05] mb-8"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: [0.25, 1, 0.5, 1], delay: 0.4 }}
                >
                  WE ENGINEER <br />
                  WHAT POWERS <br />
                  <span className="text-ets-accent">PROGRESS.</span>
                </motion.h1>

                <motion.p 
                  className="text-base md:text-lg text-ets-steel font-medium leading-relaxed max-w-xl mb-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                >
                  ETS designs and delivers integrated energy infrastructure across high-capacity generation, EV mobility, and intelligent energy management — engineered specifically around the operational demands of the modern Indian enterprise.
                </motion.p>

                <motion.div 
                  className="flex flex-wrap gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1 }}
                >
                  <Link href="/solutions" className="px-8 py-4 bg-ets-navy text-white text-xs md:text-sm font-bold tracking-widest hover:bg-ets-accent transition-colors duration-300 inline-block text-center shadow-lg uppercase">
                    Explore Capabilities
                  </Link>
                  <Link href="/contact" className="px-8 py-4 border-2 border-ets-navy/10 text-ets-navy text-xs md:text-sm font-bold tracking-widest hover:border-ets-navy transition-colors duration-300 inline-block text-center uppercase">
                    Start a Conversation
                  </Link>
                </motion.div>
              </div>

              {/* Right Column: Cinematic Visual */}
              <motion.div 
                className="relative w-full h-[45vh] lg:h-auto lg:flex-1 rounded-sm overflow-hidden mt-4 lg:mt-0"
                style={{ minHeight: 0 }}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.6 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="/hero_indian_infra.jpg" 
                  alt="Industrial Energy Infrastructure" 
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Dark structural overlay to make edges soft */}
                <div className="absolute inset-0 bg-gradient-to-t from-ets-navy/20 via-transparent to-transparent mix-blend-multiply" />

              </motion.div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
