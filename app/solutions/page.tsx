import Image from "next/image";

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-vhan-bg pt-24">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-24">
        <div className="absolute inset-0 bg-vhan-navy z-0">
          <Image 
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop" 
            alt="Solutions Hero" 
            fill 
            className="object-cover opacity-40 mix-blend-luminosity"
            unoptimized
          />
        </div>
        <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-12">
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] max-w-4xl">
            INTEGRATED SYSTEMS.<br />
            <span className="text-vhan-accent">ENGINEERED FOR SCALE.</span>
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-32">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-4xl font-bold text-vhan-navy tracking-tight mb-6">ENERGY GENERATION</h2>
              <p className="text-lg text-vhan-steel leading-relaxed mb-8 font-medium">
                We design and deploy commercial-scale solar arrays built to withstand harsh industrial environments. Our generation systems are engineered for maximum yield, leveraging advanced bifacial modules and intelligent tracking.
              </p>
              <ul className="flex flex-col gap-4 border-t border-vhan-navy/10 pt-8">
                <li className="text-vhan-navy font-bold tracking-wide flex justify-between"><span>Rooftop Arrays</span> <span className="text-vhan-accent">→</span></li>
                <li className="text-vhan-navy font-bold tracking-wide flex justify-between border-t border-vhan-navy/10 pt-4"><span>Ground Mount Systems</span> <span className="text-vhan-accent">→</span></li>
                <li className="text-vhan-navy font-bold tracking-wide flex justify-between border-t border-vhan-navy/10 pt-4"><span>Solar Carports</span> <span className="text-vhan-accent">→</span></li>
              </ul>
            </div>
            <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden bg-vhan-navy/5 shadow-2xl">
              <Image src="https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?q=80&w=1200&auto=format&fit=crop" alt="Solar" fill className="object-cover" unoptimized />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
