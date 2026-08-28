import Image from "next/image";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-vhan-bg pt-24 text-vhan-navy flex flex-col justify-center">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full py-12 md:py-24">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left Side: Info & Image */}
          <div className="flex flex-col gap-12">
            <div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6 text-vhan-navy">
                START A <br />
                <span className="text-vhan-accent">CONVERSATION.</span>
              </h1>
              <p className="text-lg text-[#55738F] max-w-md font-medium leading-relaxed">
                Whether you need to decarbonize a facility, electrify a fleet, or build a resilient microgrid, our engineering team is ready to help.
              </p>
            </div>
            
            {/* Architectural Image */}
            <div className="relative w-full aspect-video md:aspect-[4/3] lg:aspect-[16/10] rounded-sm overflow-hidden shadow-lg border border-[#DCE3E8]/50">
              <Image 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop" 
                alt="VHAN Enterprises Office" 
                fill 
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-vhan-navy/5 mix-blend-multiply" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-[#DCE3E8] pt-12">
              <div>
                <span className="text-xs font-bold tracking-widest text-vhan-steel uppercase block mb-3">Global Headquarters</span>
                <p className="text-base font-bold text-vhan-navy">VHAN Enterprises LLP</p>
                <p className="text-sm font-medium text-[#55738F] leading-relaxed mt-1">Madurai North<br />Madurai, Tamil Nadu<br />India</p>
              </div>
              
              <div className="flex flex-col gap-6">
                <div>
                  <span className="text-xs font-bold tracking-widest text-vhan-steel uppercase block mb-2">Email</span>
                  <a href="mailto:solutions@vhanenergy.com" className="text-base font-bold text-vhan-navy hover:text-vhan-accent transition-colors">solutions@vhanenergy.com</a>
                </div>
                <div>
                  <span className="text-xs font-bold tracking-widest text-vhan-steel uppercase block mb-2">Phone</span>
                  <p className="text-base font-bold text-vhan-navy hover:text-vhan-accent transition-colors cursor-pointer">+91 (800) 555-0199</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="bg-white p-8 md:p-16 rounded-sm shadow-xl border border-[#DCE3E8]/50 lg:sticky lg:top-32">
            <h3 className="text-3xl font-bold text-vhan-navy mb-8 tracking-tight">Send an Inquiry</h3>
            
            <form className="w-full flex flex-col gap-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold tracking-widest text-[#55738F] uppercase">First Name</label>
                  <input type="text" className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-vhan-accent bg-transparent text-vhan-navy text-base transition-colors font-medium" placeholder="Jane" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold tracking-widest text-[#55738F] uppercase">Last Name</label>
                  <input type="text" className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-vhan-accent bg-transparent text-vhan-navy text-base transition-colors font-medium" placeholder="Doe" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold tracking-widest text-[#55738F] uppercase">Email Address</label>
                <input type="email" className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-vhan-accent bg-transparent text-vhan-navy text-base transition-colors font-medium" placeholder="jane.doe@company.com" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold tracking-widest text-[#55738F] uppercase">Company / Organization</label>
                <input type="text" className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-vhan-accent bg-transparent text-vhan-navy text-base transition-colors font-medium" placeholder="ACME Industries" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold tracking-widest text-[#55738F] uppercase">Project Scope / Inquiry</label>
                <textarea className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-vhan-accent bg-transparent text-vhan-navy text-base transition-colors font-medium resize-none h-32" placeholder="Briefly describe your operational needs..." />
              </div>

              <button type="button" className="w-full bg-vhan-navy text-white font-bold tracking-widest uppercase py-5 mt-4 hover:bg-vhan-accent transition-colors rounded-sm text-sm shadow-md shadow-vhan-navy/20">
                Submit Inquiry →
              </button>
              
              <p className="text-xs text-[#55738F] font-medium text-center mt-2">
                A member of our engineering team will respond within 24 hours.
              </p>
            </form>
          </div>

        </div>
      </div>
    </main>
  );
}
