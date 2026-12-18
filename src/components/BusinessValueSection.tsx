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
          <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#E0B04A] mb-3">
            Business Value
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F4EFE6] tracking-tight leading-[1.45] mb-4">
            Fewer surprises. Faster decisions.
          </h2>
          <p className="text-base sm:text-lg text-[#B9B3A8] leading-relaxed">
            Better testing is not only an engineering win. It is a business advantage.
          </p>
        </div>

        {/* 3 Editorial Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 mb-16">
          {pillars.map((pillar) => (
            <div key={pillar.num} className="flex flex-col">
              {/* Copper top rule with Ice Blue dot */}
              <div className="flex items-center mb-6" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-[#8DB8E8] shrink-0" />
                <div className="h-px flex-1 bg-[#E0B04A]/45" />
              </div>

              <span className="font-serif text-2xl text-[#E0B04A] mb-2">
                {pillar.num}
              </span>

              <h3 className="text-xl font-semibold text-[#F4EFE6] mb-3">
                {pillar.title}
              </h3>

              <p className="text-sm text-[#B9B3A8] leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Next Step Strip */}
        <div className="pt-6 border-t border-[#2E2A24] flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-10">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#8DB8E8] shrink-0">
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
