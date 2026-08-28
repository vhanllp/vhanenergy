import Image from "next/image";
import { notFound } from "next/navigation";
import { industriesData } from "@/lib/data/industries";

export function generateStaticParams() {
  return industriesData.map((industry) => ({
    slug: industry.slug,
  }));
}

export default function IndustryPage({ params }: { params: { slug: string } }) {
  const data = industriesData.find((i) => i.slug === params.slug);
  
  if (!data) return notFound();

  return (
    <main className="min-h-screen bg-vhan-bg pt-24 text-vhan-navy">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-24 border-b border-[#DCE3E8]">
        <div className="absolute inset-0 bg-white z-0">
          <Image 
            src={data.image}
            alt={data.title} 
            fill 
            className="object-cover opacity-30 mix-blend-luminosity"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-vhan-bg via-vhan-bg/50 to-transparent" />
        </div>
        <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-12">
          <span className="text-sm font-bold tracking-widest text-vhan-navy uppercase mb-4 block">Industry Application</span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] max-w-4xl text-vhan-navy">
            {data.title.toUpperCase()}
          </h1>
          <p className="text-lg text-vhan-steel font-medium max-w-2xl mt-6 leading-relaxed">
            {data.subtitle}
          </p>
        </div>
      </section>

      {/* Challenge vs Solution Split */}
      <section className="py-24 md:py-32 border-b border-[#DCE3E8] bg-white min-h-[calc(100vh-60vh)] flex flex-col justify-center">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
            
            <div className="flex flex-col gap-6">
              <span className="text-xs font-bold tracking-widest text-vhan-steel uppercase border-b border-[#DCE3E8] pb-4">The Challenge</span>
              <p className="text-2xl md:text-3xl font-bold leading-tight text-vhan-navy tracking-tight">
                {data.challenge}
              </p>
            </div>
            
            <div className="flex flex-col gap-6">
              <span className="text-xs font-bold tracking-widest text-vhan-accent uppercase border-b border-[#DCE3E8] pb-4">The ETS Solution</span>
              <p className="text-lg text-vhan-steel font-medium leading-relaxed">
                {data.solution}
              </p>
              
              <div className="mt-12 bg-vhan-bg p-8 border border-[#DCE3E8]/50 rounded-sm">
                <span className="text-xs font-bold tracking-widest text-vhan-navy uppercase mb-6 block">Key Capabilities</span>
                <ul className="flex flex-col gap-4">
                  {data.metrics.map((metric, i) => (
                    <li key={i} className="flex justify-between items-center text-sm font-medium border-b border-[#DCE3E8]/50 pb-2 last:border-0 last:pb-0">
                      <span className="text-vhan-steel">{metric.label}</span>
                      <span className="text-vhan-navy font-bold text-right">{metric.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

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
