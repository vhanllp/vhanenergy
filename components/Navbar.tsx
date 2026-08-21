"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-vhan-bg/90 backdrop-blur-md border-b border-[#DCE3E8] py-4"
            : "bg-transparent py-6"
        }`}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Logo */}
          <Link href="/" className="z-50 relative flex items-center">
            <Image src="/logo.png" alt="ETS" width={120} height={32} className="w-auto h-8 md:h-10 object-contain" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-12">
            {[
              { label: "Solutions" },
              { label: "Industries" },
              { label: "Capabilities" },
              { label: "About" }
            ].map((item) => (
              <div
                key={item.label}
                className="relative group cursor-pointer"
                onMouseEnter={() => setActiveDropdown(item.label)}
              >
                <div className="flex items-baseline gap-1.5 pb-2 border-b-2 border-transparent transition-colors duration-300 hover:border-vhan-navy/30">
                  <span className="text-sm font-semibold tracking-wide text-vhan-navy">{item.label}</span>
                </div>
              </div>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-6 z-50 relative">
            <Link 
              href="/contact"
              className="hidden lg:inline-flex items-center gap-2 bg-vhan-accent text-white px-6 py-3 rounded-[4px] text-xs font-semibold tracking-widest uppercase hover:bg-[#105ECC] transition-colors"
            >
              Start a Conversation →
            </Link>
            
            <button 
              className="lg:hidden text-vhan-navy focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="text-sm font-semibold tracking-widest uppercase">
                {mobileMenuOpen ? "×" : "Menu"}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Mega Dropdowns */}
        <AnimatePresence>
          {activeDropdown === "Solutions" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute top-full left-0 w-full bg-vhan-bg border-b border-[#DCE3E8] shadow-sm overflow-hidden"
            >
              <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-16 flex gap-24">
                
                <div className="flex-1 grid grid-cols-2 gap-x-12 gap-y-10">
                  {[
                    { id: "01", title: "ENERGY GENERATION", desc: "Solar & renewable energy systems" },
                    { id: "02", title: "EV INFRASTRUCTURE", desc: "Charging & mobility infrastructure" },
                    { id: "03", title: "ENERGY STORAGE", desc: "Battery & hybrid systems" },
                    { id: "04", title: "ENERGY MANAGEMENT", desc: "Monitoring, intelligence & optimisation" },
                    { id: "05", title: "INTEGRATED SYSTEMS", desc: "Engineered energy ecosystems" }
                  ].map(sol => (
                    <div key={sol.id} className="group cursor-pointer">
                      <span className="block text-[10px] text-vhan-steel font-mono mb-2">{sol.id}</span>
                      <h4 className="text-sm font-bold tracking-widest text-vhan-navy mb-1 group-hover:text-vhan-accent transition-colors">{sol.title}</h4>
                      <p className="text-xs text-[#17212B]">{sol.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="w-[300px] border-l border-[#DCE3E8] pl-12 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-vhan-navy leading-tight mb-4">
                    ENGINEERED <br/> AROUND YOUR <br/> REQUIREMENTS.
                  </h3>
                  <p className="text-sm text-[#17212B] mb-8">Every energy system is different.</p>
                  <Link href="/solutions" className="text-xs font-semibold tracking-widest uppercase text-vhan-accent hover:text-vhan-navy transition-colors">
                    Explore Solutions →
                  </Link>
                </div>
              </div>
            </motion.div>
          )}

          {activeDropdown === "Industries" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute top-full left-0 w-full bg-vhan-bg border-b border-[#DCE3E8] shadow-sm"
            >
              <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-12 flex gap-12">
                {["Industrial", "Commercial", "Infrastructure", "Mobility", "Energy-Intensive Operations"].map(ind => (
                  <Link href="#" key={ind} className="text-sm font-semibold tracking-wide text-vhan-navy hover:text-vhan-accent transition-colors">
                    {ind}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}

          {activeDropdown === "Capabilities" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute top-full left-0 w-full bg-vhan-bg border-b border-[#DCE3E8] shadow-sm"
            >
              <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-12 flex gap-12">
                {["Engineering & Design", "System Integration", "Energy Intelligence", "Project Deployment", "Operations & Optimisation"].map(cap => (
                  <Link href="#" key={cap} className="text-sm font-semibold tracking-wide text-vhan-navy hover:text-vhan-accent transition-colors">
                    {cap}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}

          {activeDropdown === "About" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute top-full left-0 w-full bg-vhan-bg border-b border-[#DCE3E8] shadow-sm"
            >
              <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-12 flex gap-12">
                {["ETS", "Our Approach", "Projects", "Contact"].map(ab => (
                  <Link href="#" key={ab} className="text-sm font-semibold tracking-wide text-vhan-navy hover:text-vhan-accent transition-colors">
                    {ab}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu Fullscreen Takeover */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-vhan-bg flex flex-col pt-24 pb-12 px-6"
          >
            <nav className="flex flex-col flex-1 gap-6 mt-8">
              {[
                { label: "SOLUTIONS" },
                { label: "INDUSTRIES" },
                { label: "CAPABILITIES" },
                { label: "ABOUT" }
              ].map((item) => (
                <div key={item.label} className="border-b border-[#DCE3E8] pb-6">
                  <Link 
                    href={`/${item.label.toLowerCase()}`}
                    className="text-4xl font-bold tracking-tight text-vhan-navy"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </div>
              ))}
            </nav>

            <Link 
              href="/contact"
              className="w-full bg-vhan-navy text-white py-5 text-center text-sm font-bold tracking-widest uppercase mt-8 hover:bg-vhan-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              START A CONVERSATION →
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
