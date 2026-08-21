import { Hero } from "../components/Hero";
import { WhatIsEts } from "../components/WhatIsEts";

export default function Home() {
  return (
    <main className="min-h-screen bg-vhan-bg selection:bg-vhan-accent selection:text-white">
      <Hero />
      <WhatIsEts />
    </main>
  );
}
