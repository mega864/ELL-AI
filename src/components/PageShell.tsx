"use client";

import React, { useEffect, useState, useCallback } from "react";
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

export type SectionKey =
  | "overview"
  | "problem"
  | "workflow"
  | "demo"
  | "value"
  | "about"
  | "contact";

const HASH_TO_SECTION: Record<string, SectionKey> = {
  "#hero": "overview",
  "#problem": "problem",
  "#workflow": "workflow",
  "#demo": "demo",
  "#value": "value",
  "#industries": "value",
  "#pilot": "workflow",
  "#about": "about",
  "#contact": "contact",
};

export default function PageShell() {
  const [activeSection, setActiveSection] = useState<SectionKey>("overview");

  const navigateTo = useCallback((href: string) => {
    const next = HASH_TO_SECTION[href] ?? "overview";
    setActiveSection(next);

    if (typeof window !== "undefined") {
      if (href === "#hero") {
        window.history.replaceState(null, "", "#hero");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.history.replaceState(null, "", href);
        setTimeout(() => {
          const target = document.getElementById(href.replace("#", ""));
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }, 40);
      }
    }
  }, []);

  // Support browser back/forward or direct hash URLs on load
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash;
      if (hash && HASH_TO_SECTION[hash]) {
        setActiveSection(HASH_TO_SECTION[hash]);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  return (
    <main
      className="min-h-screen bg-[#111216] text-[#F4EFE6] selection:bg-[#D9B36C] selection:text-[#111216] relative flex flex-col"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 40% at 50% 0%, rgba(217, 179, 108, 0.06), transparent 70%)",
      }}
    >
      <Navbar activeSection={activeSection} onNavigate={navigateTo} />

      <div className="flex-1">
        {activeSection === "overview" && (
          <>
            <Hero onNavigate={navigateTo} />
            <DemoSection />
          </>
        )}

        {activeSection === "problem" && (
          <div className="pt-16 sm:pt-20">
            <ProblemSection />
          </div>
        )}

        {activeSection === "workflow" && (
          <div className="pt-16 sm:pt-20">
            <WorkflowSection />
            <PilotSection />
          </div>
        )}

        {activeSection === "demo" && (
          <div className="pt-16 sm:pt-20">
            <DemoSection />
          </div>
        )}

        {activeSection === "value" && (
          <div className="pt-16 sm:pt-20">
            <BusinessValueSection />
            <IndustriesSection />
          </div>
        )}

        {activeSection === "about" && (
          <div className="pt-16 sm:pt-20">
            <FoundersSection />
          </div>
        )}

        {activeSection === "contact" && <div className="pt-16 sm:pt-20" />}

        <ContactSection />
      </div>

      <Footer onNavigate={navigateTo} />
    </main>
  );
}
