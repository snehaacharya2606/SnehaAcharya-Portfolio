import HeroSection from "@/components/sections/HeroSection";
import PhilosophySection from "@/components/sections/PhilosophySection";
import SelectedWorksSection from "@/components/sections/SelectedWorksSection";
import ResumeSection from "@/components/sections/ResumeSection";
import ContactSection from "@/components/sections/ContactSection";

/**
 * Home page of the portfolio.
 * Built section by section following the Soothing Bubblegum Stitch design.
 */
export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <PhilosophySection />
      <SelectedWorksSection />
      <ResumeSection />
      <ContactSection />
    </div>
  );
}
