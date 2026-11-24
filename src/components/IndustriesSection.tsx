"use client";

import React, { useEffect, useRef, useState } from "react";
import { Car, Plane, Truck, Zap, Bot, Smartphone, ChevronDown, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

const industries = [
  {
    num: "01",
    title: "Cars",
    detail: "Safer, more dependable vehicle electronics.",
    icon: Car,
  },
  {
    num: "02",
    title: "Aerospace",
    detail: "Reliable systems where failure is not an option.",
    icon: Plane,
  },
  {
    num: "03",
    title: "Heavy machinery",
    detail: "Equipment that holds up in tough conditions.",
    icon: Truck,
  },
  {
    num: "04",
    title: "Energy and power",
    detail: "Dependable systems behind electricity and batteries.",
    icon: Zap,
  },
  {
    num: "05",
    title: "Robotics",
    detail: "Machines that work reliably in the real world.",
    icon: Bot,
  },
  {
    num: "06",
    title: "Consumer electronics",
    detail: "Everyday products people can trust.",
    icon: Smartphone,
  },
];

export default function IndustriesSection() {
  const [expanded, setExpanded] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleToggle = () => {
    const next = !expanded;
    setExpanded(next);
    if (next && typeof window !== "undefined" && window.innerWidth < 768) {
      setTimeout(() => {
        listRef.current?.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "nearest",
        });
      }, reducedMotion ? 0 : 120);
    }
  };

  return (
    <section id="industries" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="max-w-3xl mb-8">
          <div className="text-sm sm:text-base font-semibold uppercase tracking-wider text-[#FF4545] mb-3">
            Where ELL-AI helps
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-4">
            Anywhere a machine must work every time.
          </h2>
          <p className="text-lg text-[#A1A5AD] leading-relaxed">
            Every machine runs on electronics and software. ELL-AI tests them before they reach your customer.
          </p>
        </div>

        {/* Toggle Button */}
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="industries-list"
          onClick={handleToggle}
          className="inline-flex items-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#212121] border border-[#2E2C2C] hover:border-[#FF4545] text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4545]"
        >
          <span>{expanded ? "Show less" : "See where ELL-AI fits"}</span>
          <ChevronDown
            className={`w-4 h-4 text-[#FF4545] ${reducedMotion ? "" : "transition-transform duration-300"} ${
              expanded ? "rotate-180" : "rotate-0"
            }`}
            aria-hidden="true"
          />
        </button>

        {/* Expandable Industry List */}
        <div
          id="industries-list"
          ref={listRef}
          inert={!expanded}
          className={`grid ${
            reducedMotion
              ? expanded
                ? "grid-rows-[1fr] mt-10"
                : "grid-rows-[0fr] hidden"
              : `transition-[grid-template-rows] duration-300 ease-out ${
                  expanded ? "grid-rows-[1fr] mt-10" : "grid-rows-[0fr]"
                }`
          }`}
        >
          <div className="overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((ind, i) => {
                const Icon = ind.icon;
                return (
                  <div
                    key={ind.title}
                    className={`p-6 rounded-xl bg-[#212121] border border-[#2E2C2C] hover:border-[#FF4545]/30 flex flex-col ${
                      reducedMotion
                        ? ""
                        : `transition-all duration-300 ease-out ${
                            expanded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                          }`
                    }`}
                    style={
                      reducedMotion
                        ? undefined
                        : { transitionDelay: expanded ? `${i * 50}ms` : "0ms" }
                    }
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2 rounded-md bg-[#1E1C1C] border border-[#2E2C2C]">
                        <Icon className="w-5 h-5 text-[#FF4545]" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-mono text-[#A1A5AD]">
                        {ind.num}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-1">
                      {ind.title}
                    </h3>

                    <p className="text-sm text-[#A1A5AD] leading-relaxed">
                      {ind.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Single CTA inside expanded area */}
            <div className="mt-8">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-lg bg-[#FF4545] hover:bg-[#e03d3d] text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4545]"
              >
                <span>Can ELL-AI test your product? Ask us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
