"use client";

import ExperienceHeader from "./components/ExperienceHeader";
import ExperienceHero from "./components/ExperienceHero";
import SkillsSection from "./components/SkillsSection";
import ExperienceTimeline from "./components/ExperienceTimeline";
import HowIWorkSection from "./components/HowIWorkSection";

export default function ExperiencePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070707] text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(255,106,0,0.16),transparent_26%),radial-gradient(circle_at_88%_18%,rgba(255,122,0,0.13),transparent_24%),radial-gradient(circle_at_78%_88%,rgba(255,106,0,0.10),transparent_28%),linear-gradient(135deg,#050505_0%,#080808_48%,#100804_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:78px_78px] opacity-15" />
        <div className="absolute left-1/2 top-0 h-[360px] w-[520px] -translate-x-1/2 rounded-full bg-[#ff6a00]/10 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1500px] px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
        <div className="overflow-hidden rounded-[30px] border border-white/10 bg-[#090909]/80 shadow-[0_30px_120px_rgba(0,0,0,0.65)] backdrop-blur-2xl">
          <ExperienceHeader />

          <div className="px-5 pb-10 pt-8 sm:px-8 lg:px-12 lg:pb-14">
            <ExperienceHero />
            <SkillsSection />
            <ExperienceTimeline />
            <HowIWorkSection embedded />
          </div>
        </div>
      </div>
    </main>
  );
}
