import Image from "next/image";

export function Footprint() {
  return (
    <section className="bg-vhan-bg py-24 md:py-32">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <div className="flex-1 w-full relative aspect-square md:aspect-[4/3] rounded-sm overflow-hidden shadow-2xl border border-vhan-steel/20">
            <Image 
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1600&auto=format&fit=crop" 
              alt="Global Supply Chain and Logistics" 
              fill 
              className="object-cover"
              unoptimized
            />
            <div className="absolute inset-0 bg-vhan-navy/10 mix-blend-multiply" />
            
            {/* Overlay stats box */}
            <div className="absolute bottom-6 left-6 right-6 md:bottom-12 md:left-12 md:right-auto bg-white p-6 md:p-8 shadow-xl border border-vhan-steel/20 flex gap-8 rounded-sm">
              <div>
                <span className="text-3xl md:text-4xl font-bold text-vhan-navy block mb-1">12+</span>
                <span className="text-[10px] font-bold tracking-widest text-vhan-steel uppercase">Global Hubs</span>
              </div>
              <div className="w-px bg-vhan-steel/20" />
              <div>
                <span className="text-3xl md:text-4xl font-bold text-vhan-navy block mb-1">24/7</span>
                <span className="text-[10px] font-bold tracking-widest text-vhan-steel uppercase">Deployment Ops</span>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <span className="text-sm font-bold tracking-widest text-vhan-steel uppercase mb-4 block border-l-2 border-vhan-accent pl-4">Supply Chain & Logistics</span>
            <h2 className="text-4xl md:text-6xl font-bold text-vhan-navy tracking-tight leading-[1.05] mb-8">
              DEPLOYMENT AT <br/><span className="text-vhan-accent">ENTERPRISE SCALE.</span>
            </h2>
            <p className="text-lg text-vhan-steel font-medium leading-relaxed mb-8 max-w-xl">
              Procuring hardware is the biggest bottleneck in modern energy projects. Backed by the immense supply chain capacity of VHAN Enterprises, we bypass global shortages.
            </p>
            <p className="text-lg text-vhan-steel font-medium leading-relaxed mb-10 max-w-xl">
              Our dedicated logistics network ensures that whether you are building a microgrid in a dense urban center or a remote industrial complex, your infrastructure arrives on time and ready for integration.
            </p>
            <a href="/contact" className="inline-flex items-center gap-3 text-sm font-bold tracking-widest text-vhan-navy uppercase hover:text-vhan-accent transition-colors">
              Discuss Your Project Logistics <span className="text-xl">→</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
