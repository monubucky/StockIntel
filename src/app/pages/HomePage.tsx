import { Hero } from "../components/Hero";
import { Features } from "../components/Features";
import { HowItWorks } from "../components/HowItWorks";
import { TechStack } from "../components/TechStack";

export function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <TechStack />
    </>
  );
}
