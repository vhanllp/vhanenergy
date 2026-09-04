"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const industries = [
  {
    id: "01",
    title: "HEAVY INDUSTRY & MANUFACTURING",
    desc: "Robust power systems designed for high-load operations and maximum uptime.",
    image: "/indian_battery_storage.jpg",
    href: "/industries/agriculture"
  },
  {
    id: "02",
    title: "LOGISTICS & FLEET OPERATIONS",
    desc: "Scalable EV charging infrastructure engineered for heavy-duty commercial fleets.",
    image: "/indian_logistics.jpg",
    href: "/industries/logistics"
  },
  {
    id: "03",
    title: "COMMERCIAL REAL ESTATE",
    desc: "Integrated solar and storage solutions to modernize building energy profiles.",
    image: "/indian_corporate_tech.jpg",
    href: "/industries/commercial-real-estate"
  },
  {
    id: "04",
    title: "DATA CENTERS & TECH",
    desc: "Uninterruptible, clean power architectures for mission-critical infrastructure.",
    image: "/indian_smart_grid.jpg",
    href: "/industries/residential"
  }
];

export function Industries() {
  return (
    <section className="w-full bg-[#E5E9EC] flex flex-col justify-center py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full">
        
        {/* Intro Header */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-[4rem] font-bold text-ets-navy tracking-tight leading-[1.1] mb-6">
            ENGINEERED FOR <br />
            <span className="text-ets-accent">EVERY APPLICATION.</span>
          </h2>
          <p className="text-base md:text-lg text-ets-steel font-medium max-w-xl">
            ETS energy systems are designed to solve the unique operational challenges of the world&apos;s most demanding sectors.
          </p>
        </motion.div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {industries.map((ind, idx) => (
            <motion.div
              key={ind.id}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <Link
                href={ind.href}
                className="group relative w-full aspect-[4/3] lg:aspect-[16/10] overflow-hidden rounded-sm cursor-pointer shadow-lg block hover:shadow-2xl transition-shadow duration-500"
              >
                {/* Image */}
                <Image 
                  src={ind.image} 
                  alt={ind.title} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  unoptimized
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-ets-navy/90 via-ets-navy/30 to-transparent transition-all duration-700 group-hover:from-ets-navy/95 group-hover:via-ets-navy/40" />
                
                {/* Top-right corner accent on hover */}
                <div className="absolute top-0 right-0 w-0 h-[3px] bg-ets-accent group-hover:w-full transition-all duration-500 ease-out" />

                {/* Content */}
                <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end z-10">
                  <span className="text-xs font-mono tracking-widest text-ets-accent/80 uppercase mb-3 block">
                    {ind.id}
                  </span>
                  <h3 className="text-2xl lg:text-4xl font-bold text-white tracking-tight mb-4 group-hover:text-white transition-colors duration-300">
                    {ind.title}
                  </h3>
                  <p className="text-sm md:text-base text-[#DCE3E8] font-medium max-w-md transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                    {ind.desc}
                  </p>
                  {/* Arrow appear on hover */}
                  <div className="flex items-center gap-2 mt-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
                    <span className="text-xs font-bold tracking-widest text-ets-accent uppercase">View Sector</span>
                    <span className="text-ets-accent text-sm">→</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
