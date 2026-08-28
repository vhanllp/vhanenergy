export function Impact() {
  const metrics = [
    { label: "CLEAN ENERGY GENERATED", value: "2.4", unit: "GW", sub: "LIFETIME OUTPUT" },
    { label: "CARBON OFFSET", value: "12M", unit: "TONS", sub: "VERIFIED REDUCTION" },
    { label: "FACILITIES POWERED", value: "850+", unit: "", sub: "INDUSTRIAL SCALE" }
  ];

  return (
    <section className="bg-vhan-navy text-white py-24 md:py-32 relative overflow-hidden">
      {/* Background Architectural Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.05] z-0"
        style={{
          backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
          backgroundSize: '100px 100px'
        }}
      />
      
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <span className="text-sm font-bold tracking-widest text-vhan-accent uppercase mb-4 block">Environmental Impact</span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">MEASURABLE SCALE.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
          {metrics.map((metric, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-8 border border-vhan-steel/20 rounded-sm bg-vhan-bg/5 hover:bg-vhan-bg/10 transition-colors">
              <span className="text-xs font-bold tracking-widest text-[#DCE3E8] uppercase mb-6">{metric.label}</span>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-6xl md:text-8xl font-bold tracking-tighter text-white">{metric.value}</span>
                <span className="text-2xl md:text-3xl font-bold text-vhan-accent">{metric.unit}</span>
              </div>
              <span className="text-[10px] font-mono tracking-widest text-vhan-steel uppercase">{metric.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
