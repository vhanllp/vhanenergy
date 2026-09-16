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
    image: "/indian_solar_farm.jpg"
  },
  {
    id: "02",
    title: "MOBILITY",
    subtitle: "EV Charging Infrastructure",
    meta: "AC / DC / FLEET",
    image: "/indian_ev_hub.jpg"
  },
  {
    id: "03",
    title: "INTELLIGENCE",
    subtitle: "Energy Management",
    meta: "MONITOR / ANALYSE / OPTIMISE",
    image: "/indian_energy_audit.jpg"
  },
  {
    id: "04",
    title: "INTEGRATION",
    subtitle: "Integrated Energy Systems",
    meta: "DESIGN / INTEGRATE / DEPLOY",
    image: "/indian_smart_city_infrastructure.jpg",
    conclusion: "ONE SYSTEM.\nENGINEERED TO WORK TOGETHER."
  }
];

export function Solutions() {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [trackDistance, setTrackDistance] = useState(0);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const measureTrack = () => {
      if (!viewportRef.current || !trackRef.current) return;
      setTrackDistance(Math.max(0, trackRef.current.scrollWidth - viewportRef.current.clientWidth));
    };

    measureTrack();
    window.addEventListener("resize", measureTrack);
    return () => window.removeEventListener("resize", measureTrack);
  }, [isMobile]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 25,
    restDelta: 0.001
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -trackDistance]);
  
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
      <section className="site-section bg-ets-bg px-6 relative z-40">
        <div className="mb-4">
          <h2 className="section-heading mb-6 text-ets-navy">
            BUILT AROUND<br/>HOW ENERGY<br/>IS USED.
          </h2>
          <p className="text-sm text-ets-navy leading-relaxed max-w-sm">
            ETS delivers engineered energy systems designed around real operational requirements — from generation and mobility to intelligent energy management.
          </p>
        </div>

        <div className="flex flex-col gap-12">
          {PANELS.map((panel) => (
          <div key={panel.id} className="flex flex-col gap-6">
            <div className="image-frame relative w-full aspect-square">
              <Image 
                src={panel.image} 
                alt={panel.title} 
                fill 
                className="object-cover" 
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ets-navy/80 via-transparent to-transparent mix-blend-multiply" />
              <div className="absolute bottom-6 left-6 text-white z-10 flex flex-col">
                <span className="text-xs font-mono tracking-widest mb-2 opacity-80">{panel.id}</span>
                <h3 className="text-4xl font-bold tracking-tighter leading-none relative inline-block">
                  {panel.title}
                  <div className="absolute -bottom-2 left-0 h-[2px] bg-ets-accent w-full" />
                </h3>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-start gap-4 mb-4">
                <div className="text-lg font-bold text-ets-navy">{panel.subtitle}</div>
              </div>
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-ets-accent">
                {panel.meta}
              </div>
              {panel.conclusion && (
                <div className="mt-8 text-xl font-bold text-ets-navy tracking-tight whitespace-pre-line">
                  {panel.conclusion}
                </div>
              )}
            </div>
          </div>
          ))}
        </div>
      </section>
    );
  }

  // DESKTOP SPLIT-SCREEN
  return (
    <section ref={containerRef} className="relative w-full h-[240vh] bg-ets-bg z-40 section-transition">
      <div className="sticky top-0 w-full h-[100dvh] flex overflow-hidden">
        
        {/* LEFT COLUMN (35%) */}
        <div className="w-[35%] h-full flex flex-col justify-center py-16 pl-12 pr-16 shrink-0 relative z-20 bg-ets-bg border-r border-ets-line">
          <div>
            <h2 className="text-5xl 2xl:text-[4.5rem] font-bold text-ets-navy tracking-tight leading-[1.1] mb-8">
              BUILT AROUND<br/>HOW ENERGY<br/>IS USED.
            </h2>
            <p className="text-base text-ets-steel leading-relaxed max-w-md font-medium">
              ETS delivers engineered energy systems designed around real operational requirements — from generation and mobility to intelligent energy management.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN (65%) */}
        <div ref={viewportRef} className="w-[65%] h-full relative overflow-hidden bg-ets-bg">
          <motion.div 
            ref={trackRef}
            className="flex h-full gap-8 py-12 pl-12 pr-12 w-max"
            style={{ x }}
          >
            {PANELS.map((panel, index) => {
              const isActive = activeIndex === index;
              return (
                <div 
                  key={panel.id} 
                  className="relative h-full flex flex-col shrink-0 transition-opacity duration-700"
                  style={{ 
                    width: "clamp(320px, 48vw, 680px)",
                    opacity: isActive ? 1 : 0.4
                  }}
                >
                  {/* Image Container */}
                  <div className="image-frame relative flex-1 w-full mb-8">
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
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-ets-navy/80 via-transparent to-transparent mix-blend-multiply" />
                    
                    {/* Typography overlaid on image */}
                    <div className="absolute bottom-10 left-10 text-white z-10 flex flex-col">
                      <span className="text-sm font-mono tracking-widest mb-4 opacity-80">{panel.id}</span>
                      <h3 className="text-6xl 2xl:text-7xl font-bold tracking-tighter leading-none relative inline-block">
                        {panel.title}
                        {/* Electric Blue Line Interaction */}
                        <motion.div 
                          className="absolute -bottom-4 left-0 h-[3px] bg-ets-accent"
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
                    <div className="text-2xl font-bold text-ets-navy">{panel.subtitle}</div>
                    <div className="text-xs font-bold tracking-[0.2em] text-ets-steel uppercase text-right max-w-[200px]">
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
