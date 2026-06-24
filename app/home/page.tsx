import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import SelectedProjectsSection from "./components/SelectedProjectsSection";
import EngineerVsEngineerSection from "./components/EngineerVsEngineerSection";
import HowIWorkSection from "../experience/components/HowIWorkSection";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-[#050505] text-white">
      <div id="home" className="scroll-mt-8">
        <HeroSection />
      </div>
      <ServicesSection />
      <HowIWorkSection />
      <SelectedProjectsSection />
      <EngineerVsEngineerSection />
    </main>
  );
}
