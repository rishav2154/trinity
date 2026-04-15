import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PlacementsSection } from "@/components/PlacementsSection";

export const Route = createFileRoute("/placements")({
  head: () => ({
    meta: [
      { title: "Placements — Trinity Institute of Professional Studies" },
      { name: "description", content: "Explore placement records, top recruiters, and career outcomes at TIPS." },
      { property: "og:title", content: "Placements — TIPS" },
      { property: "og:description", content: "95% placement rate with top companies like Google, Microsoft, Deloitte and more." },
    ],
  }),
  component: PlacementsPage,
});

function PlacementsPage() {
  return (
    <div className="min-h-screen bg-navy-deep">
      <Navbar />
      <div className="pt-20">
        <PlacementsSection />
      </div>
      <Footer />
    </div>
  );
}
