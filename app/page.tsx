import { Hero } from "./components/Hero";
import { WhyUs } from "./components/WhyUs";
import { Process } from "./components/Process";
import { CtaBanner } from "./components/CtaBanner";
import { SplashModal } from "./components/SplashModal";

export default function Home() {
  return (
    <main>
      <SplashModal />
      <Hero />
      <WhyUs />
      <Process />
      <CtaBanner />
    </main>
  );
}
