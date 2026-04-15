import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProgramsSection } from "@/components/ProgramsSection";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Programs — Trinity Institute of Professional Studies" },
      { name: "description", content: "Explore BBA, BCA, B.Com, MBA, BA LLB, B.Ed and more programs at TIPS." },
      { property: "og:title", content: "Programs — TIPS" },
      { property: "og:description", content: "Academic programs designed to define futures at Trinity Institute." },
    ],
  }),
  component: ProgramsPage,
});

function ProgramsPage() {
  return (
    <div className="min-h-screen bg-navy-deep">
      <Navbar />
      <div className="pt-20">
        <ProgramsSection />
      </div>
      <Footer />
    </div>
  );
}
