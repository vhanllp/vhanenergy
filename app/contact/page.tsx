import Image from "next/image";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-ets-bg pt-32 md:pt-40 text-ets-navy flex flex-col justify-center">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full pb-12 md:pb-24">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left Side: Info & Image */}
          <div className="flex flex-col gap-12">
            <div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6 text-ets-navy">
                START A <br />
                <span className="text-ets-accent">CONVERSATION.</span>
              </h1>
              <p className="text-lg text-ets-steel max-w-md font-medium leading-relaxed">
                Whether you need to decarbonize a facility, electrify a fleet, or build a resilient microgrid, our engineering team is ready to help.
              </p>
            </div>
            
            {/* Architectural Image */}
            <div className="relative w-full aspect-video md:aspect-[4/3] lg:aspect-[16/10] rounded-sm overflow-hidden shadow-lg border border-[#DCE3E8]/50">
              <Image 
                src="/indian_corporate_boardroom.jpg" 
                alt="ETS Enterprises Office" 
                fill 
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-ets-navy/5 mix-blend-multiply" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-[#DCE3E8] pt-12">
              <div>
                <span className="text-xs font-bold tracking-widest text-ets-steel uppercase block mb-3">Global Headquarters</span>
                <p className="text-base font-bold text-ets-navy">VHAN Enterprises LLP</p>
                <p className="text-sm font-medium text-ets-steel leading-relaxed mt-1">Plot No. 203, Star Luxor Home,<br />Ammapatti, Kalikappan,<br />Madurai - 625 020</p>
              </div>
              
              <div className="flex flex-col gap-6">
                <div>
                  <span className="text-xs font-bold tracking-widest text-ets-steel uppercase block mb-2">Email</span>
                  <a href="mailto:ets@vhanllp.com" className="text-base font-bold text-ets-navy hover:text-ets-accent transition-colors">ets@vhanllp.com</a>
                </div>
                <div>
                  <span className="text-xs font-bold tracking-widest text-ets-steel uppercase block mb-2">Phone</span>
                  <p className="text-base font-bold text-ets-navy hover:text-ets-accent transition-colors cursor-pointer">08069645443</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="bg-white p-8 md:p-16 rounded-sm shadow-xl border border-[#DCE3E8]/50 lg:sticky lg:top-32">
            <h3 className="text-3xl font-bold text-ets-navy mb-8 tracking-tight">Send an Inquiry</h3>
            
            <form className="w-full flex flex-col gap-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold tracking-widest text-ets-steel uppercase">First Name</label>
                  <input type="text" className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-ets-accent bg-transparent text-ets-navy text-base transition-colors font-medium" placeholder="Jane" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold tracking-widest text-ets-steel uppercase">Last Name</label>
                  <input type="text" className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-ets-accent bg-transparent text-ets-navy text-base transition-colors font-medium" placeholder="Doe" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold tracking-widest text-ets-steel uppercase">Email Address</label>
                <input type="email" className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-ets-accent bg-transparent text-ets-navy text-base transition-colors font-medium" placeholder="jane.doe@company.com" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold tracking-widest text-ets-steel uppercase">Company / Organization</label>
                <input type="text" className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-ets-accent bg-transparent text-ets-navy text-base transition-colors font-medium" placeholder="ACME Industries" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold tracking-widest text-ets-steel uppercase">Estimated Budget</label>
                  <select defaultValue="" className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-ets-accent bg-transparent text-ets-navy text-base transition-colors font-medium appearance-none cursor-pointer">
                    <option value="" disabled>Select Budget Range</option>
                    <option value="under-1m">Under $1M</option>
                    <option value="1m-5m">$1M - $5M</option>
                    <option value="5m-15m">$5M - $15M</option>
                    <option value="15m-plus">$15M+</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold tracking-widest text-ets-steel uppercase">Project Timeline</label>
                  <select defaultValue="" className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-ets-accent bg-transparent text-ets-navy text-base transition-colors font-medium appearance-none cursor-pointer">
                    <option value="" disabled>Select Timeline</option>
                    <option value="immediate">Immediate / RFP Active</option>
                    <option value="q3-q4">Next 3-6 Months</option>
                    <option value="2027">Planning for 2027+</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold tracking-widest text-ets-steel uppercase">Project Scope / Technical Requirements</label>
                <textarea className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-ets-accent bg-transparent text-ets-navy text-base transition-colors font-medium resize-none h-24" placeholder="Briefly describe your operational needs or attach RFP link..." />
              </div>

              <button type="button" className="w-full bg-ets-navy text-white font-bold tracking-widest uppercase py-5 mt-4 hover:bg-ets-accent transition-colors rounded-sm text-sm shadow-md shadow-ets-navy/20">
                Submit Enterprise Inquiry →
              </button>
              
              <p className="text-xs text-ets-steel font-medium text-center mt-2">
                A member of our engineering team will respond within 24 hours.
              </p>
            </form>
          </div>

        </div>
      </div>
    </main>
  );
}
