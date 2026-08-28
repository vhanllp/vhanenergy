import Image from "next/image";

const testimonials = [
  {
    quote: "ETS completely transformed our manufacturing facility. Their solar and storage microgrid integration reduced our energy overhead by 40% while maintaining 99.99% uptime.",
    author: "David Chen",
    role: "VP of Operations, Orion Manufacturing",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop"
  },
  {
    quote: "The speed and scale at which they deployed our commercial EV charging infrastructure was unprecedented. True engineering professionals.",
    author: "Sarah Jenkins",
    role: "Director of Fleet Logistics, Metro Transit",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
  },
  {
    quote: "Their digital energy management platform finally gave us the real-time visibility we needed to hit our enterprise net-zero carbon targets.",
    author: "Michael Roberts",
    role: "Chief Sustainability Officer, Nexus Data",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-vhan-bg border-t border-[#DCE3E8]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        <div className="text-center mb-16 md:mb-24">
          <span className="text-sm font-bold tracking-widest text-vhan-navy uppercase mb-4 block">Client Perspectives</span>
          <h2 className="text-4xl md:text-5xl font-bold text-vhan-navy tracking-tight">TRUSTED BY INDUSTRY LEADERS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-white p-8 md:p-12 shadow-md border border-[#DCE3E8]/50 rounded-sm flex flex-col h-full hover:border-vhan-accent transition-colors">
              <svg className="w-8 h-8 text-vhan-accent mb-6 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-vhan-steel font-medium leading-relaxed mb-8 flex-1">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#DCE3E8]">
                  <Image src={testimonial.image} alt={testimonial.author} fill className="object-cover" unoptimized />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-vhan-navy">{testimonial.author}</h4>
                  <p className="text-xs text-vhan-steel font-medium">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
