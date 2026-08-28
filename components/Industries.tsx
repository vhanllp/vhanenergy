"use client";

import Image from "next/image";

const industries = [
  {
    id: "01",
    title: "HEAVY INDUSTRY & MANUFACTURING",
    desc: "Robust power systems designed for high-load operations and maximum uptime.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "02",
    title: "LOGISTICS & FLEET OPERATIONS",
    desc: "Scalable EV charging infrastructure engineered for heavy-duty commercial fleets.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "03",
    title: "COMMERCIAL REAL ESTATE",
    desc: "Integrated solar and storage solutions to modernize building energy profiles.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "04",
    title: "DATA CENTERS & TECH",
    desc: "Uninterruptible, clean power architectures for mission-critical infrastructure.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop"
  }
];

export function Industries() {
  return (
    <section className="w-full bg-[#E5E9EC] min-h-screen flex flex-col justify-center py-24 md:py-32">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full">
        
        {/* Intro Header */}
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-[4rem] font-bold text-vhan-navy tracking-tight leading-[1.1] mb-6">
            ENGINEERED FOR <br />
            <span className="text-vhan-accent">EVERY APPLICATION.</span>
          </h2>
          <p className="text-base md:text-lg text-[#55738F] font-medium max-w-xl">
            ETS energy systems are designed to solve the unique operational challenges of the world&apos;s most demanding sectors.
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {industries.map((ind) => (
            <div key={ind.id} className="group relative w-full aspect-[4/3] lg:aspect-[16/10] overflow-hidden rounded-sm cursor-pointer shadow-lg">
              {/* Image */}
              <Image 
                src={ind.image} 
                alt={ind.title} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                unoptimized
              />
              
              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-vhan-navy/90 via-vhan-navy/30 to-transparent transition-colors duration-700 group-hover:via-vhan-navy/50" />
              
              {/* Content */}
              <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end z-10">
                <span className="text-xs font-mono tracking-widest text-vhan-steel uppercase mb-3 block opacity-80 group-hover:opacity-100 transition-opacity">
                  {ind.id}
                </span>
                <h3 className="text-2xl lg:text-4xl font-bold text-white tracking-tight mb-4 group-hover:text-vhan-accent transition-colors duration-300">
                  {ind.title}
                </h3>
                <p className="text-sm md:text-base text-[#DCE3E8] font-medium max-w-md transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                  {ind.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
