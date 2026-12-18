"use client";

import React from "react";

const pillars = [
  {
    num: "01",
    title: "Save engineering time",
    detail: "Your engineers spend less time writing tests and more time improving the product.",
  },
  {
    num: "02",
    title: "Decide faster",
    detail: "Clear evidence on each failure helps your team decide what to fix first.",
  },
  {
    num: "03",
    title: "Reduce late rework",
    detail: "Finding problems early protects your budget, launch date and customer trust.",
  },
];

export default function BusinessValueSection() {
  return (
    <section id="value" className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Section Header */}
        <div className="max-w-4xl mb-10">
          <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#D9B36C] mb-3">
            Business Value
          </div>
          <h2 className="font-display font-semibold text-lg sm:text-2xl lg:text-3xl text-[#F4EFE6] tracking-tight leading-snug mb-4">
            Fewer surprises. Faster decisions.
          </h2>
          <p className="text-sm sm:text-lg text-[#A6AAB4] leading-relaxed">
            Better testing is not only an engineering win. It is a business advantage.
          </p>
        </div>

        {/* 3 Editorial Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 mb-16">
          {pillars.map((pillar) => (
            <div key={pillar.num} className="flex flex-col">
              {/* Copper top rule with Ice Blue dot */}
              <div className="flex items-center mb-6" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-[#D9B36C] shrink-0" />
                <div className="h-px flex-1 bg-[#D9B36C]/45" />
              </div>

              <span className="font-display font-semibold text-2xl text-[#D9B36C] mb-2">
                {pillar.num}
              </span>

              <h3 className="text-xl font-semibold text-[#F4EFE6] mb-3">
                {pillar.title}
              </h3>

              <p className="text-sm text-[#A6AAB4] leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Next Step Strip */}
        <div className="pt-6 border-t border-[#262830] flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-10">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D9B36C] shrink-0">
            Next Step
          </span>
          <p className="text-base font-medium text-[#F4EFE6]">
            Start with one function. Validate the results. Scale with confidence.
          </p>
        </div>

      </div>
    </section>
  );
}
