import Link from "next/link";

export function HomeCTA() {
  return (
    <section className="site-section bg-ets-navy text-white text-center section-transition">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight max-w-2xl mb-8">
          READY TO ENGINEER YOUR NEXT INFRASTRUCTURE PROJECT?
        </h2>
        <p className="text-lg text-[#C5D3D6] max-w-xl font-medium leading-relaxed mb-12">
          Speak directly with our engineering team to architect a custom energy solution for your operations.
        </p>
        <Link href="/contact" className="inline-block bg-ets-accent text-white px-10 py-5 text-sm font-bold tracking-[0.14em] uppercase hover:bg-white hover:text-ets-navy transition-colors">
          Start a Conversation →
        </Link>
      </div>
    </section>
  );
}
