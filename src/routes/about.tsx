import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhyTrinitySection } from "@/components/WhyTrinitySection";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Trinity Institute of Professional Studies" },
      { name: "description", content: "Learn about TIPS, our vision, mission, and commitment to excellence." },
      { property: "og:title", content: "About — TIPS" },
      { property: "og:description", content: "Discover the Trinity difference — accredited, industry-connected, future-ready." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-navy-deep">
      <Navbar />
      <div className="pt-20">
        <WhyTrinitySection />
      </div>
      <Footer />
    </div>
  );
}
