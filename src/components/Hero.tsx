"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-28 sm:pt-36 lg:pt-40 pb-14 sm:pb-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="max-w-3xl">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal text-[#F4EFE6] tracking-tight leading-[1.45] mb-6">
            We test your hardware so it doesn&apos;t fail in the real world.
          </h1>

          <p className="text-lg sm:text-xl text-[#C8A96A] font-medium mb-5">
            Find the problem before your customer does.
          </p>

          <p className="text-base sm:text-lg text-[#B9B3A8] max-w-2xl leading-relaxed mb-9">
            ELL-AI is an AI-powered validation platform that helps engineers discover system boundaries, identify potential failures, and improve the reliability of physical systems. It plans the tests, runs them, finds what goes wrong, and tells your engineers what to fix and what to test next.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#demo"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-md bg-[#C8A96A] text-sm font-semibold text-[#0C0C0E] transition-colors hover:bg-[#d6b97d]"
            >
              <span>See ELL-AI in action</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#workflow"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-md bg-transparent border border-[#2E2A24] text-sm font-medium text-[#F4EFE6] transition-colors hover:border-[#C8A96A]"
            >
              How ELL-AI works
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
