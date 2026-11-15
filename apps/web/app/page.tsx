import Hero from "@/components/Hero";
import AnimatedGlobe from "@/components/AnimatedGlobe";
import Features from "@/components/Features";
import CareerPaths from "@/components/CareerPaths";
import Stats from "@/components/Stats";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Ecosystem from "@/components/Ecosystem";
import VisionSimulator from "@/components/VisionSimulator";
import TechCity from "@/components/TechCity";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AnimatedGlobe />
      <Ecosystem />
      <Features />
      <CareerPaths />
      <div className="mx-auto max-w-4xl px-4">
        <VisionSimulator />
        <div className="mt-6">
          <TechCity />
        </div>
      </div>
      <Stats />
      <Pricing />
      <CTA />
    </>
  );
}
