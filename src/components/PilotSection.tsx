"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

const steps = [
  {
    step: "01",
    title: "Pick one thing",
    detail: "One function that matters, such as whether it stops when something is in the way.",
  },
  {
    step: "02",
    title: "Agree on good",
    detail: "We set the limits and what counts as a pass together.",
  },
  {
    step: "03",
    title: "Set it up safely",
    detail: "We connect through a simulator or a small test setup.",
  },
  {
    step: "04",
    title: "Compare the results",
    detail: "Time saved, extra problems found, and clear reasons for each failure.",
  },
];

export default function PilotSection() {
  return (
    <section id="pilot" className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Section Header */}
        <div className="max-w-4xl mb-8">
          <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#E0B04A] mb-3">
            How we work with you
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F4EFE6] tracking-tight leading-[1.45] mb-4">
            Start small. See the proof.
          </h2>
          <p className="text-base sm:text-lg text-[#B9B3A8] leading-relaxed">
            No big commitment. We pick one thing to test and show you clear results.
          </p>
        </div>

        {/* 4 Steps Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-14">
          {steps.map((st) => (
            <div key={st.step} className="pt-5 border-t border-[#2E2A24] flex flex-col">
              <span className="font-serif text-2xl text-[#E0B04A] block mb-3">
                {st.step}
              </span>
              <h3 className="text-base font-semibold text-[#F4EFE6] mb-2">
                {st.title}
              </h3>
              <p className="text-sm text-[#B9B3A8] leading-relaxed">
                {st.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Value Anchor Strip */}
        <div className="p-7 sm:p-8 rounded-md bg-[#131316] border border-[#2E2A24] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="font-serif text-2xl text-[#F4EFE6]">
              One function. Clear evidence. Real improvement.
            </h4>
            <p className="text-sm text-[#B9B3A8]">
              What is the one thing you would like tested first?
            </p>
          </div>

          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-md bg-[#8DB8E8] text-sm font-semibold text-[#0C0C0E] tracking-wide transition-colors hover:bg-[#a3c7ee] shrink-0"
          >
            <span>Suggest a test for us</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
