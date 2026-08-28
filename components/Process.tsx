"use client";

import Image from "next/image";

const steps = [
  {
    id: "01",
    title: "CONSULT & ARCHITECT",
    description: "We don't just supply equipment. We analyze your operational requirements and design a custom energy blueprint.",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "02",
    title: "ENGINEER & INTEGRATE",
    description: "Seamlessly connecting solar generation, EV infrastructure, and storage into a single unified system.",
    image: "https://images.unsplash.com/photo-1581092335397-9583eb92d232?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "03",
    title: "DEPLOY & OPTIMISE",
    description: "Turnkey delivery followed by intelligent, data-driven monitoring to ensure maximum ROI and zero downtime.",
    image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?q=80&w=1200&auto=format&fit=crop"
  }
];

export function Process() {
  return (
    <section className="relative w-full bg-vhan-bg min-h-screen flex flex-col justify-center py-24 md:py-32">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full">
        
        {/* Header */}
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-[4rem] font-bold text-vhan-navy tracking-tight leading-[1.1] mb-6">
            HOW WE WORK. <br />
            <span className="text-vhan-steel">THE ETS ADVANTAGE.</span>
          </h2>
          <p className="text-base md:text-lg text-[#55738F] max-w-2xl leading-relaxed font-medium">
            We believe true energy transformation requires more than just installing hardware. It requires a holistic, engineered approach to how energy is generated, stored, and consumed.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.id} className="group relative rounded-sm overflow-hidden bg-white shadow-xl border border-[#DCE3E8]/50 flex flex-col h-full">
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image 
                  src={step.image} 
                  alt={step.title} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  unoptimized 
                />
                <div className="absolute inset-0 bg-vhan-navy/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              
              {/* Content Container */}
              <div className="p-8 md:p-10 flex flex-col flex-1 bg-white">
                <span className="text-xs font-mono tracking-widest text-vhan-steel mb-4 block">
                  {step.id}
                </span>
                <h3 className="text-2xl lg:text-3xl font-bold text-vhan-navy tracking-tight leading-[1.1] mb-4 group-hover:text-vhan-accent transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm md:text-base text-[#55738F] leading-relaxed font-medium mt-auto">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
