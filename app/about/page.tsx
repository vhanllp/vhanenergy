import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-ets-bg pt-24 text-ets-navy">
      {/* SECTION 1: Hero / ETS Mission */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-24 border-b border-[#DCE3E8]">
        <div className="absolute inset-0 bg-white z-0">
          <Image 
            src="/indian_energy_audit.jpg" 
            alt="About Hero" 
            fill 
            className="object-cover opacity-30 mix-blend-luminosity"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ets-bg via-transparent to-transparent" />
        </div>
        <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-12">
          <span className="text-sm font-bold tracking-widest text-ets-navy uppercase mb-4 block">Energy Tech Solutions</span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] max-w-4xl text-ets-navy">
            ENGINEERING THE <br />
            <span className="text-ets-accent">FUTURE OF ENERGY.</span>
          </h1>
          <p className="text-lg text-ets-steel font-medium max-w-2xl mt-6 leading-relaxed">
            We are a collective of engineers, architects, and technologists dedicated to building the physical and digital infrastructure that powers the modern industrial world.
          </p>
        </div>
      </section>

      {/* SECTION 2: ETS Enterprises LLP (Parent Company) */}
      <section className="py-16 md:py-32 border-b border-[#DCE3E8] flex flex-col justify-center">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-start">
            
            <div className="flex-1 lg:max-w-xl">
              <span className="text-xs font-bold tracking-widest text-ets-steel uppercase mb-4 block">Corporate Structure</span>
              <h2 className="text-4xl font-bold tracking-tight mb-6 text-ets-navy">BACKED BY ETS ENTERPRISES</h2>
              <p className="text-lg text-ets-steel leading-relaxed font-medium mb-6">
                VHAN Enterprises LLP is dedicated to driving transition toward sustainable power and mobility. We bring together innovative technologies across three core pillars: Clean Energy, the EV Future, and Digital Sustainability.
              </p>
              <p className="text-base text-ets-steel leading-relaxed font-medium mb-4">
                Our vision is to build a greener and smarter future by empowering homes, businesses, and industries with reliable and intelligent clean energy technologies.
              </p>
              <p className="text-base text-ets-steel leading-relaxed font-medium mb-8">
                We combine innovation and reliability to ensure our clients meet their environmental and financial goals. Our systems are built for the future, helping organisations reduce their carbon footprints through measurable CO₂ reduction strategies and intelligent energy management.
              </p>
              
              <div className="bg-white p-8 border border-[#DCE3E8]/50 rounded-sm shadow-sm">
                <span className="text-xs font-bold tracking-widest text-ets-navy uppercase mb-4 block border-b border-[#DCE3E8] pb-4">Corporate Data</span>
                <ul className="space-y-4 text-sm font-medium text-ets-steel">
                  <li className="flex justify-between"><span className="text-ets-navy font-bold">Entity</span> <span>VHAN Enterprises LLP</span></li>
                  <li className="flex justify-between"><span className="text-ets-navy font-bold">Headquarters</span> <span>Madurai, Tamil Nadu, India</span></li>
                  <li className="flex justify-between"><span className="text-ets-navy font-bold">Incorporation Status</span> <span className="text-ets-accent">Active</span></li>
                </ul>
              </div>
            </div>

            <div className="flex-1 w-full">
              <h3 className="text-2xl font-bold tracking-tight mb-8 text-ets-navy">The ETS Core Pillars</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-8 shadow-md border border-[#DCE3E8]/50 rounded-sm hover:border-ets-accent/50 transition-colors">
                  <span className="text-xl font-bold text-ets-navy block mb-3">01 / Clean Energy</span>
                  <p className="text-sm text-ets-steel font-medium leading-relaxed">Providing advanced energy management systems and comprehensive audits to optimize industrial consumption.</p>
                </div>
                <div className="bg-white p-8 shadow-md border border-[#DCE3E8]/50 rounded-sm hover:border-ets-accent/50 transition-colors">
                  <span className="text-xl font-bold text-ets-navy block mb-3">02 / EV Future</span>
                  <p className="text-sm text-ets-steel font-medium leading-relaxed">Deploying commercial EV charging infrastructure, ranging from standard AC chargers to high-capacity DC fast charging networks.</p>
                </div>
                <div className="bg-white p-8 shadow-md border border-[#DCE3E8]/50 rounded-sm hover:border-ets-accent/50 transition-colors md:col-span-2">
                  <span className="text-xl font-bold text-ets-navy block mb-3">03 / Digital Sustainability</span>
                  <p className="text-sm text-ets-steel font-medium leading-relaxed max-w-xl">Utilizing data-driven energy intelligence and analytics platforms to assist large-scale enterprise clients in achieving their net-zero carbon goals.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: Core Competencies Grid */}
      <section className="py-16 md:py-32 flex flex-col justify-center">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4 text-ets-navy">OUR ENGINEERING PHILOSOPHY</h2>
            <p className="text-lg text-ets-steel max-w-2xl leading-relaxed font-medium">
              We approach every project with uncompromising standards. The transition to sustainable energy requires rigorous execution and massive operational scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-10 shadow-lg border-t-4 border-ets-navy rounded-sm flex flex-col h-full">
              <span className="text-2xl font-bold text-ets-navy block mb-4">Safety First</span>
              <p className="text-sm text-ets-steel font-medium leading-relaxed">We adhere to the highest global safety standards in every deployment, ensuring zero harm to our teams and your operations.</p>
            </div>
            <div className="bg-white p-10 shadow-lg border-t-4 border-ets-navy rounded-sm flex flex-col h-full">
              <span className="text-2xl font-bold text-ets-navy block mb-4">Innovation</span>
              <p className="text-sm text-ets-steel font-medium leading-relaxed">We constantly evaluate and integrate emerging technologies to keep your infrastructure ahead of the technological curve.</p>
            </div>
            <div className="bg-white p-10 shadow-lg border-t-4 border-ets-navy rounded-sm flex flex-col h-full">
              <span className="text-2xl font-bold text-ets-navy block mb-4">Reliability</span>
              <p className="text-sm text-ets-steel font-medium leading-relaxed">Our systems are engineered for maximum uptime, supporting the most demanding mission-critical operations globally.</p>
            </div>
            <div className="bg-white p-10 shadow-lg border-t-4 border-ets-navy rounded-sm flex flex-col h-full">
              <span className="text-2xl font-bold text-ets-navy block mb-4">Scale</span>
              <p className="text-sm text-ets-steel font-medium leading-relaxed">We leverage ETS Enterprises&apos; capacity and supply chain to deploy massive infrastructure projects rapidly.</p>
            </div>
          </div>
        </div>
      </section>
      {/* SECTION 4: Certifications & Pedigree */}
      <section className="py-16 md:py-32 bg-ets-navy text-white flex flex-col justify-center">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
            
            {/* Pedigree */}
            <div>
              <span className="text-xs font-bold tracking-widest text-ets-accent uppercase mb-4 block">Engineering Leadership</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">HUMAN CAPITAL.</h2>
              <p className="text-lg text-[#DCE3E8] font-medium leading-relaxed mb-8">
                Technology is only as capable as the minds that deploy it. Our engineering roster includes former national grid operators, aerospace systems architects, and tier-1 data center engineers.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-4">
                  <div className="w-1.5 h-1.5 bg-ets-accent rounded-full" />
                  <span className="text-sm font-bold tracking-widest uppercase text-ets-steel">50+ Senior Electrical Engineers</span>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-1.5 h-1.5 bg-ets-accent rounded-full" />
                  <span className="text-sm font-bold tracking-widest uppercase text-ets-steel">In-House Software Architecture Team</span>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-1.5 h-1.5 bg-ets-accent rounded-full" />
                  <span className="text-sm font-bold tracking-widest uppercase text-ets-steel">Dedicated Regulatory Compliance Officers</span>
                </li>
              </ul>
            </div>

            {/* Certifications */}
            <div>
              <span className="text-xs font-bold tracking-widest text-ets-accent uppercase mb-4 block">Global Standards</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">CERTIFIED SAFE.</h2>
              <p className="text-lg text-[#DCE3E8] font-medium leading-relaxed mb-12">
                We design and deploy infrastructure that meets or exceeds the most rigorous global safety, quality, and environmental benchmarks.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="border-l-2 border-ets-accent pl-4">
                  <h4 className="text-xl font-bold mb-2">ISO 9001:2015</h4>
                  <p className="text-xs font-bold text-ets-steel uppercase tracking-widest">Quality Management</p>
                </div>
                <div className="border-l-2 border-ets-accent pl-4">
                  <h4 className="text-xl font-bold mb-2">ISO 14001:2015</h4>
                  <p className="text-xs font-bold text-ets-steel uppercase tracking-widest">Environmental</p>
                </div>
                <div className="border-l-2 border-ets-accent pl-4">
                  <h4 className="text-xl font-bold mb-2">ISO 45001:2018</h4>
                  <p className="text-xs font-bold text-ets-steel uppercase tracking-widest">Occupational Health</p>
                </div>
                <div className="border-l-2 border-ets-accent pl-4">
                  <h4 className="text-xl font-bold mb-2">Tier-IV</h4>
                  <p className="text-xs font-bold text-ets-steel uppercase tracking-widest">Design Compliant</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
