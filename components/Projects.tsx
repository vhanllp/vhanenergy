"use client";

import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    id: "P-01",
    title: "Apex Logistics Hub",
    metric: "12MW Solar + Storage",
    location: "Chennai / Logistics",
    year: "2025",
    desc: "Complete energy independence for a 2M sq-ft automated distribution center.",
    image: "/hero_indian_infra.jpg",
    size: "large"
  },
  {
    id: "P-02",
    title: "Nexus Data Campus",
    metric: "99.999% Uptime",
    location: "Bengaluru / Data",
    year: "2024",
    desc: "Mission-critical microgrid integration with advanced real-time failover.",
    image: "/indian_corporate.jpg",
    size: "small"
  },
  {
    id: "P-03",
    title: "Metro Transit Fleet",
    desc: "Scalable DC fast-charging infrastructure supporting 500+ commercial EVs.",
    metric: "400+ Charge Points",
    location: "Tamil Nadu / Mobility",
    year: "2025",
    image: "/indian_battery_storage.jpg",
    size: "small"
  }
];

export function Projects() {
  return (
    <section className="bg-white relative z-30 flex flex-col justify-center py-24 md:py-32 border-t border-[#DCE3E8]">
      <div className="w-full">
      {/* BY THE NUMBERS SECTION */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 mb-20 lg:mb-32">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          <div className="lg:w-1/3 w-full">
            <span className="text-sm font-bold tracking-widest text-ets-navy uppercase mb-4 block border-l-2 border-ets-accent pl-4">Performance Metrics</span>
            <h2 className="text-5xl md:text-6xl font-bold text-ets-navy tracking-tighter leading-[1.05] mb-6">
              PROVEN AT <br/><span className="text-ets-accent">SCALE.</span>
            </h2>
            <p className="text-ets-steel text-lg font-medium leading-relaxed">
              We engineer and deploy critical energy infrastructure for the world&apos;s most demanding industrial operators.
            </p>
          </div>
          
          <div className="lg:w-2/3 w-full grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
            {[
              { label: "CLEAN ENERGY GENERATED", value: "2.4", unit: "GW", desc: "LIFETIME OUTPUT" },
              { label: "CARBON OFFSET", value: "12M", unit: "TONS", desc: "VERIFIED REDUCTION" },
              { label: "FACILITIES POWERED", value: "850+", unit: "", desc: "INDUSTRIAL SCALE" },
            ].map(stat => (
              <div key={stat.label} className="bg-ets-bg p-8 md:p-10 rounded-sm border border-[#DCE3E8]/50 shadow-sm flex flex-col justify-center">
                <span className="text-xs font-bold tracking-widest text-ets-steel uppercase mb-4">{stat.label}</span>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-5xl md:text-6xl font-bold text-ets-navy tracking-tighter">{stat.value}</span>
                  <span className="text-xl font-bold text-ets-accent">{stat.unit}</span>
                </div>
                <span className="text-sm text-ets-steel font-medium">{stat.desc}</span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* BENTO BOX PROJECTS */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="w-full mb-12 flex justify-between items-end">
          <h3 className="text-3xl font-bold text-ets-navy tracking-tight">FEATURED INTEGRATIONS</h3>
          <Link href="/projects" className="text-sm font-bold tracking-widest text-ets-accent hover:text-ets-navy transition-colors uppercase">
            View All Projects →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Large Project (Spans 2 columns on desktop) */}
          <div className="lg:col-span-2 relative aspect-[4/3] lg:aspect-auto lg:h-[600px] rounded-sm overflow-hidden group shadow-lg border border-[#DCE3E8]/50">
            <Image src={projects[0].image} alt={projects[0].title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" unoptimized />
            <div className="absolute inset-0 bg-gradient-to-t from-ets-navy/90 via-ets-navy/30 to-transparent" />
            
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 flex flex-col md:flex-row justify-between md:items-end gap-6 z-10">
              <div className="max-w-xl">
                <span className="text-xs font-mono tracking-widest text-ets-steel mb-4 block">{projects[0].id}</span>
                <h4 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">{projects[0].title}</h4>
                <p className="text-base text-[#DCE3E8] font-medium max-w-md">{projects[0].desc}</p>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">{projects[0].location} / {projects[0].year}</p>
              </div>
              <div className="md:text-right">
                <span className="text-[10px] font-bold tracking-widest text-[#DCE3E8] uppercase block mb-1">KEY METRIC</span>
                <span className="text-2xl md:text-3xl font-bold text-ets-accent">{projects[0].metric}</span>
              </div>
            </div>
          </div>

          {/* 2 Small Projects (Stacked vertically in 1 column) */}
          <div className="flex flex-col gap-6 lg:h-[600px]">
            {projects.slice(1).map((project) => (
              <div key={project.id} className="relative flex-1 aspect-[4/3] lg:aspect-auto rounded-sm overflow-hidden group shadow-lg border border-[#DCE3E8]/50">
                <Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" unoptimized />
                <div className="absolute inset-0 bg-gradient-to-t from-ets-navy/90 via-ets-navy/30 to-transparent" />
                
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex flex-col justify-end z-10 h-full">
                  <span className="text-xs font-mono tracking-widest text-ets-steel mb-2 block">{project.id}</span>
                  <h4 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-3">{project.title}</h4>
                  <p className="text-sm text-[#DCE3E8] font-medium mb-6 line-clamp-2">{project.desc}</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">{project.location} / {project.year}</p>
                  
                  <div className="mt-auto pt-4 border-t border-white/20">
                    <span className="text-[10px] font-bold tracking-widest text-[#DCE3E8] uppercase block mb-1">KEY METRIC</span>
                    <span className="text-xl md:text-2xl font-bold text-ets-accent">{project.metric}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
