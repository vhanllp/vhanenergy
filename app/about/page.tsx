import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-vhan-bg pt-24 text-vhan-navy">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-24">
        <div className="absolute inset-0 bg-[#E5E9EC] z-0">
          <Image 
            src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2000&auto=format&fit=crop" 
            alt="About Hero" 
            fill 
            className="object-cover opacity-60 mix-blend-luminosity"
            unoptimized
          />
        </div>
        <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-12">
          <span className="text-sm font-bold tracking-widest text-vhan-navy uppercase mb-4 block">Our Company</span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] max-w-4xl text-vhan-navy">
            ENGINEERING THE <br />
            <span className="text-vhan-accent">FUTURE OF ENERGY.</span>
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-32">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
            
            <div className="flex-1">
              <h2 className="text-3xl font-bold tracking-tight mb-6">Our Mission</h2>
              <p className="text-lg text-[#55738F] leading-relaxed font-medium mb-8">
                At Energy Tech Solutions (ETS), we believe that the transition to sustainable energy requires more than just good intentions—it requires uncompromising engineering and massive operational scale.
              </p>
              <p className="text-lg text-[#55738F] leading-relaxed font-medium">
                We are a collective of engineers, architects, and technologists dedicated to building the physical and digital infrastructure that powers the modern industrial world. From commercial solar arrays to mission-critical data center microgrids, we deliver integrated systems designed for absolute reliability and performance.
              </p>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="bg-white p-8 shadow-lg border border-[#DCE3E8]/50 rounded-sm">
                <span className="text-3xl font-bold text-vhan-navy block mb-4">Safety First</span>
                <p className="text-sm text-[#55738F] font-medium">We adhere to the highest global safety standards in every deployment, ensuring zero harm to our teams and your operations.</p>
              </div>
              <div className="bg-white p-8 shadow-lg border border-[#DCE3E8]/50 rounded-sm">
                <span className="text-3xl font-bold text-vhan-navy block mb-4">Innovation</span>
                <p className="text-sm text-[#55738F] font-medium">We constantly evaluate and integrate emerging technologies to keep your infrastructure ahead of the curve.</p>
              </div>
              <div className="bg-white p-8 shadow-lg border border-[#DCE3E8]/50 rounded-sm">
                <span className="text-3xl font-bold text-vhan-navy block mb-4">Reliability</span>
                <p className="text-sm text-[#55738F] font-medium">Our systems are engineered for maximum uptime, supporting the most demanding mission-critical operations globally.</p>
              </div>
              <div className="bg-white p-8 shadow-lg border border-[#DCE3E8]/50 rounded-sm">
                <span className="text-3xl font-bold text-vhan-navy block mb-4">Scale</span>
                <p className="text-sm text-[#55738F] font-medium">We have the capacity and supply chain to deploy massive infrastructure projects across multiple geographies simultaneously.</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
