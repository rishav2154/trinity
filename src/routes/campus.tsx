import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StatsSection } from "@/components/StatsSection";

export const Route = createFileRoute("/campus")({
  head: () => ({
    meta: [
      { title: "Campus — Trinity Institute of Professional Studies" },
      { name: "description", content: "Explore TIPS campus infrastructure, labs, library, and student life." },
      { property: "og:title", content: "Campus — TIPS" },
      { property: "og:description", content: "World-class infrastructure and vibrant campus life at Trinity." },
    ],
  }),
  component: CampusPage,
});

function CampusPage() {
  return (
    <div className="min-h-screen bg-navy-deep">
      <Navbar />
      <div className="pt-20">
        <StatsSection />
      </div>
      <Footer />
    </div>
  );
}
