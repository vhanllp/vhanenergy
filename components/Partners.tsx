"use client";

import { motion } from "framer-motion";

const partners = [
  "SIEMENS", "ABB", "SCHNEIDER ELECTRIC", "TESLA COMMERCIAL", 
  "CHARGEPOINT", "ENPHASE", "SUNPOWER", "FLUENCE"
];

export function Partners() {
  return (
    <section className="w-full bg-white py-8 border-b border-[#DCE3E8] overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-16">
        <span className="text-xs font-bold tracking-widest text-vhan-navy uppercase whitespace-nowrap shrink-0">
          Trusted Tech Partners
        </span>
        
        {/* Marquee Container */}
        <div className="relative flex overflow-hidden flex-1 w-full mask-image-linear-light">
          <motion.div
            className="flex whitespace-nowrap gap-16 md:gap-32 items-center"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
              },
            }}
          >
            {/* Double the array for seamless looping */}
            {[...partners, ...partners].map((partner, index) => (
              <span key={index} className="text-lg md:text-xl font-bold text-vhan-steel/40 tracking-widest uppercase">
                {partner}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
      
      {/* Inline style for the fading mask effect */}
      <style dangerouslySetInnerHTML={{__html: `
        .mask-image-linear-light {
          -webkit-mask-image: linear-gradient(to right, transparent, white 10%, white 90%, transparent);
          mask-image: linear-gradient(to right, transparent, white 10%, white 90%, transparent);
        }
      `}} />
    </section>
  );
}
