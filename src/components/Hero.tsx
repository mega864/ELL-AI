"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onNavigate?: (href: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full">
        <div className="max-w-5xl">
          <h1
            className="font-serif text-3xl sm:text-4xl lg:text-[52px] font-medium text-[#F4EFE6] tracking-normal mb-5"
            style={{ lineHeight: 1 }}
          >
            We test your Physical Systems so it doesn&apos;t fail in the real world.
          </h1>

          <p className="text-lg sm:text-xl text-[#E0B04A] font-medium mb-4">
            Find the problem before your customer does.
          </p>

          <p className="text-base sm:text-lg text-[#B9B3A8] leading-relaxed mb-8">
            ELL-AI is an AI-powered validation platform that helps engineers discover system boundaries, identify potential failures, and improve the reliability of physical systems. It plans the tests, runs them, finds what goes wrong, and tells your engineers what to fix and what to test next.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#demo"
              onClick={(e) => handleNav(e, "#demo")}
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-md bg-[#8DB8E8] text-sm font-semibold text-[#0C0C0E] transition-colors hover:bg-[#a3c7ee]"
            >
              <span>See ELL-AI in action</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#workflow"
              onClick={(e) => handleNav(e, "#workflow")}
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-md bg-transparent border border-[#2E2A24] text-sm font-medium text-[#F4EFE6] transition-colors hover:border-[#8DB8E8]"
            >
              How ELL-AI works
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
