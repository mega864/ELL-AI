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
  const spineRef = useRef<HTMLDivElement>(null);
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
        { threshold: 0.4 }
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
    <section id="problem" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-sm sm:text-base font-semibold uppercase tracking-wider text-[#FF4545] mb-3">
            Why testing is hard
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-4">
            Testing physical products is slow, and problems still slip through.
          </h2>
          <p className="text-lg text-[#A1A5AD] leading-relaxed">
            Most teams test with fixed checklists written by hand. But real life is messier. Heat, power changes and tiny delays can combine in ways nobody planned for, and the problem shows up late, when fixing it costs the most.
          </p>
        </div>

        {/* Desktop column headings */}
        <div className="hidden md:grid md:grid-cols-[32px_1fr_1fr] gap-x-6 mb-4 pl-0">
          <div />
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#A1A5AD]/60 pl-10">
            The problem
          </span>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#A1A5AD]/60">
            What ELL-AI does
          </span>
        </div>

        {/* Spine + Rows */}
        <div className="relative">

          {/* Vertical spine — desktop only */}
          <div
            ref={spineRef}
            className="hidden md:block absolute left-[15px] top-0 bottom-0 w-px bg-[#2E2C2C] overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="w-full bg-[#FF4545] origin-top transition-all duration-700 ease-out"
              style={{
                height: `${spineProgress}%`,
                transition: reducedMotion ? "none" : "height 0.7s ease-out",
              }}
            />
          </div>

          {/* Mobile ELL-AI label shown once above first answer */}
          <div className="md:hidden mb-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF4545]">ELL-AI</span>
          </div>

          {gaps.map((gap, i) => {
            const Icon = gap.icon;
            const isActive = i <= activeIndex;
            const isHovered = hoveredIndex === i;

            return (
              <div
                key={gap.num}
                ref={(el) => { rowRefs.current[i] = el; }}
                className="relative py-5 md:py-6 md:grid md:grid-cols-[32px_1fr_1fr] md:gap-x-6 cursor-default"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Spine node */}
                <div className="hidden md:flex items-start justify-center pt-1">
                  <div
                    className="w-[14px] h-[14px] rounded-full border-2 flex-shrink-0 transition-colors duration-500 z-10"
                    style={{
                      borderColor: isActive ? "#FF4545" : "#2E2C2C",
                      backgroundColor: isActive ? "#FF4545" : "#1E1C1C",
                      transition: reducedMotion ? "none" : "border-color 0.5s, background-color 0.5s",
                    }}
                    aria-hidden="true"
                  />
                </div>

                {/* Mobile: number node inline */}
                <div className="md:hidden flex items-center gap-2 mb-2">
                  <div
                    className="w-[10px] h-[10px] rounded-full flex-shrink-0"
                    style={{ backgroundColor: isActive ? "#FF4545" : "#2E2C2C" }}
                    aria-hidden="true"
                  />
                  <span className="text-[10px] font-mono text-[#FF4545]">{gap.num}</span>
                  <span className="text-sm font-bold text-white">{gap.title}</span>
                </div>

                {/* Problem card */}
                <div
                  className={`
                    p-4 rounded-lg border border-dashed border-[#2E2C2C] bg-[#212121]
                    mb-3 md:mb-0
                    transition-opacity duration-200
                    ${isHovered ? "opacity-70" : "opacity-100"}
                  `}
                >
                  <div className="hidden md:flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-[#A1A5AD]/60 flex-shrink-0" aria-hidden="true" />
                    <span className="text-xs font-bold text-white">{gap.title}</span>
                  </div>
                  <div className="md:hidden flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4 text-[#A1A5AD]/60 flex-shrink-0" aria-hidden="true" />
                  </div>
                  <p className="text-sm text-[#A1A5AD] leading-relaxed">{gap.problem}</p>
                </div>

                {/* Answer card */}
                <div
                  className={`
                    p-4 rounded-lg bg-[#212121] border-l-[3px] border border-[#2E2C2C]
                    transition-shadow duration-200
                    ${isHovered ? "shadow-[0_0_20px_0_rgba(255,69,69,0.2)]" : ""}
                  `}
                  style={{ borderLeftColor: "#FF4545" }}
                >
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#FF4545] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-sm font-medium text-white leading-relaxed">{gap.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Banner */}
        <div className="mt-10 p-6 rounded-lg bg-[#212121] border border-[#2E2C2C]">
          <span className="text-xs font-mono text-[#FF4545] uppercase tracking-wider block mb-0.5">
            The real gap
          </span>
          <p className="text-base font-semibold text-white">
            Knowing which test to run next, and what the results mean.
          </p>
        </div>

      </div>
    </section>
  );
}
