import Image from "next/image";

const projects = [
  {
    id: "P-01",
    title: "Apex Logistics Hub",
    metric: "12MW Solar + Storage",
    desc: "Complete energy independence for a 2M sq-ft automated distribution center.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: "P-02",
    title: "Nexus Data Campus",
    metric: "99.999% Uptime",
    desc: "Mission-critical microgrid integration with advanced real-time failover.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: "P-03",
    title: "Metro Transit Fleet",
    metric: "400+ Charge Points",
    desc: "Scalable DC fast-charging infrastructure supporting 500+ commercial EVs.",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: "P-04",
    title: "Silica Manufacturing",
    metric: "Zero Downtime",
    desc: "Ruggedized industrial microgrid designed to absorb massive production load fluctuations.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1600&auto=format&fit=crop"
  }
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-vhan-bg pt-24 text-vhan-navy">
      {/* Header */}
      <section className="py-24 md:py-32 bg-white border-b border-[#DCE3E8]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 text-center">
          <span className="text-sm font-bold tracking-widest text-vhan-steel uppercase mb-4 block">Our Work</span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] max-w-4xl mx-auto text-vhan-navy mb-6">
            PROVEN AT <br />
            <span className="text-vhan-accent">SCALE.</span>
          </h1>
          <p className="text-lg text-vhan-steel font-medium max-w-2xl mx-auto leading-relaxed">
            A selection of our most complex engineering deployments across heavy industry, logistics, and mission-critical infrastructure.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 md:py-32">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {projects.map((project) => (
              <div key={project.id} className="group flex flex-col bg-white rounded-sm shadow-xl border border-[#DCE3E8]/50 overflow-hidden hover:border-vhan-accent/50 transition-colors">
                <div className="relative w-full aspect-[16/10] overflow-hidden">
                  <Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" unoptimized />
                  <div className="absolute inset-0 bg-gradient-to-t from-vhan-navy/90 via-vhan-navy/20 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col justify-end z-10">
                    <span className="text-xs font-mono tracking-widest text-vhan-steel mb-2 block">{project.id}</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-2">{project.title}</h2>
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-1">
                  <p className="text-base text-vhan-steel leading-relaxed font-medium mb-8">
                    {project.desc}
                  </p>
                  
                  <div className="mt-auto pt-6 border-t border-[#DCE3E8]/50 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-vhan-steel uppercase block mb-1">KEY METRIC</span>
                      <span className="text-xl font-bold text-vhan-navy">{project.metric}</span>
                    </div>
                  </div>
                </div>
              </div>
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
