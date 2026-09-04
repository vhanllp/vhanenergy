"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "ETS completely transformed our manufacturing facility in Madurai. Their solar integration reduced our energy overhead by 40% while handling TANGEDCO paperwork seamlessly.",
    author: "Karthik R.",
    role: "VP of Operations, Kovai Textiles",
  },
  {
    quote: "The speed and scale at which they deployed our commercial EV charging infrastructure in Chennai was unprecedented. True engineering professionals.",
    author: "Priya S.",
    role: "Director of Fleet Logistics, Metro Transit",
  },
  {
    quote: "Their digital energy management platform finally gave us the real-time visibility we needed to hit our enterprise net-zero carbon targets across our tech parks.",
    author: "Arun M.",
    role: "Chief Sustainability Officer, Nexus Data Park",
  }
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-ets-bg border-t border-[#DCE3E8] overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        <motion.div
          className="text-center mb-16 md:mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sm font-bold tracking-widest text-ets-navy uppercase mb-4 block">Client Perspectives</span>
          <h2 className="text-4xl md:text-5xl font-bold text-ets-navy tracking-tight">TRUSTED BY INDUSTRY LEADERS</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              className="group bg-white p-8 md:p-12 shadow-md border border-[#DCE3E8]/50 rounded-sm flex flex-col h-full hover:shadow-xl hover:-translate-y-1 hover:border-ets-accent/40 transition-all duration-500"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
            >
              {/* Quote icon */}
              <svg className="w-8 h-8 text-ets-accent mb-6 opacity-40 group-hover:opacity-70 transition-opacity duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-ets-steel font-medium leading-relaxed mb-8 flex-1 italic">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-[#DCE3E8]">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-ets-accent/20 bg-ets-navy flex items-center justify-center group-hover:border-ets-accent/60 transition-colors duration-300">
                  <span className="text-white font-bold text-lg">{testimonial.author.charAt(0)}</span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ets-navy">{testimonial.author}</h4>
                  <p className="text-xs text-ets-steel font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
