export default function ContactPage() {
  return (
    <main className="min-h-screen bg-vhan-bg pt-24">
      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-6rem)]">
        
        {/* Left Column - Contact Info */}
        <div className="flex-1 bg-vhan-navy text-white p-12 md:p-24 flex flex-col justify-between">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-8">
              START A <br />
              <span className="text-vhan-accent">CONVERSATION.</span>
            </h1>
            <p className="text-lg text-[#DCE3E8] max-w-md font-medium leading-relaxed">
              Whether you need to decarbonize a facility, electrify a fleet, or build a resilient microgrid, our engineering team is ready to help.
            </p>
          </div>
          
          <div className="mt-24 flex flex-col gap-12">
            <div>
              <span className="text-xs font-bold tracking-widest text-vhan-steel uppercase block mb-2">Global Headquarters</span>
              <p className="text-lg font-medium">Level 42, Energy Tower<br />Tech District, Innovation City</p>
            </div>
            
            <div className="flex gap-16">
              <div>
                <span className="text-xs font-bold tracking-widest text-vhan-steel uppercase block mb-2">Email</span>
                <p className="text-lg font-medium hover:text-vhan-accent transition-colors cursor-pointer">solutions@vhan-energy.com</p>
              </div>
              <div>
                <span className="text-xs font-bold tracking-widest text-vhan-steel uppercase block mb-2">Phone</span>
                <p className="text-lg font-medium hover:text-vhan-accent transition-colors cursor-pointer">+1 (800) 555-0199</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="flex-1 bg-white p-12 md:p-24 flex items-center justify-center">
          <form className="w-full max-w-xl flex flex-col gap-8">
            <h3 className="text-3xl font-bold text-vhan-navy mb-4 tracking-tight">Send us an inquiry</h3>
            
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold tracking-widest text-vhan-steel uppercase">Full Name</label>
              <input type="text" className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-vhan-accent bg-transparent text-vhan-navy text-lg transition-colors font-medium" placeholder="John Doe" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold tracking-widest text-vhan-steel uppercase">Email Address</label>
              <input type="email" className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-vhan-accent bg-transparent text-vhan-navy text-lg transition-colors font-medium" placeholder="john@company.com" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold tracking-widest text-vhan-steel uppercase">Company / Organization</label>
              <input type="text" className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-vhan-accent bg-transparent text-vhan-navy text-lg transition-colors font-medium" placeholder="ACME Corp" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold tracking-widest text-vhan-steel uppercase">How can we help?</label>
              <textarea className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-vhan-accent bg-transparent text-vhan-navy text-lg transition-colors font-medium resize-none h-32" placeholder="Describe your operational needs..." />
            </div>

            <button type="button" className="w-full bg-vhan-accent text-white font-bold tracking-widest uppercase py-5 mt-8 hover:bg-[#105ECC] transition-colors rounded-sm text-sm">
              Submit Inquiry →
            </button>
          </form>
        </div>

      </div>
    </main>
  );
}
