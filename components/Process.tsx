"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const steps = [
  {
    id: "01",
    title: "CONSULT & ARCHITECT",
    description: "We don't just supply equipment. We analyze your operational requirements and design a custom energy blueprint suited for the Indian landscape.",
    image: "/indian_corporate_boardroom.jpg"
  },
  {
    id: "02",
    title: "ENGINEER & INTEGRATE",
    description: "Seamlessly connecting solar generation, EV infrastructure, and storage into a single unified system, with full regulatory compliance.",
    image: "/indian_smart_grid.jpg"
  },
  {
    id: "03",
    title: "DEPLOY & OPTIMISE",
    description: "Turnkey delivery followed by intelligent, data-driven monitoring to ensure maximum ROI and zero downtime.",
    image: "/indian_energy_audit.jpg"
  }
];

export function Process() {
  return (
    <section className="relative w-full bg-ets-bg flex flex-col justify-center py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full">
        
        {/* Header */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-[4rem] font-bold text-ets-navy tracking-tight leading-[1.1] mb-6">
            HOW WE WORK. <br />
            <span className="text-ets-steel">THE ETS ADVANTAGE.</span>
          </h2>
          <p className="text-base md:text-lg text-ets-steel max-w-2xl leading-relaxed font-medium">
            We believe true energy transformation requires more than just installing hardware. It requires a holistic, engineered approach to how energy is generated, stored, and consumed.
          </p>
        </motion.div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={step.id}
              className="group relative rounded-sm overflow-hidden bg-white shadow-xl border border-[#DCE3E8]/50 flex flex-col h-full hover:shadow-2xl hover:-translate-y-1 transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image 
                  src={step.image} 
                  alt={step.title} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  unoptimized 
                />
                <div className="absolute inset-0 bg-ets-navy/10 group-hover:bg-transparent transition-colors duration-500" />
                {/* Step number overlay */}
                <div className="absolute top-6 left-6 w-10 h-10 bg-ets-navy/80 backdrop-blur-sm flex items-center justify-center rounded-sm">
                  <span className="text-xs font-mono font-bold tracking-widest text-white">{step.id}</span>
                </div>
              </div>
              
              {/* Content Container */}
              <div className="p-8 md:p-10 flex flex-col flex-1 bg-white">
                <h3 className="text-2xl lg:text-3xl font-bold text-ets-navy tracking-tight leading-[1.1] mb-4 group-hover:text-ets-accent transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-sm md:text-base text-ets-steel leading-relaxed font-medium mt-auto">
                  {step.description}
                </p>
                {/* Bottom accent line that grows on hover */}
                <div className="mt-8 h-[2px] w-0 bg-ets-accent group-hover:w-full transition-all duration-700 ease-out" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
