"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { solutionsData } from "@/lib/data/solutions";

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-ets-bg text-ets-navy">
      {/* Hero Section */}
      <section className="page-hero relative w-full flex items-end border-b border-ets-line">
        <div className="absolute inset-0 bg-white z-0">
          <Image 
            src="/indian_smart_city_infrastructure.jpg" 
            alt="Solutions Hero" 
            fill 
            className="object-cover opacity-30 mix-blend-luminosity"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ets-bg via-transparent to-transparent" />
        </div>
        <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-12">
          <span className="text-sm font-bold tracking-widest text-ets-navy uppercase mb-4 block">Our Expertise</span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] max-w-4xl text-ets-navy">
            INTEGRATED SYSTEMS.<br />
            <span className="text-ets-accent">ENGINEERED FOR SCALE.</span>
          </h1>
          <p className="text-lg text-ets-steel font-medium max-w-2xl mt-6 leading-relaxed">
            We deliver engineered energy systems designed around real operational requirements — from generation and mobility to intelligent energy management.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="site-section bg-ets-bg section-transition">
        <div className="section-shell content-stack">
          {solutionsData.map((solution, index) => (
            <motion.div
              key={solution.slug}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-10 lg:gap-16`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
            >
              
              <Link href={`/solutions/${solution.slug}`} className="image-frame group flex-1 relative w-full aspect-[16/10] md:aspect-[21/9] lg:aspect-[16/10] block">
                <Image src={solution.image} alt={solution.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" unoptimized />
                <div className="absolute inset-0 bg-ets-navy/20 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500" />
                {/* Top accent bar */}
                <div className="absolute top-0 left-0 w-0 h-[3px] bg-ets-accent group-hover:w-full transition-all duration-500 ease-out" />
                <div className="absolute bottom-6 right-6 bg-ets-navy text-white px-6 py-3 font-bold text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 shimmer">
                  Explore →
                </div>
              </Link>
              
              <div className="flex-1 flex flex-col justify-center">
                <span className="text-sm font-bold tracking-widest text-ets-steel uppercase mb-4 block border-l-2 border-ets-accent pl-4">{solution.subtitle}</span>
                <h2 className="text-4xl md:text-5xl font-bold text-ets-navy tracking-tight leading-[1.1] mb-6">
                  {solution.title}
                </h2>
                <p className="text-lg text-ets-steel leading-relaxed font-medium mb-6">
                  {solution.challenge}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {solution.architecture.configurations.map((config) => (
                    <span
                      key={config.name}
                      className="font-mono text-[11px] tracking-wider uppercase px-3 py-1.5 border border-ets-line bg-white text-ets-navy"
                    >
                      {config.name}
                    </span>
                  ))}
                </div>
                
                <Link href={`/solutions/${solution.slug}`} className="group/link inline-flex items-center gap-3 text-sm font-bold tracking-widest text-ets-navy uppercase hover:text-ets-accent transition-colors underline-grow">
                  Explore Solution <span className="text-xl group-hover/link:translate-x-1 transition-transform inline-block">→</span>
                </Link>
              </div>
              
            </motion.div>
          ))}
        </div>
      </section>

    </main>
  );
}
