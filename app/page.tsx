import { Hero } from "../components/Hero";
import { Partners } from "../components/Partners";
import { Solutions } from "../components/Solutions";
import { Process } from "../components/Process";
import { Industries } from "../components/Industries";
import { Projects } from "../components/Projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-vhan-bg selection:bg-vhan-accent selection:text-white">
      <Hero />
      <Partners />
      <Solutions />
      <Process />
      <Industries />
      <Projects />
    </main>
  );
}
