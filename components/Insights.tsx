import Image from "next/image";

const articles = [
  {
    category: "CASE STUDY",
    title: "100% Offset of Pumping Costs for Agricultural Hubs",
    desc: "An engineering breakdown of how a Madurai farm eliminated irrigation electricity costs with a 150kW ground-mount solar array.",
    image: "/indian_solar_farm.jpg"
  },
  {
    category: "RESEARCH",
    title: "The ROI of Fleet Electrification in Tamil Nadu",
    desc: "How regional logistics centers are achieving rapid ROI by integrating scalable DC fast charging and dynamic load balancing.",
    image: "/indian_logistics.jpg"
  },
  {
    category: "MARKET INSIGHT",
    title: "Navigating TANGEDCO Net-Metering Approvals",
    desc: "A comprehensive guide on streamlining the paperwork and regulatory hurdles for commercial and residential solar installations.",
    image: "/indian_corporate.jpg"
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
