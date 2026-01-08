"use client";

import { useState } from "react";
import { Hero } from "./components/Hero";

export default function Home() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- Used in Task 3 for IntakeWizard
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  return (
    <main>
      <Hero onCtaClick={() => setIsWizardOpen(true)} />
    </main>
  );
}
