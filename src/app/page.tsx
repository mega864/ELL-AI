import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import WorkflowSection from "@/components/WorkflowSection";
import DemoSection from "@/components/DemoSection";
import BusinessValueSection from "@/components/BusinessValueSection";
import IndustriesSection from "@/components/IndustriesSection";
import PilotSection from "@/components/PilotSection";
import FoundersSection from "@/components/FoundersSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0C0C0E] text-[#F4EFE6] selection:bg-[#C8A96A] selection:text-[#0C0C0E] relative">
      <Navbar />
      <Hero />
      <ProblemSection />
      <WorkflowSection />
      <DemoSection />
      <BusinessValueSection />
      <IndustriesSection />
      <PilotSection />
      <FoundersSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
