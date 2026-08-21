import { Hero } from "../components/Hero";
import { WhatIsEts } from "../components/WhatIsEts";
import { Solutions } from "../components/Solutions";

export default function Home() {
  return (
    <main className="min-h-screen bg-vhan-bg selection:bg-vhan-accent selection:text-white">
      <Hero />
      <WhatIsEts />
      <Solutions />
    </main>
  );
}
