import Image from "next/image";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F7F9FA] text-vhan-navy">
      {/* Hero Section */}
      <section className="relative w-full h-[40vh] min-h-[400px] flex items-end pb-16 border-b border-[#DCE3E8]">
        <div className="absolute inset-0 bg-white z-0">
          <Image 
            src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2000&auto=format&fit=crop" 
            alt="Terms and Conditions" 
            fill 
            className="object-cover opacity-30 mix-blend-luminosity"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-vhan-bg via-transparent to-transparent" />
        </div>
        <div className="relative z-10 max-w-[800px] mx-auto w-full px-6 md:px-12 text-center">
          <span className="text-sm font-bold tracking-widest text-vhan-navy uppercase mb-4 block">Corporate Governance</span>
          <h1 className="text-5xl font-bold tracking-tight leading-[1.1] text-vhan-navy">
            TERMS & CONDITIONS
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <div className="py-24">
        <div className="max-w-[800px] mx-auto px-6 md:px-12 bg-white p-12 md:p-16 shadow-lg border border-[#DCE3E8]/50 rounded-sm">
          <p className="text-sm text-vhan-steel font-bold tracking-widest uppercase mb-12">Last Updated: August 2026</p>
        
        <div className="space-y-8 text-[#55738F] font-medium leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-vhan-navy tracking-tight mb-4">1. Agreement to Terms</h2>
            <p>
              By accessing the Energy Tech Solutions (&quot;ETS&quot;) website, a division of VHAN Enterprises LLP, you agree to be bound by these Terms and Conditions. These terms govern your use of our digital platforms and outline the initial framework for our B2B engineering engagements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-vhan-navy tracking-tight mb-4">2. Professional Services</h2>
            <p>
              Information provided on this website regarding solar generation, EV infrastructure, and microgrid design is for informational purposes only. It does not constitute a binding engineering contract. All physical deployments, infrastructure provisioning, and service level agreements (SLAs) will be governed by specific, localized contracts executed directly between VHAN Enterprises LLP and your organization.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-vhan-navy tracking-tight mb-4">3. Intellectual Property</h2>
            <p>
              All content on this website, including but not limited to text, graphics, logos, engineering schematics, and digital sustainability platform interfaces, is the exclusive property of VHAN Enterprises LLP. You may not reproduce, distribute, or engineer reverse solutions based on our proprietary methodologies without explicit written consent.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-vhan-navy tracking-tight mb-4">4. Limitation of Liability</h2>
            <p>
              While we strive to ensure the accuracy of all technical metrics and operational data presented on this site, VHAN Enterprises LLP shall not be held liable for any direct, indirect, incidental, or consequential damages arising from the use of, or inability to use, this website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-vhan-navy tracking-tight mb-4">5. Governing Law</h2>
            <p>
              These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising from the use of this website shall be subject to the exclusive jurisdiction of the courts located in Madurai, Tamil Nadu.
            </p>
          </section>
        </div>
      </div>
      </div>
    </main>
  );
}
