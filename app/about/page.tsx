"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-ets-bg text-ets-navy overflow-hidden">
      
      {/* SECTION 1: Dynamic Hero (Light Mode, Corporate & Techy) */}
      <section className="relative w-full min-h-[70vh] flex flex-col justify-center pt-32 pb-24 border-b border-[#DCE3E8] bg-white">
        {/* Subtle grid background to look techy but clean */}
        <div className="absolute inset-0 opacity-[0.2] pointer-events-none" style={{ backgroundImage: "linear-gradient(#DCE3E8 1px, transparent 1px), linear-gradient(90deg, #DCE3E8 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        
        <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <span className="text-sm font-bold tracking-widest text-ets-accent uppercase mb-6 block border-l-2 border-ets-accent pl-4 bg-ets-bg inline-block pr-4">VHAN Enterprises</span>
              <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-bold tracking-tight leading-[1.05] max-w-4xl text-ets-navy">
                ENGINEERING THE <br />
                <span className="text-ets-steel">FUTURE OF ENERGY.</span>
              </h1>
              <p className="text-lg md:text-xl text-ets-steel font-medium max-w-xl mt-8 leading-relaxed">
                We are a collective of engineers, architects, and technologists dedicated to building the physical and digital infrastructure that powers the modern industrial world.
              </p>
            </motion.div>

            <motion.div 
              className="relative aspect-square md:aspect-[4/3] lg:aspect-auto lg:h-[600px] rounded-sm overflow-hidden shadow-[0_20px_50px_rgba(8,20,33,0.1)] border border-[#DCE3E8]"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            >
              <Image 
                src="/hero_indian_infra.jpg" 
                alt="Corporate Leadership" 
                fill 
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 2: Corporate Identity (Dedicated, Light Mode) */}
      <section className="py-24 md:py-32 bg-ets-bg border-b border-[#DCE3E8]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-bold tracking-widest text-ets-steel uppercase mb-4 block">Corporate Structure</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-ets-navy">VHAN ENTERPRISES LLP</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="bg-white p-10 border border-[#DCE3E8] rounded-sm shadow-sm flex flex-col justify-center items-center text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="text-xs font-bold tracking-widest text-ets-accent uppercase mb-4">Entity Type</span>
              <p className="text-2xl font-bold text-ets-navy">Limited Liability Partnership</p>
            </motion.div>

            <motion.div 
              className="bg-white p-10 border border-[#DCE3E8] rounded-sm shadow-sm flex flex-col justify-center items-center text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <span className="text-xs font-bold tracking-widest text-ets-accent uppercase mb-4">Global Headquarters</span>
              <p className="text-2xl font-bold text-ets-navy">Madurai, Tamil Nadu</p>
            </motion.div>

            <motion.div 
              className="bg-white p-10 border border-[#DCE3E8] rounded-sm shadow-sm flex flex-col justify-center items-center text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <span className="text-xs font-bold tracking-widest text-ets-accent uppercase mb-4">Corporate Status</span>
              <div className="flex items-center gap-3 mt-1">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <p className="text-2xl font-bold text-ets-navy">Active</p>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* SECTION 3: Vision & Mission (Dedicated, Light Mode) */}
      <section className="py-24 md:py-32 bg-white border-b border-[#DCE3E8]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            <div className="lg:col-span-4 lg:sticky lg:top-40 self-start">
              <span className="text-xs font-bold tracking-widest text-ets-steel uppercase mb-4 block">Strategic Alignment</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-ets-navy mb-6">OUR MANDATE.</h2>
              <p className="text-lg text-ets-steel font-medium leading-relaxed">
                We bring together innovative technologies across three core pillars: Clean Energy, the EV Future, and Digital Sustainability.
              </p>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-12">
              <motion.div 
                className="bg-ets-bg p-12 border-l-4 border-ets-accent rounded-r-sm shadow-sm"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-2xl font-bold mb-4 text-ets-navy">The Vision</h3>
                <p className="text-xl text-ets-steel leading-relaxed font-medium">
                  VHAN Enterprises LLP is dedicated to driving transition toward sustainable power and mobility, ensuring global operational resilience.
                </p>
              </motion.div>

              <motion.div 
                className="bg-ets-bg p-12 border-l-4 border-ets-accent rounded-r-sm shadow-sm"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl font-bold mb-4 text-ets-navy">Our Mission</h3>
                <p className="text-xl text-ets-steel leading-relaxed font-medium">
                  To build a greener and smarter future by empowering homes, businesses, and industries with reliable and intelligent clean energy technologies.
                </p>
              </motion.div>

              <motion.div 
                className="bg-ets-bg p-12 border-l-4 border-ets-accent rounded-r-sm shadow-sm"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h3 className="text-2xl font-bold mb-4 text-ets-navy">Execution Strategy</h3>
                <p className="text-xl text-ets-steel leading-relaxed font-medium">
                  We combine innovation and reliability to ensure our clients meet their environmental and financial goals. Our systems are built for the future, helping organisations reduce their carbon footprints through measurable CO₂ reduction strategies and intelligent energy management.
                </p>
              </motion.div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 4: Bento Box Competencies (Light Mode, Corporate) */}
      <section className="py-24 md:py-32 bg-ets-bg border-b border-[#DCE3E8]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          
          <motion.div 
            className="mb-16 md:mb-24 text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-bold tracking-widest text-ets-accent uppercase mb-4 block">Competencies</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-ets-navy">ENGINEERING PHILOSOPHY</h2>
            <p className="text-xl text-ets-steel leading-relaxed font-medium">
              We approach every project with uncompromising standards. The transition to sustainable energy requires rigorous execution and massive operational scale.
            </p>
          </motion.div>

          {/* Text-driven Competencies Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
            
            <motion.div 
              className="flex flex-col border-t border-[#DCE3E8] pt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-sm font-bold tracking-widest text-ets-accent uppercase">01</span>
                <h3 className="text-2xl font-bold text-ets-navy">Safety First</h3>
              </div>
              <p className="text-lg text-ets-steel font-medium leading-relaxed">
                We adhere to the highest global safety standards in every deployment, ensuring zero harm to our teams and your operations. Risk mitigation is engineered into every circuit.
              </p>
            </motion.div>

            <motion.div 
              className="flex flex-col border-t border-[#DCE3E8] pt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-sm font-bold tracking-widest text-ets-accent uppercase">02</span>
                <h3 className="text-2xl font-bold text-ets-navy">Innovation</h3>
              </div>
              <p className="text-lg text-ets-steel font-medium leading-relaxed">
                We constantly evaluate and integrate emerging technologies to keep your infrastructure ahead of the technological curve, preventing rapid obsolescence.
              </p>
            </motion.div>

            <motion.div 
              className="flex flex-col border-t border-[#DCE3E8] pt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-sm font-bold tracking-widest text-ets-accent uppercase">03</span>
                <h3 className="text-2xl font-bold text-ets-navy">Reliability</h3>
              </div>
              <p className="text-lg text-ets-steel font-medium leading-relaxed">
                Our systems are engineered for maximum uptime, supporting the most demanding mission-critical operations globally. We don't compromise on component quality.
              </p>
            </motion.div>

            <motion.div 
              className="flex flex-col border-t border-[#DCE3E8] pt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-sm font-bold tracking-widest text-ets-accent uppercase">04</span>
                <h3 className="text-2xl font-bold text-ets-navy">Operational Scale</h3>
              </div>
              <p className="text-lg text-ets-steel font-medium leading-relaxed">
                We leverage VHAN Enterprises' massive supply chain and capacity to deploy wide-scale infrastructure projects rapidly, without sacrificing engineering precision.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 5: Data-Dashboard Pedigree (Light Mode) */}
      <section className="py-24 md:py-32 bg-white relative overflow-hidden">
        
        <div className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
            
            {/* Pedigree Intro */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <span className="text-xs font-bold tracking-widest text-ets-accent uppercase mb-6 block border-l-2 border-ets-accent pl-4">Engineering Leadership</span>
              <motion.h2 
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 text-ets-navy"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                HUMAN <br /> CAPITAL.
              </motion.h2>
              <motion.p 
                className="text-lg md:text-xl text-ets-steel font-medium leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Technology is only as capable as the minds that deploy it. Our engineering roster includes former national grid operators, aerospace systems architects, and tier-1 data center engineers.
              </motion.p>
            </div>

            {/* Stats Dashboard */}
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {[
                  { value: "50+", label: "Senior Electrical Engineers" },
                  { value: "100%", label: "In-House Architecture" },
                  { value: "24/7", label: "Regulatory Compliance" },
                  { value: "ISO", label: "Certified Operations" }
                ].map((stat, i) => (
                  <motion.div 
                    key={stat.label}
                    className="bg-ets-bg border border-[#DCE3E8] p-8 rounded-sm hover:border-ets-accent transition-colors duration-300 shadow-sm"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <span className="text-4xl md:text-5xl font-bold text-ets-navy block mb-2">{stat.value}</span>
                    <span className="text-sm font-bold tracking-widest uppercase text-ets-steel">{stat.label}</span>
                  </motion.div>
                ))}

              </div>

              {/* Certifications Row */}
              <motion.div 
                className="mt-12 pt-12 border-t border-[#DCE3E8]"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <span className="text-xs font-bold tracking-widest text-ets-steel uppercase mb-6 block">Global Standards Compliant</span>
                <div className="flex flex-wrap gap-x-12 gap-y-6">
                  <div>
                    <h4 className="text-xl font-bold mb-1 text-ets-navy">ISO 9001:2015</h4>
                    <p className="text-xs text-ets-steel">Quality Management</p>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1 text-ets-navy">ISO 14001:2015</h4>
                    <p className="text-xs text-ets-steel">Environmental</p>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1 text-ets-navy">ISO 45001:2018</h4>
                    <p className="text-xs text-ets-steel">Occupational Health</p>
                  </div>
                </div>
              </motion.div>

            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
