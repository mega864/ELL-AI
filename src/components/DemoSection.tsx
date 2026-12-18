"use client";

import React, { useEffect, useRef, useState } from "react";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

const cards = [
  {
    tag: "NORMAL CONDITIONS",
    description: "The obstacle is clear and the motor runs slowly.",
    question: "Does it see the obstacle and stop?",
    pressure: 33,
    borderClass: "border-[#2E2A24]",
  },
  {
    tag: "NEAR THE LIMIT",
    description: "The obstacle is near, the motor is faster, or the signal is weak.",
    question: "Does it still stop without a long delay?",
    pressure: 66,
    borderClass: "border-[#E0B04A]/60",
  },
  {
    tag: "BEYOND THE LIMIT",
    description: "The obstacle is out of range, or the sensor readings are missing or late.",
    question: "Does it raise a warning and respond safely?",
    pressure: 100,
    borderClass: "border-[#8DB8E8]",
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
      className="h-1 w-full rounded-full bg-[#2E2A24] overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#E0B04A] to-[#8DB8E8]"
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

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="demo" className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10" ref={sectionRef}>

        {/* Section Header */}
        <div className="max-w-4xl mb-8">
          <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#E0B04A] mb-3">
            See ELL-AI in action
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F4EFE6] tracking-tight leading-[1.45] mb-4">
            Does it stop in time? We test that.
          </h2>
          <p className="text-base sm:text-lg text-[#B9B3A8] leading-relaxed">
            We built an emergency braking prototype: distance sensors watch for an obstacle, a motor must stop in time, and ELL-AI pushes it to find where it breaks.
          </p>
        </div>

        {/* Demo Video + Executive Summary Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          <div className="lg:col-span-7 rounded-md border border-[#2E2A24] bg-[#131316] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#2E2A24] text-[11px] font-mono uppercase tracking-[0.18em] text-[#B9B3A8]">
              <span>Prototype Bench Run · Emergency Braking</span>
              <span className="text-[#8DB8E8]">Live Capture</span>
            </div>
            <div className="aspect-video w-full bg-[#0C0C0E] flex-1">
              <video
                src={SITE_CONFIG.demoVideoUrl}
                controls
                playsInline
                preload="none"
                className="w-full h-full object-contain"
                aria-label="ELL-AI emergency braking prototype demonstration video"
              />
            </div>
          </div>

          <div className="lg:col-span-5 rounded-md border border-[#2E2A24] bg-[#131316] p-6 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E0B04A] block mb-3">
                What this run proves
              </span>
              <h3 className="font-serif text-2xl text-[#F4EFE6] leading-snug mb-4">
                Real hardware, pushed from normal use to the breaking point.
              </h3>
              <ul className="space-y-3 text-sm text-[#B9B3A8] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#E0B04A] font-mono text-xs mt-0.5">01</span>
                  <span>Starts with safe, everyday braking conditions.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#E0B04A] font-mono text-xs mt-0.5">02</span>
                  <span>Tightens distance, speed, and signal quality near the limit.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#E0B04A] font-mono text-xs mt-0.5">03</span>
                  <span>Verifies safe warnings when sensor data is late or missing.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-[#2E2A24]">
              <div className="flex items-start gap-2.5 mb-4">
                <ShieldCheck className="w-4 h-4 text-[#8DB8E8] mt-0.5 shrink-0" aria-hidden="true" />
                <p className="text-xs text-[#F4EFE6] leading-relaxed">
                  ELL-AI shows where the system works well, where it struggles, and what to improve.
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8DB8E8] hover:underline"
              >
                <span>Walk through this prototype with us</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Pressure Progression */}
        <div className="relative mb-8">
          <div
            className="hidden md:block absolute left-0 right-0 h-px bg-gradient-to-r from-[#2E2A24] via-[#E0B04A] to-[#8DB8E8]"
            style={{ top: "28px" }}
            aria-hidden="true"
          />
          <div
            className="md:hidden absolute left-[15px] top-0 bottom-0 w-px bg-gradient-to-b from-[#2E2A24] via-[#E0B04A] to-[#8DB8E8]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {cards.map((card, i) => (
              <div key={card.tag} className="relative flex flex-col pl-8 md:pl-0">
                <div
                  className="md:hidden absolute left-[9px] top-6 w-3 h-3 rounded-full border-2 border-[#8DB8E8] bg-[#0C0C0E] z-10"
                  aria-hidden="true"
                />

                <div
                  className={`flex flex-col gap-3 p-5 rounded-md bg-[#131316] border ${card.borderClass} h-full`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="hidden md:block w-2 h-2 rounded-full flex-shrink-0"
                      style={{
                        backgroundColor:
                          i === 0 ? "#2E2A24" : i === 1 ? "#E0B04A" : "#8DB8E8",
                      }}
                      aria-hidden="true"
                    />
                    <span className={`text-[10px] font-mono uppercase tracking-[0.2em] ${i === 2 ? "text-[#8DB8E8]" : "text-[#E0B04A]"}`}>
                      {card.tag}
                    </span>
                  </div>

                  <p className="text-sm text-[#B9B3A8] leading-relaxed flex-1">
                    {card.description}
                  </p>

                  <div className="pt-3 border-t border-[#2E2A24]">
                    <p className="text-sm font-semibold text-[#F4EFE6] leading-snug mb-3">
                      {card.question}
                    </p>
                    <PressureBar pressure={card.pressure} animate={inView} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
