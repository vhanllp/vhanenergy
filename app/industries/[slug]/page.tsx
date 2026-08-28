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
      <section className="py-24 md:py-32 bg-vhan-bg">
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

      {/* 4. Integration & CTA Section */}
      <section className="py-24 md:py-32 bg-vhan-navy text-white text-center relative overflow-hidden">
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
