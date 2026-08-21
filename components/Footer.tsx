import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="relative bg-vhan-navy text-white overflow-hidden pt-24 pb-8 border-t border-vhan-steel/20">
      
      {/* 
        Abstract Blueprint Watermark (Brand Continuity)
        This is the conceptual final destination of the preloader's electric-blue line. 
      */}
      <div className="absolute right-0 bottom-0 w-full max-w-[800px] h-full pointer-events-none opacity-20">
        <svg width="100%" height="100%" viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 600 100 L 600 300 L 400 300 L 400 500" stroke="#1677FF" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M 600 300 L 800 300" stroke="#1677FF" strokeWidth="1" />
          <path d="M 200 400 L 400 400" stroke="#1677FF" strokeWidth="1" />
          <circle cx="600" cy="100" r="3" fill="#1677FF" />
          <circle cx="600" cy="300" r="4" fill="none" stroke="#1677FF" strokeWidth="2" />
          <circle cx="400" cy="300" r="3" fill="#1677FF" />
          <circle cx="400" cy="400" r="4" fill="none" stroke="#1677FF" strokeWidth="2" />
          <circle cx="400" cy="500" r="3" fill="#1677FF" />
          <circle cx="800" cy="300" r="3" fill="#1677FF" />
          <circle cx="200" cy="400" r="3" fill="#1677FF" />
          
          <text x="615" y="95" fill="#1677FF" fontSize="10" fontFamily="monospace" letterSpacing="0.1em">GENERATION</text>
          <text x="615" y="285" fill="#1677FF" fontSize="10" fontFamily="monospace" letterSpacing="0.1em">STORAGE</text>
          <text x="415" y="285" fill="#1677FF" fontSize="10" fontFamily="monospace" letterSpacing="0.1em">FACILITY</text>
          <text x="415" y="515" fill="#1677FF" fontSize="10" fontFamily="monospace" letterSpacing="0.1em">MOBILITY</text>
        </svg>
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12">
        
        {/* Top Section: Positioning & CTA */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 gap-12">
          <h2 className="text-4xl md:text-5xl lg:text-[4rem] font-bold text-white tracking-tight leading-[1.1] max-w-4xl">
            THE FUTURE OF ENERGY <br />
            ISN&apos;T ONE SOLUTION. <br />
            <span className="text-vhan-steel">IT&apos;S HOW EVERYTHING <br /> WORKS TOGETHER.</span>
          </h2>
          
          <div className="flex flex-col gap-6 max-w-sm">
            <p className="text-vhan-steel text-sm leading-relaxed">
              Talk to ETS about engineering smarter energy infrastructure.
            </p>
            <Link 
              href="/contact"
              className="inline-flex justify-center items-center gap-2 bg-vhan-accent text-white px-8 py-4 rounded-[4px] text-xs font-semibold tracking-widest uppercase hover:bg-[#105ECC] transition-colors"
            >
              START A CONVERSATION →
            </Link>
          </div>
        </div>

        {/* Multi-Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-12 mb-24">
          
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link href="/" className="mb-4 block">
              <Image src="/logo.png" alt="ETS" width={160} height={40} className="w-auto h-10 object-contain brightness-0 invert" />
            </Link>
            <p className="text-xs text-vhan-steel font-medium tracking-[0.2em] uppercase">
              Energy Technology & Solutions
            </p>
          </div>

          {/* Links Columns */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold tracking-widest text-vhan-steel uppercase mb-2">Solutions</h4>
            {["Energy Generation", "EV Infrastructure", "Energy Storage", "Energy Management", "Integrated Solutions"].map(link => (
              <Link key={link} href="#" className="text-sm text-[#DCE3E8] hover:text-vhan-accent transition-colors">{link}</Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold tracking-widest text-vhan-steel uppercase mb-2">Industries</h4>
            {["Industrial", "Commercial", "Infrastructure", "Mobility"].map(link => (
              <Link key={link} href="#" className="text-sm text-[#DCE3E8] hover:text-vhan-accent transition-colors">{link}</Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold tracking-widest text-vhan-steel uppercase mb-2">Capabilities</h4>
            {["Engineering & Design", "System Integration", "Energy Intelligence", "Project Deployment", "Operations & Optimisation"].map(link => (
              <Link key={link} href="#" className="text-sm text-[#DCE3E8] hover:text-vhan-accent transition-colors">{link}</Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold tracking-widest text-vhan-steel uppercase mb-2">Company</h4>
            {["About ETS", "Our Approach", "Projects", "Contact"].map(link => (
              <Link key={link} href="#" className="text-sm text-[#DCE3E8] hover:text-vhan-accent transition-colors">{link}</Link>
            ))}
            
            <h4 className="text-xs font-bold tracking-widest text-vhan-steel uppercase mt-4 mb-2">Connect</h4>
            {["LinkedIn", "Email", "Phone"].map(link => (
              <Link key={link} href="#" className="text-sm text-[#DCE3E8] hover:text-vhan-accent transition-colors">{link}</Link>
            ))}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-vhan-steel/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium tracking-wide text-vhan-steel">
          <p>© {new Date().getFullYear()} ETS Energy Technology Solutions</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
