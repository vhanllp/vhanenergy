import Link from "next/link";
import Image from "next/image";
import { solutionsData } from "@/lib/data/solutions";
import { industriesData } from "@/lib/data/industries";

export function Footer() {
  return (
    <footer className="relative bg-ets-navy text-white overflow-hidden pt-24 pb-8 border-t border-ets-steel/20">
      
      {/* Abstract Blueprint Watermark */}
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
            <span className="text-ets-steel">IT&apos;S HOW EVERYTHING <br /> WORKS TOGETHER.</span>
          </h2>
          
          <div className="flex flex-col gap-6 max-w-sm">
            <p className="text-ets-steel text-sm leading-relaxed">
              Talk to ETS about engineering smarter energy infrastructure.
            </p>
            <Link 
              href="/contact"
              className="shimmer inline-flex justify-center items-center gap-2 bg-ets-accent text-white px-8 py-4 text-xs font-semibold tracking-[0.14em] uppercase hover:bg-white hover:text-ets-navy transition-colors"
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
            <p className="text-xs text-ets-steel font-medium tracking-[0.2em] uppercase">
              VHAN Enterprises
            </p>
            <div className="mt-4 text-sm text-[#DCE3E8] flex flex-col gap-1">
              <p>Plot No. 203, Star Luxor Home,</p>
              <p>Ammapatti, Kalikappan,</p>
              <p>Madurai - 625 020</p>
              <a href="tel:+919403892697" className="mt-2 text-ets-accent hover:underline w-fit">+91 94038 92697</a>
              <a href="mailto:cs@vhanenergy.com" className="text-ets-accent hover:underline w-fit">cs@vhanenergy.com</a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="flex flex-col gap-4">
            <Link href="/solutions" className="text-xs font-bold tracking-widest text-ets-steel uppercase mb-2 hover:text-ets-accent transition-colors">Solutions</Link>
            {solutionsData.map(solution => (
              <Link key={solution.slug} href={`/solutions/${solution.slug}`} className="text-sm text-[#DCE3E8] hover:text-ets-accent transition-colors">{solution.title}</Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <Link href="/industries" className="text-xs font-bold tracking-widest text-ets-steel uppercase mb-2 hover:text-ets-accent transition-colors">Industries</Link>
            {industriesData.map(industry => (
              <Link key={industry.slug} href={`/industries/${industry.slug}`} className="text-sm text-[#DCE3E8] hover:text-ets-accent transition-colors">{industry.title}</Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold tracking-widest text-ets-steel uppercase mb-2">Capabilities</h4>
            {[
              { label: "Engineering & Design", href: "/about" },
              { label: "System Integration", href: "/solutions/integration" },
              { label: "Energy Intelligence", href: "/solutions/intelligence" },
              { label: "Project Deployment", href: "/projects" }
            ].map(link => (
              <Link key={link.label} href={link.href} className="text-sm text-[#DCE3E8] hover:text-ets-accent transition-colors">{link.label}</Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold tracking-widest text-ets-steel uppercase mb-2">Company</h4>
            {[
              { label: "About ETS", href: "/about" },
              { label: "Our Work", href: "/projects" },
              { label: "Contact Us", href: "/contact" }
            ].map(link => (
              <Link key={link.label} href={link.href} className="text-sm text-[#DCE3E8] hover:text-ets-accent transition-colors">{link.label}</Link>
            ))}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-ets-steel/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium tracking-wide text-ets-steel">
          <p>© {new Date().getFullYear()} VHAN Enterprises. All rights reserved. Precision in Sustainable Technology.</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
