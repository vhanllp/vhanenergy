"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";

const PANELS = [
  {
    id: "01",
    title: "ENERGY",
    subtitle: "Solar & Renewable Systems",
    meta: "ON-GRID / OFF-GRID / HYBRID",
    image: "https://images.unsplash.com/photo-1509391366360-12009a508f73?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "02",
    title: "MOBILITY",
    subtitle: "EV Charging Infrastructure",
    meta: "AC / DC / FLEET",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "03",
    title: "INTELLIGENCE",
    subtitle: "Energy Management",
    meta: "MONITOR / ANALYSE / OPTIMISE",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "04",
    title: "INTEGRATION",
    subtitle: "Integrated Energy Systems",
    meta: "DESIGN / INTEGRATE / DEPLOY",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop",
    conclusion: "ONE SYSTEM.\nENGINEERED TO WORK TOGETHER."
  }
];

export function Solutions() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 25,
    restDelta: 0.001
  });

  // Track translates from 0% to -75% since we have 4 panels and want to stop at the 4th.
  const x = useTransform(smoothProgress, [0, 1], ["0%", "-75%"]);
  
  const [activeIndex, setActiveIndex] = useState(0);
  
  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      if (latest < 0.25) setActiveIndex(0);
      else if (latest < 0.5) setActiveIndex(1);
      else if (latest < 0.75) setActiveIndex(2);
      else setActiveIndex(3);
    });
  }, [scrollYProgress]);

  // MOBILE FALLBACK
  if (isMobile) {
    return (
      <section className="bg-[#F7F9FA] py-24 px-6 flex flex-col gap-16 relative z-40">
        <div className="mb-4">
          <span className="text-xs font-bold tracking-widest text-[#55738F] uppercase mb-6 block">
            03 / SOLUTIONS
          </span>
          <h2 className="text-4xl font-bold text-[#0B1F33] tracking-tight leading-[1.1] mb-6">
            BUILT AROUND<br/>HOW ENERGY<br/>IS USED.
          </h2>
          <p className="text-sm text-[#0B1F33] leading-relaxed max-w-sm">
            ETS delivers engineered energy systems designed around real operational requirements — from generation and mobility to intelligent energy management.
          </p>
        </div>

        {PANELS.map((panel, i) => (
          <div key={panel.id} className="flex flex-col gap-6">
            <div className="relative w-full aspect-square rounded-sm overflow-hidden bg-[#DCE3E8]">
              <Image 
                src={panel.image} 
                alt={panel.title} 
                fill 
                className="object-cover" 
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/80 via-transparent to-transparent mix-blend-multiply" />
              <div className="absolute bottom-6 left-6 text-white z-10 flex flex-col">
                <span className="text-xs font-mono tracking-widest mb-2 opacity-80">{panel.id}</span>
                <h3 className="text-4xl font-bold tracking-tighter leading-none relative inline-block">
                  {panel.title}
                  <div className="absolute -bottom-2 left-0 h-[2px] bg-[#1677FF] w-full" />
                </h3>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-start gap-4 mb-4">
                <div className="text-lg font-bold text-[#0B1F33]">{panel.subtitle}</div>
              </div>
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#1677FF]">
                {panel.meta}
              </div>
              {panel.conclusion && (
                <div className="mt-8 text-xl font-bold text-[#0B1F33] tracking-tight whitespace-pre-line">
                  {panel.conclusion}
                </div>
              )}
            </div>
          </div>
        ))}
      </section>
    );
  }

  // DESKTOP SPLIT-SCREEN
  return (
    <section ref={containerRef} className="relative w-full h-[400vh] bg-[#F7F9FA] z-40">
      <div className="sticky top-0 w-full h-[100dvh] flex overflow-hidden">
        
        {/* LEFT COLUMN (35%) */}
        <div className="w-[35%] h-full flex flex-col justify-between py-24 pl-12 pr-16 shrink-0 relative z-20 bg-[#F7F9FA] shadow-[30px_0_40px_rgba(247,249,250,0.8)] border-r border-[#DCE3E8]/50">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#55738F] uppercase mb-12 block">
              03 / SOLUTIONS
            </span>
            <h2 className="text-5xl 2xl:text-[4.5rem] font-bold text-[#0B1F33] tracking-tight leading-[1.1] mb-8">
              BUILT AROUND<br/>HOW ENERGY<br/>IS USED.
            </h2>
            <p className="text-base text-[#55738F] leading-relaxed max-w-md font-medium">
              ETS delivers engineered energy systems designed around real operational requirements — from generation and mobility to intelligent energy management.
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center gap-4 text-xs font-mono font-bold text-[#55738F]">
            <span>01</span>
            <div className="h-[1px] w-48 bg-[#DCE3E8] relative flex-1">
              <motion.div 
                className="absolute top-[-2px] w-[5px] h-[5px] bg-[#0B1F33] rounded-full transition-none"
                style={{ 
                  left: useTransform(smoothProgress, [0, 1], ["0%", "100%"]) 
                }}
              />
            </div>
            <span>04</span>
          </div>
        </div>

        {/* RIGHT COLUMN (65%) */}
        <div className="w-[65%] h-full relative overflow-hidden bg-[#F7F9FA]">
          <motion.div 
            className="flex h-full py-12 pl-12 w-max"
            style={{ x }}
          >
            {PANELS.map((panel, i) => {
              const isActive = activeIndex === i;
              return (
                <div 
                  key={panel.id} 
                  className="relative h-full flex flex-col shrink-0 mr-12 transition-opacity duration-700"
                  style={{ 
                    width: "48vw", // Takes up about 75% of the 65vw right column
                    opacity: isActive ? 1 : 0.4
                  }}
                >
                  {/* Image Container */}
                  <div className="relative flex-1 w-full rounded-sm overflow-hidden bg-[#DCE3E8] mb-8 shadow-xl">
                    <motion.div 
                      className="absolute inset-0 w-full h-full origin-center"
                      initial={{ scale: 1.05 }}
                      animate={{ scale: isActive ? 1 : 1.05 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    >
                      <Image 
                        src={panel.image} 
                        alt={panel.title} 
                        fill 
                        className="object-cover" 
                        sizes="50vw"
                        unoptimized
                      />
                    </motion.div>
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/80 via-transparent to-transparent mix-blend-multiply" />
                    
                    {/* Typography overlaid on image */}
                    <div className="absolute bottom-10 left-10 text-white z-10 flex flex-col">
                      <span className="text-sm font-mono tracking-widest mb-4 opacity-80">{panel.id}</span>
                      <h3 className="text-6xl 2xl:text-7xl font-bold tracking-tighter leading-none relative inline-block">
                        {panel.title}
                        {/* Electric Blue Line Interaction */}
                        <motion.div 
                          className="absolute -bottom-4 left-0 h-[3px] bg-[#1677FF]"
                          initial={{ width: 0 }}
                          animate={{ width: isActive ? "100%" : "0%" }}
                          transition={{ duration: 0.6, ease: "easeInOut" }}
                        />
                      </h3>
                    </div>

                    {/* Final panel conclusion text */}
                    {panel.conclusion && (
                      <motion.div 
                        className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none bg-black/30"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isActive ? 1 : 0 }}
                        transition={{ duration: 0.8 }}
                      >
                        <div className="text-4xl 2xl:text-5xl font-bold text-white tracking-tight text-center max-w-xl leading-[1.1] drop-shadow-2xl whitespace-pre-line">
                          {panel.conclusion}
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Metadata below the image */}
                  <div className="flex justify-between items-start h-20 px-2">
                    <div className="text-2xl font-bold text-[#0B1F33]">{panel.subtitle}</div>
                    <div className="text-xs font-bold tracking-[0.2em] text-[#55738F] uppercase text-right max-w-[200px]">
                      {panel.meta}
                    </div>
                  </div>

                </div>
              );
            })}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
