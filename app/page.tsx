"use client";

import { useState } from "react";
import { Hero } from "./components/Hero";
import { WhyUs } from "./components/WhyUs";
import { IntakeWizard } from "./components/IntakeWizard";

export default function Home() {
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  return (
    <main>
      <Hero onCtaClick={() => setIsWizardOpen(true)} />
      <WhyUs />
      <IntakeWizard
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
      />
    </main>
  );
}
