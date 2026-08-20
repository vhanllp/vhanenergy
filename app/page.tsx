import { Hero } from "../components/Hero";
import { SystemReveal } from "../components/SystemReveal";

export default function Home() {
  return (
    <main className="min-h-screen bg-vhan-bg selection:bg-vhan-accent selection:text-white">
      <Hero />
      <SystemReveal />
    </main>
  );
}
