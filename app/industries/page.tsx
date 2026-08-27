import Image from "next/image";

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-vhan-bg pt-24 text-vhan-navy">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-24 border-b border-[#DCE3E8]">
        <div className="absolute inset-0 bg-[#E5E9EC] z-0">
          <Image 
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop" 
            alt="Industries Hero" 
            fill 
            className="object-cover opacity-60 mix-blend-luminosity"
            unoptimized
          />
        </div>
        <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-12">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] max-w-4xl text-vhan-navy">
            BUILT FOR <br />
            <span className="text-vhan-accent">YOUR OPERATION.</span>
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-32">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="flex flex-col gap-32">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden shadow-xl border border-[#DCE3E8]/50 order-2 md:order-1">
                <Image src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1200&auto=format&fit=crop" alt="Logistics" fill className="object-cover" unoptimized />
              </div>
              <div className="order-1 md:order-2 md:pl-12">
                <span className="text-xs font-bold tracking-widest text-vhan-steel uppercase mb-4 block">Sector 01</span>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">LOGISTICS & FLEET</h2>
                <p className="text-lg text-[#55738F] font-medium leading-relaxed">
                  Electrifying a commercial fleet requires more than just chargers. We design scalable, high-capacity DC fast-charging depots integrated with localized energy storage to prevent grid overload and ensure vehicles are always ready for dispatch.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div className="md:pr-12">
                <span className="text-xs font-bold tracking-widest text-vhan-steel uppercase mb-4 block">Sector 02</span>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">DATA CENTERS</h2>
                <p className="text-lg text-[#55738F] font-medium leading-relaxed">
                  For mission-critical infrastructure, uptime is everything. Our custom microgrid solutions provide seamless failover, combining primary solar generation with industrial-grade battery storage and intelligent load management.
                </p>
              </div>
              <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden shadow-xl border border-[#DCE3E8]/50">
                <Image src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop" alt="Data Centers" fill className="object-cover" unoptimized />
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
