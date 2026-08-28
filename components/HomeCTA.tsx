export function HomeCTA() {
  return (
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
  );
}
