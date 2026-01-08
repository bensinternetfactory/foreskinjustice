"use client";

import { useState } from "react";
import { Hero } from "./components/Hero";

export default function Home() {
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  return (
    <main>
      <Hero onCtaClick={() => setIsWizardOpen(true)} />
    </main>
  );
}
