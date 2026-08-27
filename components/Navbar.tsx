"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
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
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Logo */}
          <Link href="/" className="z-50 relative flex items-center gap-3">
            <Image src="/logo.png" alt="ETS" width={120} height={32} className="w-auto h-8 md:h-10 object-contain" />
            <span className="text-vhan-navy font-bold text-lg md:text-xl tracking-tighter">Energy Tech Solutions</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-12">
            {[
              { label: "Solutions", href: "/solutions" },
              { label: "Industries", href: "/industries" },
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" }
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-baseline gap-1.5 pb-2 border-b-2 border-transparent transition-colors duration-300 hover:border-vhan-navy/30"
              >
                <span className="text-sm font-semibold tracking-wide text-vhan-navy">{item.label}</span>
              </Link>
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
                { label: "SOLUTIONS", href: "/solutions" },
                { label: "INDUSTRIES", href: "/industries" },
                { label: "ABOUT", href: "/about" },
                { label: "CONTACT", href: "/contact" }
              ].map((item) => (
                <div key={item.label} className="border-b border-[#DCE3E8] pb-6">
                  <Link 
                    href={item.href}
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
