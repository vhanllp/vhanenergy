"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { solutionsData } from "@/lib/data/solutions";
import { industriesData } from "@/lib/data/industries";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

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
          scrolled || activeDropdown
            ? "bg-ets-bg/95 backdrop-blur-md border-b border-[#DCE3E8] py-4"
            : "bg-ets-bg/90 backdrop-blur-md border-b border-ets-line py-4"
          }`}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex justify-between items-center relative">
          
          {/* Logo */}
          <Link href="/" className="z-50 relative flex items-center gap-3">
            <Image src="/logo.png" alt="ETS" width={120} height={32} className="w-auto h-8 md:h-10 object-contain" />
            <span className="hidden text-ets-navy font-semibold text-sm tracking-[0.08em] uppercase md:block">Energy Tech Solutions</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-12 h-full">
            
            {/* Solutions Dropdown */}
            <div 
              className="h-full py-2 cursor-pointer"
              onMouseEnter={() => setActiveDropdown("solutions")}
            >
              <Link href="/solutions" className={`flex items-baseline gap-1.5 pb-2 border-b-2 transition-colors duration-300 ${activeDropdown === "solutions" ? "border-ets-accent" : "border-transparent hover:border-ets-navy/30"}`}>
                <span className="text-sm font-semibold tracking-wide text-ets-navy">Solutions</span>
              </Link>
            </div>

            {/* Industries Dropdown */}
            <div 
              className="h-full py-2 cursor-pointer"
              onMouseEnter={() => setActiveDropdown("industries")}
            >
              <Link href="/industries" className={`flex items-baseline gap-1.5 pb-2 border-b-2 transition-colors duration-300 ${activeDropdown === "industries" ? "border-ets-accent" : "border-transparent hover:border-ets-navy/30"}`}>
                <span className="text-sm font-semibold tracking-wide text-ets-navy">Industries</span>
              </Link>
            </div>

            <Link href="/about" className="flex items-baseline gap-1.5 pb-2 border-b-2 border-transparent transition-colors duration-300 hover:border-ets-navy/30" onMouseEnter={() => setActiveDropdown(null)}>
              <span className="text-sm font-semibold tracking-wide text-ets-navy">About</span>
            </Link>
            <Link href="/contact" className="flex items-baseline gap-1.5 pb-2 border-b-2 border-transparent transition-colors duration-300 hover:border-ets-navy/30" onMouseEnter={() => setActiveDropdown(null)}>
              <span className="text-sm font-semibold tracking-wide text-ets-navy">Contact</span>
            </Link>
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-6 z-50 relative">
            <Link 
              href="/contact"
              className="shimmer hidden lg:inline-flex items-center gap-2 bg-ets-navy text-white px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase hover:bg-ets-accent transition-colors"
            >
              Start a Conversation →
            </Link>
            
            <button 
              className="lg:hidden text-ets-navy focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            >
              <span className="text-sm font-semibold tracking-widest uppercase">
                {mobileMenuOpen ? "×" : "Menu"}
              </span>
            </button>
          </div>
        </div>

        {/* Mega Menu Dropdown Container */}
        <AnimatePresence>
          {activeDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 w-full bg-white border-b border-[#DCE3E8] shadow-2xl overflow-hidden hidden lg:block"
            >
              <div className="max-w-[1600px] mx-auto px-12 py-12">
                
                {activeDropdown === "solutions" && (
                  <div className="grid grid-cols-4 gap-8">
                    {solutionsData.map((item) => (
                      <Link href={`/solutions/${item.slug}`} key={item.slug} className="group flex flex-col gap-4" onClick={() => setActiveDropdown(null)}>
                        <div className="relative w-full aspect-video rounded-sm overflow-hidden bg-ets-bg">
                          <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" unoptimized />
                          <div className="absolute inset-0 bg-ets-navy/10 group-hover:bg-transparent transition-colors" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-ets-navy group-hover:text-ets-accent transition-colors">{item.title}</h4>
                          <p className="text-xs text-ets-steel font-medium mt-1 line-clamp-2">{item.subtitle}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {activeDropdown === "industries" && (
                  <div className="grid grid-cols-4 gap-8">
                    {industriesData.map((item) => (
                      <Link href={`/industries/${item.slug}`} key={item.slug} className="group flex flex-col gap-4" onClick={() => setActiveDropdown(null)}>
                        <div className="relative w-full aspect-video rounded-sm overflow-hidden bg-ets-bg">
                          <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" unoptimized />
                          <div className="absolute inset-0 bg-ets-navy/10 group-hover:bg-transparent transition-colors" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-ets-navy group-hover:text-ets-accent transition-colors">{item.title}</h4>
                          <p className="text-xs text-ets-steel font-medium mt-1 line-clamp-2">{item.subtitle}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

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
            className="fixed inset-0 z-40 bg-ets-bg flex flex-col pt-24 pb-12 px-6 overflow-y-auto"
          >
            <nav className="flex flex-col flex-1 gap-6 mt-8">
              
              <div className="border-b border-[#DCE3E8] pb-6 flex flex-col gap-4">
                <Link href="/solutions" className="text-3xl font-bold tracking-tight text-ets-navy" onClick={() => setMobileMenuOpen(false)}>SOLUTIONS</Link>
                <div className="flex flex-col gap-3 pl-4 border-l-2 border-[#DCE3E8]">
                  {solutionsData.map(item => (
                    <Link key={item.slug} href={`/solutions/${item.slug}`} className="text-base font-bold text-ets-steel" onClick={() => setMobileMenuOpen(false)}>
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border-b border-[#DCE3E8] pb-6 flex flex-col gap-4">
                <Link href="/industries" className="text-3xl font-bold tracking-tight text-ets-navy" onClick={() => setMobileMenuOpen(false)}>INDUSTRIES</Link>
                <div className="flex flex-col gap-3 pl-4 border-l-2 border-[#DCE3E8]">
                  {industriesData.map(item => (
                    <Link key={item.slug} href={`/industries/${item.slug}`} className="text-base font-bold text-ets-steel" onClick={() => setMobileMenuOpen(false)}>
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border-b border-[#DCE3E8] pb-6">
                <Link href="/about" className="text-3xl font-bold tracking-tight text-ets-navy" onClick={() => setMobileMenuOpen(false)}>ABOUT</Link>
              </div>

              <div className="border-b border-[#DCE3E8] pb-6">
                <Link href="/contact" className="text-3xl font-bold tracking-tight text-ets-navy" onClick={() => setMobileMenuOpen(false)}>CONTACT</Link>
              </div>
            </nav>

            <Link 
              href="/contact"
              className="w-full bg-ets-navy text-white py-5 text-center text-sm font-bold tracking-widest uppercase mt-8 hover:bg-ets-accent transition-colors"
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
