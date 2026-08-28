import Image from "next/image";
import { notFound } from "next/navigation";
import { industriesData } from "@/lib/data/industries";

export function generateStaticParams() {
  return industriesData.map((industry) => ({
    slug: industry.slug,
  }));
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = industriesData.find((i) => i.slug === slug);
  
  if (!data) return notFound();

  return (
    <main className="min-h-screen bg-vhan-bg pt-24 text-vhan-navy">
      {/* 1. Premium Hero Section */}
      <section className="bg-vhan-navy text-white relative w-full pt-24 pb-32 md:pt-32 md:pb-48 overflow-hidden">
        {/* Subtle grid background */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.03] z-0"
          style={{
            backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
            backgroundSize: '100px 100px'
          }}
        />
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <span className="text-xs font-bold tracking-widest text-vhan-accent uppercase mb-6 block border-l-2 border-vhan-accent pl-4">Industry Application</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] max-w-4xl text-white mb-8">
              {data.title.toUpperCase()}
            </h1>
            <p className="text-xl text-[#DCE3E8] font-medium max-w-2xl leading-relaxed">
              {data.subtitle}
            </p>
          </div>
          <div className="flex-1 relative w-full aspect-video md:aspect-square lg:aspect-[4/3] rounded-sm overflow-hidden border border-vhan-steel/20 shadow-2xl">
            <Image 
              src={data.image}
              alt={data.title} 
              fill 
              className="object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal hover:opacity-100 transition-all duration-700"
              unoptimized
            />
          </div>
        </div>
      </section>

      {/* 2. The Challenge (High Impact) */}
      <section className="bg-white py-24 md:py-32 border-b border-[#DCE3E8]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="max-w-5xl">
            <span className="text-sm font-bold tracking-widest text-vhan-steel uppercase mb-6 block">The Industry Challenge</span>
            <p className="text-3xl md:text-5xl font-bold leading-[1.2] text-vhan-navy tracking-tight">
              &quot;{data.challenge}&quot;
            </p>
          </div>
        </div>
      </section>

      {/* 3. The Solution & Capabilities Grid */}
      <section className="py-24 md:py-32 bg-vhan-bg border-b border-[#DCE3E8]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          
          <div className="mb-20 max-w-4xl">
            <span className="text-sm font-bold tracking-widest text-vhan-accent uppercase mb-6 block">The ETS Approach</span>
            <p className="text-xl md:text-2xl text-vhan-steel font-medium leading-relaxed">
              {data.solution}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 pt-16 border-t border-[#DCE3E8]">
            {data.metrics.map((metric, i) => (
              <div key={i} className="flex flex-col border-l-2 border-vhan-accent pl-6">
                <span className="text-xs font-bold tracking-widest text-vhan-steel uppercase mb-2">Capability 0{i + 1}</span>
                <h4 className="text-2xl font-bold text-vhan-navy mb-4 tracking-tight">{metric.label}</h4>
                <p className="text-lg text-vhan-steel font-medium">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Technical Architecture (NEW) */}
      <section className="bg-vhan-navy text-white py-24 md:py-32 border-b border-vhan-steel/20">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="max-w-xl mb-16">
            <span className="text-xs font-bold tracking-widest text-vhan-accent uppercase mb-4 block">Engineered Features</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">TECHNICAL ARCHITECTURE.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.features?.map((feature, i) => (
              <div key={i} className="p-8 md:p-10 border border-vhan-steel/30 bg-[#0B1F33] hover:border-vhan-accent transition-colors flex flex-col justify-between rounded-sm">
                <div>
                  <h4 className="text-xl font-bold mb-4 tracking-tight">{feature.title}</h4>
                  <p className="text-sm text-[#DCE3E8] leading-relaxed font-medium">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Specific Case Study (NEW) */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="w-full relative aspect-square md:aspect-[21/9] rounded-sm overflow-hidden group shadow-2xl border border-[#DCE3E8]/50">
            <Image 
              src={data.caseStudy?.image || data.image} 
              alt="Case Study" 
              fill 
              className="object-cover transition-transform duration-1000 group-hover:scale-105" 
              unoptimized 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-vhan-navy via-vhan-navy/60 to-transparent mix-blend-multiply" />
            
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 flex flex-col justify-end z-10 h-full">
              <span className="text-xs font-bold tracking-widest text-vhan-accent uppercase mb-4 block">Proven Deployment</span>
              <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-4 max-w-3xl">
                {data.caseStudy?.client}
              </h3>
              <p className="text-lg md:text-xl text-[#DCE3E8] font-medium max-w-3xl leading-relaxed mb-8">
                {data.caseStudy?.desc}
              </p>
              
              <div className="pt-8 border-t border-white/20 inline-block w-max pr-12">
                <span className="text-[10px] font-bold tracking-widest text-[#DCE3E8] uppercase block mb-2">KEY OUTCOME</span>
                <span className="text-3xl md:text-4xl font-bold text-vhan-accent">
                  {data.caseStudy?.result}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Integration & CTA Section */}
      <section className="py-24 md:py-32 bg-vhan-navy text-white text-center relative overflow-hidden border-t border-vhan-steel/20">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col items-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] max-w-3xl mb-8">
            READY TO ENGINEER YOUR NEXT INFRASTRUCTURE PROJECT?
          </h2>
          <p className="text-lg text-[#DCE3E8] max-w-xl font-medium leading-relaxed mb-12">
            Speak directly with our engineering team to architect a custom {data.title.toLowerCase()} solution for your operations.
          </p>
          <a href="/contact" className="inline-block bg-vhan-accent text-white px-12 py-5 rounded-sm text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-vhan-navy transition-colors shadow-lg">
            Start a Conversation →
          </a>
        </div>
      </section>
    </main>
  );
}
