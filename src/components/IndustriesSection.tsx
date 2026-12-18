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
    <section id="industries" className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Section Header */}
        <div className="max-w-4xl mb-6">
          <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#E0B04A] mb-3">
            Where it helps
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F4EFE6] tracking-tight leading-[1.45] mb-4">
            Anywhere a machine must work every time.
          </h2>
          <p className="text-base sm:text-lg text-[#B9B3A8] leading-relaxed">
            Every machine runs on electronics and software. ELL-AI tests them before they reach your customer.
          </p>
        </div>

        {/* Toggle Button */}
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="industries-list"
          onClick={handleToggle}
          className="inline-flex items-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-md bg-[#131316] border border-[#2E2A24] hover:border-[#8DB8E8] text-[#F4EFE6] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DB8E8]"
        >
          <span>{expanded ? "Show less" : "See where ELL-AI fits"}</span>
          <ChevronDown
            className={`w-4 h-4 text-[#8DB8E8] ${reducedMotion ? "" : "transition-transform duration-300"} ${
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
                    className={`p-6 rounded-md bg-[#131316] border border-[#2E2A24] hover:border-[#E0B04A] flex flex-col ${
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
                      <div className="p-2 rounded bg-[#0C0C0E] border border-[#2E2A24]">
                        <Icon className="w-5 h-5 text-[#8DB8E8]" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-mono text-[#E0B04A]">
                        {ind.num}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-[#F4EFE6] mb-1">
                      {ind.title}
                    </h3>

                    <p className="text-sm text-[#B9B3A8] leading-relaxed">
                      {ind.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-md bg-[#8DB8E8] hover:bg-[#a3c7ee] text-[#0C0C0E] text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DB8E8]"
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
