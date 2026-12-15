import Image from "next/image";
import { notFound } from "next/navigation";
import { solutionsData } from "@/lib/data/solutions";
import { SolutionFAQ } from "@/components/SolutionFAQ";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return solutionsData.map((solution) => ({
    slug: solution.slug,
  }));
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = solutionsData.find((s) => s.slug === slug);

  if (!data) return notFound();

  return (
    <main className="min-h-screen bg-ets-bg text-ets-navy">
      {/* 1. Hero Section */}
      <section className="bg-ets-navy text-white relative w-full pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04] z-0"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1">
            <span className="font-mono text-xs font-medium tracking-[0.16em] text-ets-accent uppercase mb-6 block border-l-2 border-ets-accent pl-4">
              {data.heroEyebrow}
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] max-w-3xl text-white mb-6">
              {data.heroTitle}
            </h1>
            <p className="text-lg md:text-xl text-[#DCE3E8] font-medium max-w-2xl leading-relaxed mb-10">
              {data.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={getWhatsAppUrl(`Hi ETS, I would like to request an engineering assessment for ${data.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="shimmer inline-flex items-center gap-3 bg-ets-accent text-white px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase hover:bg-white hover:text-ets-navy transition-colors"
              >
                Request Engineering Assessment <span>→</span>
              </a>
              <a
                href="#architecture"
                className="inline-flex items-center gap-2 border border-white/25 text-white px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase hover:border-ets-accent hover:text-ets-accent transition-colors"
              >
                Explore Configurations
              </a>
            </div>
          </div>

          <div className="image-frame flex-1 relative w-full aspect-[16/10] lg:aspect-[4/3] border-white/15">
            <Image
              src={data.image}
              alt={data.title}
              fill
              className="object-cover opacity-90 hover:opacity-100 transition-opacity duration-700"
              unoptimized
            />
          </div>
        </div>
      </section>

      {/* 2. System Architecture (4 Core Configurations) */}
      <section id="architecture" className="site-section bg-ets-bg section-transition">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-14 md:mb-16">
            <span className="eyebrow mb-4 block">{data.architecture.eyebrow}</span>
            <h2 className="text-3xl md:text-5xl font-bold text-ets-navy tracking-tight leading-[1.08] mb-5">
              {data.architecture.title}
            </h2>
            <p className="text-base md:text-lg text-ets-steel font-medium leading-relaxed">
              {data.architecture.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {data.architecture.configurations.map((config) => (
              <div
                key={config.name}
                className="surface-card flex flex-col justify-between hover:border-ets-accent/60 transition-colors overflow-hidden"
              >
                <div>
                  {config.image && (
                    <div className="relative w-full aspect-[16/10] bg-white border-b border-ets-line">
                      <Image
                        src={config.image}
                        alt={config.imageAlt || config.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-contain p-3"
                        unoptimized
                      />
                    </div>
                  )}
                  <div className="p-8 md:p-10 pb-0 md:pb-0">
                    <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-ets-accent uppercase block mb-3">
                      {config.serviceTag}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-ets-navy tracking-tight mb-4">
                      {config.name}
                    </h3>
                    <p className="text-base text-ets-steel font-medium leading-relaxed mb-6">
                      {config.description}
                    </p>

                    <div className="border-t border-ets-line pt-6 mb-8">
                      <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-ets-navy uppercase block mb-2">
                        Best suited for:
                      </span>
                      <p className="text-sm font-semibold text-ets-navy mb-4">
                        {config.bestSuitedLead}
                      </p>
                      <ul className="space-y-2.5">
                        {config.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-3 text-sm text-ets-steel font-medium leading-relaxed"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 rounded-full bg-ets-accent shrink-0"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mx-8 md:mx-10 mb-8 md:mb-10 pt-6 border-t border-ets-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="font-mono text-[11px] font-medium tracking-wider text-ets-steel uppercase">
                    {config.badge}
                  </span>
                  <a
                    href={config.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shimmer inline-flex items-center justify-center gap-2 bg-ets-navy text-white px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase hover:bg-ets-accent transition-colors shrink-0"
                  >
                    {config.ctaLabel} <span>→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Technical Matrix */}
      <section className="site-section bg-white section-transition">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12 md:mb-14">
            <span className="eyebrow mb-4 block">{data.technicalMatrix.eyebrow}</span>
            <h2 className="text-3xl md:text-5xl font-bold text-ets-navy tracking-tight leading-[1.08] mb-5">
              {data.technicalMatrix.title}
            </h2>
            <p className="text-base md:text-lg text-ets-steel font-medium leading-relaxed">
              {data.technicalMatrix.description}
            </p>
          </div>

          <div className="overflow-x-auto border border-ets-line">
            <table className="w-full min-w-[720px] text-left border-collapse">
              <thead>
                <tr className="bg-ets-navy text-white">
                  <th className="py-4 px-6 font-mono text-xs font-medium tracking-[0.14em] uppercase border-r border-white/10 w-1/4">
                    Comparison Criteria
                  </th>
                  {data.technicalMatrix.columns.map((col, idx) => (
                    <th
                      key={col}
                      className={`py-4 px-6 text-sm md:text-base font-bold tracking-tight w-1/4 ${
                        idx < 2 ? "border-r border-white/10" : ""
                      }`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ets-line">
                {data.technicalMatrix.rows.map((row, rIdx) => (
                  <tr
                    key={row.criteria}
                    className={rIdx % 2 === 0 ? "bg-white" : "bg-ets-bg/50"}
                  >
                    <td className="py-5 px-6 font-bold text-sm text-ets-navy border-r border-ets-line align-top">
                      {row.criteria}
                    </td>
                    {row.values.map((val, cIdx) => (
                      <td
                        key={`${row.criteria}-${cIdx}`}
                        className={`py-5 px-6 text-sm text-ets-steel font-medium leading-relaxed align-top ${
                          cIdx < 2 ? "border-r border-ets-line" : ""
                        }`}
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 font-mono text-xs text-ets-steel leading-relaxed">
            {data.technicalMatrix.note}
          </p>
        </div>
      </section>

      {/* 4. Our Approach (4-Step Engineering Assessment) */}
      <section className="site-section bg-ets-navy text-white section-transition">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-14 md:mb-16">
            <span className="font-mono text-xs font-medium tracking-[0.16em] text-ets-accent uppercase mb-4 block">
              {data.approach.eyebrow}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.08] mb-5">
              {data.approach.title}
            </h2>
            <p className="text-base md:text-lg text-[#DCE3E8] font-medium leading-relaxed">
              {data.approach.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {data.approach.steps.map((step) => (
              <div
                key={step.step}
                className="p-8 border border-white/15 bg-[#0B1F33] hover:border-ets-accent transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-3xl font-bold text-ets-accent block mb-6">
                    {step.step}
                  </span>
                  <h3 className="text-xl font-bold text-white tracking-tight mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#DCE3E8] font-medium leading-relaxed mb-8">
                    {step.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <span className="font-mono text-[11px] tracking-[0.12em] text-ets-steel uppercase">
                    {step.phase}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions */}
      <section className="site-section bg-ets-bg section-transition">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <span className="eyebrow mb-4 block">{data.faq.eyebrow}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ets-navy tracking-tight leading-[1.1] mb-4">
                {data.faq.title}
              </h2>
              <p className="text-base text-ets-steel font-medium leading-relaxed mb-8">
                {data.faq.description}
              </p>
              <a
                href={getWhatsAppUrl(`Hi ETS, I have questions about ${data.title} and would like to speak with an engineer.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-ets-navy uppercase hover:text-ets-accent transition-colors underline-grow"
              >
                Still have questions? Talk to an Engineer →
              </a>
            </div>
            <div className="lg:col-span-8">
              <SolutionFAQ items={data.faq.items} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Proven Deployment (Case Study) */}
      <section className="site-section bg-white section-transition">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="image-frame w-full relative aspect-square md:aspect-[21/9] group border-[#DCE3E8]/50">
            <Image
              src={data.caseStudy.image || data.image}
              alt={data.caseStudy.client}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ets-navy via-ets-navy/70 to-transparent mix-blend-multiply" />

            <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 flex flex-col justify-end z-10 h-full">
              <span className="font-mono text-xs font-medium tracking-widest text-ets-accent uppercase mb-4 block">
                Proven Deployment
              </span>
              <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4 max-w-3xl">
                {data.caseStudy.client}
              </h3>
              <p className="text-base md:text-xl text-[#DCE3E8] font-medium max-w-3xl leading-relaxed mb-8">
                {data.caseStudy.desc}
              </p>

              <div className="pt-6 border-t border-white/20 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-[#DCE3E8] uppercase block mb-1">
                    KEY OUTCOME
                  </span>
                  <span className="text-2xl md:text-4xl font-bold text-ets-accent">
                    {data.caseStudy.result}
                  </span>
                </div>
                <a
                  href={getWhatsAppUrl(`Hi ETS, I'd like to start a ${data.title} project.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shimmer inline-flex items-center gap-3 bg-white text-ets-navy px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase hover:bg-ets-accent hover:text-white transition-colors"
                >
                  Start Your Project <span>→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
