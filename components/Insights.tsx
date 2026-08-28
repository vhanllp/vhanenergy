import Image from "next/image";

const articles = [
  {
    category: "RESEARCH",
    title: "Decarbonizing Mission-Critical Data Centers by 2027",
    desc: "An engineering breakdown of how hyper-scale operators are replacing diesel generators with AI-driven microgrids.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop"
  },
  {
    category: "CASE STUDY",
    title: "The ROI of Fleet Electrification for Logistics Hubs",
    desc: "How a 2M sq-ft distribution center achieved a 40% reduction in OpEx by integrating onsite solar with DC fast charging.",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=800&auto=format&fit=crop"
  },
  {
    category: "MARKET INSIGHT",
    title: "Navigating Grid Interconnection Delays",
    desc: "Strategies for bypassing 3-year utility queues using islanded hybrid power systems and battery energy storage.",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=800&auto=format&fit=crop"
  }
];

export function Insights() {
  return (
    <section className="bg-white py-24 md:py-32 border-t border-[#DCE3E8]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="w-full flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-bold tracking-widest text-vhan-accent uppercase mb-4 block">Thought Leadership</span>
            <h2 className="text-4xl md:text-5xl font-bold text-vhan-navy tracking-tight">ENGINEERING INSIGHTS.</h2>
          </div>
          <a href="#" className="text-sm font-bold tracking-widest text-vhan-navy uppercase hover:text-vhan-accent transition-colors shrink-0">
            View All Reports →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <a href="#" key={idx} className="group flex flex-col h-full bg-white border border-[#DCE3E8]/50 rounded-sm overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative w-full aspect-[16/9] overflow-hidden bg-vhan-bg">
                <Image 
                  src={article.image} 
                  alt={article.title} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105" 
                  unoptimized 
                />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <span className="text-[10px] font-bold tracking-widest text-vhan-steel uppercase mb-4">{article.category}</span>
                <h3 className="text-xl font-bold text-vhan-navy mb-4 group-hover:text-vhan-accent transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-sm text-vhan-steel font-medium leading-relaxed line-clamp-3 mb-6 flex-1">
                  {article.desc}
                </p>
                <div className="mt-auto flex items-center text-xs font-bold tracking-widest text-vhan-navy uppercase group-hover:text-vhan-accent transition-colors">
                  Read Report <span className="ml-2 text-base">→</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
