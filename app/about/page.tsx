import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-vhan-bg pt-24 text-vhan-navy">
      {/* SECTION 1: Hero / ETS Mission */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-24 border-b border-[#DCE3E8]">
        <div className="absolute inset-0 bg-white z-0">
          <Image 
            src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2000&auto=format&fit=crop" 
            alt="About Hero" 
            fill 
            className="object-cover opacity-30 mix-blend-luminosity"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-vhan-bg via-transparent to-transparent" />
        </div>
        <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-12">
          <span className="text-sm font-bold tracking-widest text-vhan-navy uppercase mb-4 block">Energy Tech Solutions</span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] max-w-4xl text-vhan-navy">
            ENGINEERING THE <br />
            <span className="text-vhan-accent">FUTURE OF ENERGY.</span>
          </h1>
          <p className="text-lg text-[#55738F] font-medium max-w-2xl mt-6 leading-relaxed">
            We are a collective of engineers, architects, and technologists dedicated to building the physical and digital infrastructure that powers the modern industrial world.
          </p>
        </div>
      </section>

      {/* SECTION 2: VHAN Enterprises LLP (Parent Company) */}
      <section className="py-16 md:py-32 border-b border-[#DCE3E8] min-h-screen flex flex-col justify-center">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-start">
            
            <div className="flex-1 lg:max-w-xl">
              <span className="text-xs font-bold tracking-widest text-vhan-steel uppercase mb-4 block">Corporate Structure</span>
              <h2 className="text-4xl font-bold tracking-tight mb-6 text-vhan-navy">BACKED BY VHAN ENTERPRISES</h2>
              <p className="text-lg text-[#55738F] leading-relaxed font-medium mb-6">
                Energy Tech Solutions operates as the primary infrastructure and engineering division of <strong>VHAN Enterprises LLP</strong>.
              </p>
              <p className="text-base text-[#55738F] leading-relaxed font-medium mb-8">
                Headquartered in Madurai, Tamil Nadu, VHAN Enterprises is a dynamic corporate entity focused exclusively on driving the transition to sustainable power, mobility, and energy solutions across India and global markets.
              </p>
              
              <div className="bg-white p-8 border border-[#DCE3E8]/50 rounded-sm shadow-sm">
                <span className="text-xs font-bold tracking-widest text-vhan-navy uppercase mb-4 block border-b border-[#DCE3E8] pb-4">Corporate Data</span>
                <ul className="space-y-4 text-sm font-medium text-[#55738F]">
                  <li className="flex justify-between"><span className="text-vhan-navy font-bold">Entity</span> <span>VHAN Enterprises LLP</span></li>
                  <li className="flex justify-between"><span className="text-vhan-navy font-bold">Headquarters</span> <span>Madurai, Tamil Nadu, India</span></li>
                  <li className="flex justify-between"><span className="text-vhan-navy font-bold">Key Leadership</span> <span>Arunkumar Natarajan, Natarajan Lakshmi</span></li>
                  <li className="flex justify-between"><span className="text-vhan-navy font-bold">Incorporation Status</span> <span className="text-vhan-accent">Active</span></li>
                </ul>
              </div>
            </div>

            <div className="flex-1 w-full">
              <h3 className="text-2xl font-bold tracking-tight mb-8 text-vhan-navy">The VHAN Core Pillars</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-8 shadow-md border border-[#DCE3E8]/50 rounded-sm hover:border-vhan-accent/50 transition-colors">
                  <span className="text-xl font-bold text-vhan-navy block mb-3">01 / Clean Energy</span>
                  <p className="text-sm text-[#55738F] font-medium leading-relaxed">Providing advanced energy management systems and comprehensive audits to optimize industrial consumption.</p>
                </div>
                <div className="bg-white p-8 shadow-md border border-[#DCE3E8]/50 rounded-sm hover:border-vhan-accent/50 transition-colors">
                  <span className="text-xl font-bold text-vhan-navy block mb-3">02 / EV Future</span>
                  <p className="text-sm text-[#55738F] font-medium leading-relaxed">Deploying commercial EV charging infrastructure, ranging from standard AC chargers to high-capacity DC fast charging networks.</p>
                </div>
                <div className="bg-white p-8 shadow-md border border-[#DCE3E8]/50 rounded-sm hover:border-vhan-accent/50 transition-colors md:col-span-2">
                  <span className="text-xl font-bold text-vhan-navy block mb-3">03 / Digital Sustainability</span>
                  <p className="text-sm text-[#55738F] font-medium leading-relaxed max-w-xl">Utilizing data-driven energy intelligence and analytics platforms to assist large-scale enterprise clients in achieving their net-zero carbon goals.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: Core Competencies Grid */}
      <section className="py-16 md:py-32 min-h-screen flex flex-col justify-center">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4 text-vhan-navy">OUR ENGINEERING PHILOSOPHY</h2>
            <p className="text-lg text-[#55738F] max-w-2xl leading-relaxed font-medium">
              We approach every project with uncompromising standards. The transition to sustainable energy requires rigorous execution and massive operational scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-10 shadow-lg border-t-4 border-vhan-navy rounded-sm flex flex-col h-full">
              <span className="text-2xl font-bold text-vhan-navy block mb-4">Safety First</span>
              <p className="text-sm text-[#55738F] font-medium leading-relaxed">We adhere to the highest global safety standards in every deployment, ensuring zero harm to our teams and your operations.</p>
            </div>
            <div className="bg-white p-10 shadow-lg border-t-4 border-vhan-navy rounded-sm flex flex-col h-full">
              <span className="text-2xl font-bold text-vhan-navy block mb-4">Innovation</span>
              <p className="text-sm text-[#55738F] font-medium leading-relaxed">We constantly evaluate and integrate emerging technologies to keep your infrastructure ahead of the technological curve.</p>
            </div>
            <div className="bg-white p-10 shadow-lg border-t-4 border-vhan-navy rounded-sm flex flex-col h-full">
              <span className="text-2xl font-bold text-vhan-navy block mb-4">Reliability</span>
              <p className="text-sm text-[#55738F] font-medium leading-relaxed">Our systems are engineered for maximum uptime, supporting the most demanding mission-critical operations globally.</p>
            </div>
            <div className="bg-white p-10 shadow-lg border-t-4 border-vhan-navy rounded-sm flex flex-col h-full">
              <span className="text-2xl font-bold text-vhan-navy block mb-4">Scale</span>
              <p className="text-sm text-[#55738F] font-medium leading-relaxed">We leverage VHAN Enterprises&apos; capacity and supply chain to deploy massive infrastructure projects rapidly.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
