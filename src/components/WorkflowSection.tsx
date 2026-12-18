"use client";

import React from "react";

const stages = [
  {
    num: "01",
    title: "Requirement collection",
    subtitle: "Everything ELL-AI needs to know about your system.",
    items: [
      "Engineer request",
      "System function and objective",
      "Requirements and limits",
      "Signal definitions",
      "Past results and firmware",
      "Approved operating limits",
    ],
  },
  {
    num: "02",
    title: "AI and model selection",
    subtitle: "Turns requirements into an approved test plan.",
    items: [
      "System understanding",
      "Knowledge retrieval",
      "Normal, boundary and unexpected tests",
      "Engineer review and approval",
      "Tests within approved limits",
    ],
  },
  {
    num: "03",
    title: "Hardware and data",
    subtitle: "Runs the tests and captures the evidence.",
    items: [
      "Simulation, HIL or physical bench",
      "Run tests through adapters",
      "Capture signals and logs",
      "Compare actual with expected",
      "Trace root cause from logs",
    ],
  },
  {
    num: "04",
    title: "AI validation",
    subtitle: "Finds out what failed, and why.",
    items: [
      "Compare actual vs expected",
      "Engineer review of evidence",
      "Failure pattern identification",
      "Report and recommendations",
      "Plan next and regression tests",
    ],
  },
  {
    num: "05",
    title: "Boundary results",
    subtitle: "Clear results the engineer can sign off.",
    items: [
      "Signal testing and timing",
      "Normal, near-limit, outside-limit",
      "Pass or fail, with risk",
      "Evidence for engineer review",
      "Next test: the loop continues",
    ],
  },
];

export default function WorkflowSection() {
  return (
    <section id="workflow" className="py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#C8A96A] mb-3">
            How ELL-AI works
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F4EFE6] tracking-tight leading-[1.45] mb-4">
            From requirements to engineering evidence.
          </h2>
          <p className="text-base sm:text-lg text-[#B9B3A8] leading-relaxed">
            Five stages. Your engineer approves. Every result guides the next test.
          </p>
        </div>

        {/* 5-Stage Editorial Pipeline */}
        <div className="relative">
          {/* Desktop connecting top line */}
          <div
            className="hidden lg:block absolute top-[5px] left-0 right-0 h-px bg-[#9A7F4F]/60"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {stages.map((stage) => (
              <div key={stage.num} className="relative flex flex-col">
                {/* Node dot */}
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-[#C8A96A] relative z-10 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="lg:hidden h-px flex-1 bg-[#2E2A24]" aria-hidden="true" />
                </div>

                <span className="font-serif text-2xl text-[#C8A96A] mb-2">
                  {stage.num}
                </span>

                <h3 className="text-base font-semibold text-[#F4EFE6] leading-snug mb-2 lg:min-h-[44px]">
                  {stage.title}
                </h3>

                <p className="text-xs text-[#B9B3A8] leading-relaxed">
                  {stage.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Continuous Learning Loop Return Bracket */}
        <div className="mt-8 flex flex-col items-center">
          <div className="hidden lg:flex w-full items-center px-[8%]" aria-hidden="true">
            <div className="w-px h-3 bg-[#9A7F4F]/60" />
            <div className="h-px flex-1 bg-[#9A7F4F]/60" />
            <div className="w-px h-3 bg-[#9A7F4F]/60" />
          </div>
          <p className="mt-3 text-sm font-medium text-[#C8A96A] text-center">
            Continuous learning loop: results guide the next test.
          </p>
        </div>

      </div>
    </section>
  );
}
