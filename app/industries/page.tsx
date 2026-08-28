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
      <section className="py-24 md:py-32 bg-[#F7F9FA]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col gap-24">
          {industriesData.map((industry, index) => (
            <div key={industry.slug} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-24`}>
              
              <Link href={`/industries/${industry.slug}`} className="flex-1 relative w-full aspect-[16/10] md:aspect-[21/9] lg:aspect-[16/10] overflow-hidden rounded-sm group shadow-xl border border-[#DCE3E8]/50 block">
                <Image src={industry.image} alt={industry.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" unoptimized />
                <div className="absolute inset-0 bg-vhan-navy/20 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute bottom-6 right-6 bg-vhan-navy text-white px-6 py-3 font-bold text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Explore →
                </div>
              </Link>
              
              <div className="flex-1 flex flex-col justify-center">
                <span className="text-sm font-bold tracking-widest text-vhan-steel uppercase mb-4 block border-l-2 border-vhan-accent pl-4">{industry.subtitle}</span>
                <h2 className="text-4xl md:text-5xl font-bold text-vhan-navy tracking-tight leading-[1.1] mb-6">
                  {industry.title}
                </h2>
                <p className="text-lg text-[#55738F] leading-relaxed font-medium mb-8">
                  {industry.challenge}
                </p>
                
                <Link href={`/industries/${industry.slug}`} className="inline-flex items-center gap-3 text-sm font-bold tracking-widest text-vhan-navy uppercase hover:text-vhan-accent transition-colors">
                  View Sector Application <span className="text-xl">→</span>
                </Link>
              </div>
              
            </div>
          ))}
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
