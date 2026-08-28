import { Hero } from "../components/Hero";
import { WhatIsEts } from "../components/WhatIsEts";
import { Partners } from "../components/Partners";
import { Solutions } from "../components/Solutions";
import { Process } from "../components/Process";
import { Industries } from "../components/Industries";
import { Projects } from "../components/Projects";
import { Testimonials } from "../components/Testimonials";
import { HomeCTA } from "../components/HomeCTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-vhan-bg selection:bg-vhan-accent selection:text-white">
      <Hero />
      <WhatIsEts />
      <Partners />
      <Solutions />
      <Process />
      <Industries />
      <Projects />
      <Testimonials />
      <HomeCTA />
    </main>
  );
}
