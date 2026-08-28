export function ValueProps() {
  const props = [
    {
      title: "Reduced Capex",
      desc: "Our integrated approach minimizes redundant infrastructure, drastically lowering initial capital expenditure while maximizing long-term energy yields."
    },
    {
      title: "Guaranteed 99.99% Uptime",
      desc: "Engineered for mission-critical reliability. Our microgrids and storage systems failover seamlessly, ensuring your operations never go dark."
    },
    {
      title: "Net-Zero Compliance",
      desc: "Stay ahead of global regulatory mandates. We provide the hard infrastructure and data reporting necessary to prove verifiable carbon reduction."
    },
    {
      title: "Rapid Deployment",
      desc: "Leveraging the massive supply chain capacity of VHAN Enterprises, we procure and deploy industrial-scale infrastructure in record time."
    }
  ];

  return (
    <section className="bg-vhan-navy text-white py-24 md:py-32">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end gap-8 border-b border-vhan-steel/20 pb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-vhan-accent uppercase mb-4 block">Enterprise Value</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">ENGINEERED FOR ROI.</h2>
          </div>
          <p className="text-lg text-[#DCE3E8] max-w-lg font-medium leading-relaxed">
            We understand that energy infrastructure is a capital asset. Our solutions are designed to deliver verifiable financial and operational returns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {props.map((prop, idx) => (
            <div key={idx} className="flex flex-col border-l-2 border-vhan-accent pl-6">
              <span className="text-sm font-bold font-mono tracking-widest text-vhan-steel mb-4 block">0{idx + 1}</span>
              <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{prop.title}</h3>
              <p className="text-sm text-[#DCE3E8] leading-relaxed font-medium">
                {prop.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
