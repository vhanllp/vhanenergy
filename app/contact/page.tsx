import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function ContactPage() {
  return (
    <main className="site-section min-h-screen bg-ets-bg text-ets-navy flex flex-col justify-center">
      <div className="section-shell w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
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
            <div className="image-frame relative w-full aspect-video md:aspect-[4/3] lg:aspect-[16/10]">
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
                  <a href="mailto:cs@vhanenergy.com" className="text-base font-bold text-ets-navy hover:text-ets-accent transition-colors">cs@vhanenergy.com</a>
                </div>
                <div>
                  <span className="text-xs font-bold tracking-widest text-ets-steel uppercase block mb-2">Phone / WhatsApp</span>
                  <div className="flex flex-col gap-1.5">
                    <a href="tel:+919403892697" className="text-base font-bold text-ets-navy hover:text-ets-accent transition-colors w-fit">+91 94038 92697</a>
                    <a
                      href={getWhatsAppUrl("Hi ETS, I would like to discuss an energy project.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold tracking-widest text-ets-accent uppercase hover:underline w-fit"
                    >
                      Chat on WhatsApp →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="surface-card bg-white p-8 md:p-12 lg:sticky lg:top-28">
            <h3 className="text-3xl font-bold text-ets-navy mb-8 tracking-tight">Send an Inquiry</h3>
            <ContactForm />
          </div>

        </div>
      </div>
    </main>
  );
}
