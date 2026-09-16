"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const proofPoints = [
  { value: "2.4", unit: "GW", label: "clean energy generated" },
  { value: "850+", unit: "", label: "facilities powered" },
  { value: "99.99", unit: "%", label: "uptime engineered" },
];

export function Hero() {
  return (
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ets-bg pt-24 md:pt-28 lg:pt-24">
        <div className="technical-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] bg-ets-panel/60 lg:block" />

        <div className="relative z-10 mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 gap-8 px-6 pb-8 md:px-12 lg:min-h-0 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:pb-7">
          <motion.div
            className="flex flex-col justify-center py-8 lg:min-h-0 lg:py-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
          >
            <span className="eyebrow mb-5 border-l-2 border-ets-accent pl-4">Energy infrastructure / 01</span>
            <h1 className="display-heading max-w-3xl text-[clamp(2.65rem,6vw,4.75rem)] font-semibold leading-[0.98] text-ets-navy">
              ENERGY SYSTEMS FOR A WORLD THAT CANNOT <span className="text-ets-accent">SLOW DOWN.</span>
            </h1>
            <p className="mt-6 max-w-xl text-sm font-medium leading-relaxed text-ets-steel md:text-base">
              ETS designs and deploys integrated generation, mobility, storage, and intelligence systems around the operational demands of modern enterprise.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/solutions" className="shimmer inline-flex items-center bg-ets-navy px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-ets-accent">
                Explore capabilities <span className="ml-3 text-base">-&gt;</span>
              </Link>
              <Link href="/projects" className="inline-flex items-center border border-ets-navy/20 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ets-navy transition-colors hover:border-ets-navy">
                View deployments
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="image-frame relative min-h-[330px] aspect-[4/3] bg-ets-navy lg:h-full lg:min-h-0 lg:aspect-auto"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          >
            <Image src="/hero_indian_infra.jpg" alt="Industrial energy infrastructure" fill priority sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ets-navy/85 via-ets-navy/10 to-transparent" />
            <div className="absolute left-6 top-6 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-white/70 md:left-8 md:top-8">
              <span className="h-2 w-2 rounded-full bg-ets-signal" />
              System status / operational
            </div>
            <div className="absolute bottom-7 left-6 right-6 border-t border-white/25 pt-5 md:bottom-9 md:left-8 md:right-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">Integrated energy architecture</p>
              <p className="mt-2 max-w-md text-xl font-medium leading-tight text-white md:text-2xl">Generation, storage, mobility, and intelligence in one operating system.</p>
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 border-y border-ets-line bg-white/80">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 divide-y divide-ets-line px-6 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-12">
            {proofPoints.map((point) => (
              <div key={point.label} className="flex items-baseline gap-3 py-4 md:px-7 md:first:pl-0">
                <span className="font-mono text-2xl font-medium tracking-[-0.06em] text-ets-navy">{point.value}</span>
                <span className="font-mono text-sm font-medium text-ets-accent">{point.unit}</span>
                <span className="ml-auto text-right text-[10px] font-semibold uppercase tracking-[0.14em] text-ets-steel">{point.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
