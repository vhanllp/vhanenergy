import Image from "next/image";
import Link from "next/link";
import { industriesData } from "@/lib/data/industries";

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-vhan-bg pt-24 text-vhan-navy">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-24 border-b border-[#DCE3E8]">
        <div className="absolute inset-0 bg-white z-0">
          <Image 
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop" 
            alt="Industries Hero" 
            fill 
            className="object-cover opacity-30 mix-blend-luminosity"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-vhan-bg via-transparent to-transparent" />
        </div>
        <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-12">
          <span className="text-sm font-bold tracking-widest text-vhan-navy uppercase mb-4 block">Targeted Applications</span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] max-w-4xl text-vhan-navy">
            ENGINEERED FOR<br />
            <span className="text-vhan-accent">EVERY SECTOR.</span>
          </h1>
          <p className="text-lg text-[#55738F] font-medium max-w-2xl mt-6 leading-relaxed">
            ETS energy systems are purpose-built to solve the unique operational challenges and extreme demands of the world&apos;s most critical industries.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 md:py-32">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
            {industriesData.map((industry) => (
              <Link href={`/industries/${industry.slug}`} key={industry.slug} className="group flex flex-col h-full bg-white rounded-sm shadow-md border border-[#DCE3E8]/50 overflow-hidden hover:border-vhan-accent/50 transition-colors">
                <div className="relative w-full aspect-[16/9] overflow-hidden">
                  <Image src={industry.image} alt={industry.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" unoptimized />
                  <div className="absolute inset-0 bg-vhan-navy/10 group-hover:bg-transparent transition-colors" />
                </div>
                
                <div className="p-8 md:p-12 flex flex-col flex-1">
                  <span className="text-xs font-bold tracking-widest text-vhan-steel uppercase mb-3">{industry.subtitle}</span>
                  <h2 className="text-3xl font-bold text-vhan-navy tracking-tight mb-4 group-hover:text-vhan-accent transition-colors">
                    {industry.title}
                  </h2>
                  <p className="text-base text-[#55738F] leading-relaxed font-medium mb-8 line-clamp-3">
                    {industry.challenge}
                  </p>
                  
                  <div className="mt-auto flex items-center gap-2 text-sm font-bold tracking-widest text-vhan-accent uppercase group-hover:text-vhan-navy transition-colors">
                    View Application <span className="text-lg">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-vhan-navy text-white text-center">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight max-w-2xl mb-8">
            READY TO ENGINEER YOUR NEXT INFRASTRUCTURE PROJECT?
          </h2>
          <p className="text-lg text-vhan-steel max-w-xl font-medium leading-relaxed mb-12">
            Speak directly with our engineering team to architect a custom energy solution for your operations.
          </p>
          <a href="/contact" className="inline-block bg-vhan-accent text-white px-10 py-5 rounded-sm text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-vhan-navy transition-colors shadow-lg">
            Start a Conversation →
          </a>
        </div>
      </section>
    </main>
  );
}
