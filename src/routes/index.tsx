import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AccreditationSection } from "@/components/AccreditationSection";
import { ProgramsSection } from "@/components/ProgramsSection";
import { WhyTrinitySection } from "@/components/WhyTrinitySection";
import { StatsSection } from "@/components/StatsSection";
import { FacilitiesSection } from "@/components/FacilitiesSection";
import { ManagementSection } from "@/components/ManagementSection";
import { DignitariesSection } from "@/components/DignitariesSection";
import { RecruitersSection } from "@/components/RecruitersSection";
import { PlacementsSection } from "@/components/PlacementsSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { AdmissionsModal } from "@/components/AdmissionsModal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Trinity Institute of Professional Studies — Light to Enlighten" },
      { name: "description", content: "TIPS is a premier institute affiliated to GGSIP University, NAAC Accredited, offering BBA, BCA, B.Com, MBA, BA LLB and more." },
      { property: "og:title", content: "Trinity Institute of Professional Studies — Light to Enlighten" },
      { property: "og:description", content: "A premier NAAC-accredited institute shaping future leaders through excellence in education." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-navy-deep">
      <Navbar />
      <HeroSection />
      <AccreditationSection />
      <ProgramsSection />
      <WhyTrinitySection />
      <StatsSection />
      <FacilitiesSection />
      <ManagementSection />
      <DignitariesSection />
      <RecruitersSection />
      <PlacementsSection />
      <CTASection />
      <Footer />
      <FloatingActions />
      <AdmissionsModal />
    </div>
  );
}
