import { HeroSection } from "@/components/home/HeroSection";
import { StatementSection } from "@/components/home/StatementSection";
import { FinderExplorer } from "@/components/home/FinderExplorer";
import { TechShowcase } from "@/components/home/TechShowcase";
import { SelectedWork } from "@/components/home/SelectedWork";
import { CraftSection } from "@/components/home/CraftSection";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatementSection />
      <FinderExplorer />
      <TechShowcase />
      <SelectedWork />
      <CraftSection />
      <ContactSection />
    </>
  );
}
