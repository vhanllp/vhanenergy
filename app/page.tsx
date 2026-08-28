import { Hero } from "../components/Hero";
import { WhatIsEts } from "../components/WhatIsEts";
import { Impact } from "../components/Impact";
import { Partners } from "../components/Partners";
import { Solutions } from "../components/Solutions";
import { Process } from "../components/Process";
import { ValueProps } from "../components/ValueProps";
import { Industries } from "../components/Industries";
import { Projects } from "../components/Projects";
import { Footprint } from "../components/Footprint";
import { Testimonials } from "../components/Testimonials";
import { Insights } from "../components/Insights";
import { HomeCTA } from "../components/HomeCTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-vhan-bg selection:bg-vhan-accent selection:text-white">
      <Hero />
      <WhatIsEts />
      <Impact />
      <Partners />
      <Solutions />
      <Process />
      <ValueProps />
      <Industries />
      <Projects />
      <Footprint />
      <Testimonials />
      <Insights />
      <HomeCTA />
    </main>
  );
}
