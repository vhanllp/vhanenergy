import { Hero } from "../components/Hero";
import { WhatIsVhan } from "../components/WhatIsVhan";

export default function Home() {
  return (
    <main className="min-h-screen bg-vhan-bg selection:bg-vhan-accent selection:text-white">
      <Hero />
      <WhatIsVhan />
    </main>
  );
}
