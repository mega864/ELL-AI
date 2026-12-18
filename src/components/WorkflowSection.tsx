"use client";

import React from "react";

const stages = [
  {
    num: "01",
    title: "Requirement collection",
    subtitle: "Everything ELL-AI needs to know about your system.",
  },
  {
    num: "02",
    title: "AI and model selection",
    subtitle: "Turns requirements into an approved test plan.",
  },
  {
    num: "03",
    title: "Hardware and data",
    subtitle: "Runs the tests and captures the evidence.",
  },
  {
    num: "04",
    title: "AI validation",
    subtitle: "Finds out what failed, and why.",
  },
  {
    num: "05",
    title: "Boundary results",
    subtitle: "Clear results the engineer can sign off.",
  },
];

export default function WorkflowSection() {
  return (
    <section id="workflow" className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Section Header */}
        <div className="max-w-4xl mb-10">
          <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#D9B36C] mb-3">
            How ELL-AI works
          </div>
          <h2 className="font-display font-semibold text-lg sm:text-2xl lg:text-3xl text-[#F4EFE6] tracking-tight leading-snug mb-4">
            From requirements to engineering evidence.
          </h2>
          <p className="text-sm sm:text-lg text-[#A6AAB4] leading-relaxed">
            Five stages. Your engineer approves. Every result guides the next test.
          </p>
        </div>

        {/* 5-Stage Editorial Pipeline */}
        <div className="relative">
          <div
            className="hidden lg:block absolute top-[5px] left-0 right-0 h-px bg-[#D9B36C]/45"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {stages.map((stage) => (
              <div key={stage.num} className="relative flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-[#D9B36C] relative z-10 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="lg:hidden h-px flex-1 bg-[#262830]" aria-hidden="true" />
                </div>

                <span className="font-display font-semibold text-2xl text-[#D9B36C] mb-2">
                  {stage.num}
                </span>

                <h3 className="text-base font-semibold text-[#F4EFE6] leading-snug mb-2 lg:min-h-[44px]">
                  {stage.title}
                </h3>

                <p className="text-xs text-[#A6AAB4] leading-relaxed">
                  {stage.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Continuous Learning Loop Return Bracket */}
        <div className="mt-8 flex flex-col items-center">
          <div className="hidden lg:flex w-full items-center px-[8%]" aria-hidden="true">
            <div className="w-px h-3 bg-[#D9B36C]/50" />
            <div className="h-px flex-1 bg-[#D9B36C]/50" />
            <div className="w-px h-3 bg-[#D9B36C]/50" />
          </div>
          <p className="mt-3 text-sm font-medium text-[#D9B36C] text-center">
            Continuous learning loop: results guide the next test.
          </p>
        </div>

      </div>
    </section>
  );
}
