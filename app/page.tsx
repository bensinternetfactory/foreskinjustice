import { Hero } from "./components/Hero";
import { WhyUs } from "./components/WhyUs";
import { Process } from "./components/Process";
import { CtaBanner } from "./components/CtaBanner";

export default function Home() {
  return (
    <main>
      <Hero />
      <WhyUs />
      <Process />
      <CtaBanner />
    </main>
  );
}
