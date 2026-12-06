import { ApproachContactSection } from "@/components/ApproachContactSection";
import { ApproachTimelineSection } from "@/components/ApproachTimelineSection";
import { FocusAreasSection } from "@/components/FocusAreasSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ResearchDomainsSection } from "@/components/ResearchDomainsSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#08090A] text-[#F7F8F8]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <FocusAreasSection />
        <ApproachTimelineSection />
        <ResearchDomainsSection />
        <ApproachContactSection />
      </main>
      <Footer />
    </div>
  );
}
