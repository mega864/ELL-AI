"use client";

import React, { useEffect, useRef, useState } from "react";
import { ShieldCheck, ArrowRight } from "lucide-react";

const cards = [
  {
    tag: "NORMAL CONDITIONS",
    description: "The obstacle is clear and the motor runs slowly.",
    question: "Does it see the obstacle and stop?",
    pressure: 33,
    borderClass: "border-[#2E2C2C]",
    glowClass: "",
  },
  {
    tag: "NEAR THE LIMIT",
    description: "The obstacle is near, the motor is faster, or the signal is weak.",
    question: "Does it still stop without a long delay?",
    pressure: 66,
    borderClass: "border-[#FF4545]/40",
    glowClass: "",
  },
  {
    tag: "BEYOND THE LIMIT",
    description: "The obstacle is out of range, or the sensor readings are missing or late.",
    question: "Does it raise a warning and respond safely?",
    pressure: 100,
    borderClass: "border-[#FF4545]",
    glowClass: "shadow-[0_0_28px_0_rgba(255,69,69,0.22)]",
  },
];

function PressureBar({ pressure, animate }: { pressure: number; animate: boolean }) {
  const [fill, setFill] = useState(0);

  useEffect(() => {
    if (!animate) return;
    const t = setTimeout(() => setFill(pressure), 80);
    return () => clearTimeout(t);
  }, [animate, pressure]);

  return (
    <div
      className="h-1.5 w-full rounded-full bg-[#2E2C2C] overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="h-full rounded-full bg-[#FF4545]"
        style={{
          width: `${fill}%`,
          transition: "width 700ms ease-out",
        }}
      />
    </div>
  );
}

export default function DemoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="demo" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={sectionRef}>

        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-sm sm:text-base font-semibold uppercase tracking-wider text-[#FF4545] mb-3">
            Our first demo
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-4">
            Does it stop in time? We test that.
          </h2>
          <p className="text-lg text-[#A1A5AD] leading-relaxed">
            We built emergency braking prototype: Distance sensors watch for an obstacle, a motor must stop in time, and ELL-AI pushes it to find where it breaks.
          </p>
        </div>

        {/* Pressure progression: connector line + cards */}
        <div className="relative mb-8">

          {/* Horizontal connector line — desktop */}
          <div
            className="hidden md:block absolute left-0 right-0 h-px bg-gradient-to-r from-[#2E2C2C] via-[#FF4545]/50 to-[#FF4545]"
            style={{ top: "28px" }}
            aria-hidden="true"
          />

          {/* Vertical connector line — mobile */}
          <div
            className="md:hidden absolute left-[15px] top-0 bottom-0 w-px bg-gradient-to-b from-[#2E2C2C] via-[#FF4545]/50 to-[#FF4545]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {cards.map((card, i) => (
              <div
                key={card.tag}
                className={`
                  relative flex flex-col
                  pl-8 md:pl-0
                `}
              >
                {/* Mobile: dot on vertical line */}
                <div
                  className="md:hidden absolute left-[9px] top-6 w-3 h-3 rounded-full border-2 border-[#FF4545] bg-[#1E1C1C] z-10"
                  aria-hidden="true"
                />

                {/* Card */}
                <div
                  className={`
                    flex flex-col gap-3 p-5 rounded-xl bg-[#212121] border ${card.borderClass} ${card.glowClass}
                    h-full
                  `}
                >
                  {/* Tag with dot on desktop */}
                  <div className="flex items-center gap-2">
                    <div
                      className="hidden md:block w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{
                        backgroundColor: i === 0 ? "#2E2C2C" : i === 1 ? "rgba(255,69,69,0.5)" : "#FF4545",
                      }}
                      aria-hidden="true"
                    />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF4545]">
                      {card.tag}
                    </span>
                  </div>

                  <p className="text-sm text-[#A1A5AD] leading-relaxed flex-1">{card.description}</p>

                  <div className="pt-3 border-t border-[#2E2C2C]">
                    <p className="text-sm font-semibold text-white leading-snug mb-3">
                      {card.question}
                    </p>
                    <PressureBar pressure={card.pressure} animate={inView} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Result line */}
        <div className="p-5 rounded-xl bg-[#212121] border border-[#2E2C2C] mb-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#FF4545] mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-base font-bold text-white leading-relaxed">
              ELL-AI shows where the system works well, where it struggles, and what to improve.
            </p>
          </div>
        </div>

        {/* Footer row */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-[#A1A5AD]">Want to see our prototype?</span>
          <a
            href="#contact"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#FF4545] hover:underline"
          >
            Talk to us
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

      </div>
    </section>
  );
}
