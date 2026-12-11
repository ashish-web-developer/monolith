import type { Metadata } from "next";
import { HeroThreshold } from "@/components/home/HeroThreshold";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { ExpertiseShowcase } from "@/components/home/ExpertiseShowcase";
import { SelectedWorksSection } from "@/components/home/SelectedWorksSection";
import { ProcessOverviewSection } from "@/components/home/ProcessOverviewSection";
import { MaterialsOverviewSection } from "@/components/home/MaterialsOverviewSection";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";

export const metadata: Metadata = {
  title: "MONOLITH — Architecture, Engineering & Construction Studio",
  description:
    "From the first sketch to the final structure. Explore MONOLITH's architectural works, engineering services, 5-stage process, and material library.",
};

export default function HomePage() {
  return (
    <>
      <HeroThreshold />
      <PhilosophySection />
      <ExpertiseShowcase />
      <SelectedWorksSection />
      <ProcessOverviewSection />
      <MaterialsOverviewSection />
      <ClosingCtaSection />
    </>
  );
}
