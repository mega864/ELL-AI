"use client";

import React, { useEffect, useRef, useState } from "react";
import { FileCode, Combine, EyeOff, Clock, RotateCcw, Check } from "lucide-react";

const gaps = [
  {
    num: "01",
    title: "Every update needs new tests",
    problem: "Each software update means fresh testing, and teams fall behind.",
    answer: "ELL-AI writes the new tests for you, based on what the product is meant to do.",
    icon: FileCode,
  },
  {
    num: "02",
    title: "Small issues combine",
    problem: "A power dip, a hot day and a slight delay may each be fine alone. Together, they can break things.",
    answer: "ELL-AI tests combinations, not just one condition at a time.",
    icon: Combine,
  },
  {
    num: "03",
    title: "Nobody tests what they did not think of",
    problem: "Checklists cover what people expect, not the surprises.",
    answer: "ELL-AI tries the just about too much cases, right at the limit and slightly beyond.",
    icon: EyeOff,
  },
  {
    num: "04",
    title: "Finding the reason takes days",
    problem: "Engineers dig through huge piles of recorded data to find what went wrong.",
    answer: "ELL-AI points to what failed, when it failed, and the likely reason.",
    icon: Clock,
  },
  {
    num: "05",
    title: "Late surprises cost a lot",
    problem: "A problem found near launch means starting the testing again.",
    answer: "ELL-AI re-checks automatically after every change, so issues show up early.",
    icon: RotateCcw,
  },
];

export default function ProblemSection() {
  const [activeIndex, setActiveIndex] = useState(-1);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [spineProgress, setSpineProgress] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setSpineProgress(100);
      setActiveIndex(gaps.length - 1);
      return;
    }

    const observers: IntersectionObserver[] = [];
    rowRefs.current.forEach((el, i) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIndex((prev) => Math.max(prev, i));
          }
        },
        { threshold: 0.35 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const target = activeIndex < 0 ? 0 : ((activeIndex + 1) / gaps.length) * 100;
    setSpineProgress(target);
  }, [activeIndex, reducedMotion]);

  return (
    <section id="problem" className="py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#C8A96A] mb-3">
            Why testing is hard
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F4EFE6] tracking-tight leading-[1.45] mb-4">
            Testing physical products is slow, and problems still slip through.
          </h2>
          <p className="text-base sm:text-lg text-[#B9B3A8] leading-relaxed">
            Most teams test with fixed checklists written by hand. But real life is messier. Heat, power changes and tiny delays can combine in ways nobody planned for, and the problem shows up late, when fixing it costs the most.
          </p>
        </div>

        {/* Desktop column headings */}
        <div className="hidden md:grid md:grid-cols-[32px_1fr_1fr] gap-x-6 mb-4">
          <div />
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#B9B3A8]/70">
            The problem
          </span>
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C8A96A]">
            What ELL-AI does
          </span>
        </div>

        {/* Spine + Rows */}
        <div className="relative">
          <div
            className="hidden md:block absolute left-[15px] top-0 bottom-0 w-px bg-[#2E2A24] overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="w-full bg-[#C8A96A] origin-top"
              style={{
                height: `${spineProgress}%`,
                transition: reducedMotion ? "none" : "height 0.7s ease-out",
              }}
            />
          </div>

          <div className="md:hidden mb-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A96A]">
              ELL-AI
            </span>
          </div>

          {gaps.map((gap, i) => {
            const Icon = gap.icon;
            const isActive = i <= activeIndex;
            const isHovered = hoveredIndex === i;

            return (
              <div
                key={gap.num}
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                className="relative py-5 md:py-6 md:grid md:grid-cols-[32px_1fr_1fr] md:gap-x-6 cursor-default"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Spine node */}
                <div className="hidden md:flex items-start justify-center pt-1.5">
                  <div
                    className="w-[12px] h-[12px] rounded-full border flex-shrink-0 z-10"
                    style={{
                      borderColor: isActive ? "#C8A96A" : "#2E2A24",
                      backgroundColor: isActive ? "#C8A96A" : "#0C0C0E",
                      transition: reducedMotion ? "none" : "border-color 0.5s, background-color 0.5s",
                    }}
                    aria-hidden="true"
                  />
                </div>

                {/* Mobile inline node */}
                <div className="md:hidden flex items-center gap-2.5 mb-2.5">
                  <span className="text-xs font-mono text-[#C8A96A]">{gap.num}</span>
                  <span className="text-sm font-semibold text-[#F4EFE6]">{gap.title}</span>
                </div>

                {/* Problem card */}
                <div
                  className={`p-5 rounded-md border border-dashed border-[#2E2A24] bg-[#131316]/60 mb-3 md:mb-0 transition-opacity duration-200 ${
                    isHovered ? "opacity-75" : "opacity-100"
                  }`}
                >
                  <div className="hidden md:flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-[#9A7F4F] flex-shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#F4EFE6]">{gap.title}</span>
                  </div>
                  <p className="text-sm text-[#B9B3A8] leading-relaxed">{gap.problem}</p>
                </div>

                {/* Answer card */}
                <div
                  className={`p-5 rounded-md bg-[#131316] border border-[#2E2A24] border-l-2 transition-colors duration-200 ${
                    isHovered ? "border-[#9A7F4F]" : ""
                  }`}
                  style={{ borderLeftColor: "#C8A96A" }}
                >
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#C8A96A] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-sm font-medium text-[#F4EFE6] leading-relaxed">{gap.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Summary */}
        <div className="mt-10 pt-6 border-t border-[#2E2A24] flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
          <span className="text-xs font-mono text-[#C8A96A] uppercase tracking-[0.2em] shrink-0">
            The real gap
          </span>
          <p className="text-base font-medium text-[#F4EFE6]">
            Knowing which test to run next, and what the results mean.
          </p>
        </div>

      </div>
    </section>
  );
}
