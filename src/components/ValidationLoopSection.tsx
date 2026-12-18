"use client";

import React, { useState } from "react";

const loopSteps = [
  {
    num: 1,
    title: "You describe",
    detail: "Share what your product must do, and its limits.",
  },
  {
    num: 2,
    title: "AI understands",
    detail: "Reads your requirements, signals and past results.",
  },
  {
    num: 3,
    title: "AI plans tests",
    detail: "Normal, near-limit and beyond-limit scenarios.",
  },
  {
    num: 4,
    title: "Engineer approves",
    detail: "Nothing runs without your sign-off.",
  },
  {
    num: 5,
    title: "Tests run",
    detail: "On a simulator or test setup, within safe limits.",
  },
  {
    num: 6,
    title: "Cause found",
    detail: "Compares actual with expected and traces why.",
  },
  {
    num: 7,
    title: "Next test planned",
    detail: "An evidence report, then the next best test.",
  },
];

export default function ValidationLoopSection() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const current = loopSteps.find((s) => s.num === activeStep) ?? loopSteps[0];

  return (
    <section id="validation-loop" className="py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#C8A96A] mb-3">
              Continuous Validation
            </div>
            <h2 className="font-display font-semibold text-3xl sm:text-5xl text-[#F4EFE6] tracking-tight leading-[1.12] mb-5">
              Engineer in control, at every step.
            </h2>
            <p className="text-sm sm:text-lg text-[#A6AAB4] leading-relaxed mb-8">
              Tell ELL-AI what your product must do. It plans the tests, your engineer approves them, and the results show what failed, why, and what to test next.
            </p>

            {/* Interactive Step Readout */}
            <div className="p-5 rounded-xl bg-[#18191E] border border-[#262830] mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8A96A]">
                  Step 0{current.num} of 07
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#9A7F4F]">
                  {current.num <= 2
                    ? "Understand"
                    : current.num <= 5
                    ? "Prove"
                    : "Learn"}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-[#F4EFE6] mb-1">
                {current.title}
              </h3>
              <p className="text-sm text-[#A6AAB4] leading-relaxed">
                {current.detail}
              </p>
            </div>

            <p className="text-sm font-medium text-[#9A7F4F]">
              Tests stay within limits you approve.
            </p>
          </div>

          {/* Right Column: Desktop Circular Loop + Mobile Vertical Loop */}
          <div className="lg:col-span-7">
            {/* Desktop Radial Ring */}
            <div className="hidden md:block relative w-full max-w-[560px] mx-auto aspect-square">
              <svg
                viewBox="0 0 500 500"
                className="w-full h-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="goldLoopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C8A96A" />
                    <stop offset="65%" stopColor="#C8A96A" />
                    <stop offset="100%" stopColor="#9A7F4F" />
                  </linearGradient>
                </defs>
                {/* Outer subtle guide */}
                <circle
                  cx="250"
                  cy="250"
                  r="142"
                  fill="none"
                  stroke="#262830"
                  strokeWidth="1"
                />
                {/* Gold ring */}
                <circle
                  cx="250"
                  cy="250"
                  r="142"
                  fill="none"
                  stroke="url(#goldLoopGrad)"
                  strokeWidth="1.75"
                  strokeDasharray="6 4"
                  opacity="0.7"
                />
              </svg>

              {/* Center label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-12 text-center">
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#9A7F4F] mb-2">
                  Understand · Prove · Learn
                </span>
                <p className="font-display font-semibold text-2xl text-[#F4EFE6] leading-snug">
                  Engineer in
                  <br />
                  control
                </p>
              </div>

              {/* 7 Positioned Nodes around the circle */}
              {loopSteps.map((step, idx) => {
                const angleDeg = -90 + (idx * 360) / loopSteps.length;
                const angleRad = (angleDeg * Math.PI) / 180;
                const radiusPct = 36;
                const leftPct = 50 + radiusPct * Math.cos(angleRad);
                const topPct = 50 + radiusPct * Math.sin(angleRad);
                const isSelected = activeStep === step.num;
                const isLateStep = step.num >= 6;

                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(step.num)}
                    onMouseEnter={() => setActiveStep(step.num)}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                    className={`absolute group flex flex-col items-center text-center focus-visible:outline-none`}
                    aria-label={`Step ${step.num}: ${step.title}`}
                    aria-pressed={isSelected}
                  >
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-mono font-semibold border transition-all duration-200 ${
                        isSelected
                          ? "bg-[#C8A96A] text-[#111216] border-[#C8A96A] scale-110"
                          : isLateStep
                          ? "bg-[#111216] text-[#9A7F4F] border-[#9A7F4F] group-hover:border-[#C8A96A] group-hover:text-[#F4EFE6]"
                          : "bg-[#111216] text-[#F4EFE6] border-[#C8A96A] group-hover:bg-[#18191E]"
                      }`}
                    >
                      {step.num}
                    </span>
                    <span
                      className={`mt-1.5 px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap transition-colors ${
                        isSelected
                          ? "text-[#C8A96A] bg-[#111216]/90"
                          : "text-[#F4EFE6] bg-[#111216]/80"
                      }`}
                    >
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Vertical Loop */}
            <div className="md:hidden relative pl-6 border-l border-[#262830] space-y-5">
              {loopSteps.map((step) => {
                const isSelected = activeStep === step.num;
                const isLateStep = step.num >= 6;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(step.num)}
                    className="relative w-full text-left block focus-visible:outline-none"
                  >
                    <span
                      className={`absolute -left-[35px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-mono border ${
                        isSelected
                          ? "bg-[#C8A96A] text-[#111216] border-[#C8A96A]"
                          : isLateStep
                          ? "bg-[#111216] text-[#9A7F4F] border-[#9A7F4F]"
                          : "bg-[#111216] text-[#F4EFE6] border-[#C8A96A]"
                      }`}
                    >
                      {step.num}
                    </span>
                    <div className="text-sm font-semibold text-[#F4EFE6]">
                      {step.title}
                    </div>
                    <div className="text-xs text-[#A6AAB4] leading-relaxed mt-0.5">
                      {step.detail}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
