"use client";

import React from "react";
import { FOUNDERS_DATA, Founder } from "@/data/founders";
import { ArrowUpRight } from "lucide-react";

function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24Z" />
    </svg>
  );
}

export default function FoundersSection() {
  return (
    <section id="about" className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Section Header */}
        <div className="max-w-4xl mb-10">
          <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#E0B04A] mb-3">
            Our team
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F4EFE6] tracking-tight leading-[1.45] mb-4">
            Built by engineers who&apos;ve felt this problem.
          </h2>
          <p className="text-base sm:text-lg text-[#B9B3A8] leading-relaxed">
            We bring together hardware testing, automotive systems, AI engineering, and product execution.
          </p>
        </div>

        {/* 4 Founders Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FOUNDERS_DATA.map((founder: Founder) => {
            const hasLinkedIn = Boolean(founder.linkedInUrl);

            return (
              <div
                key={founder.id}
                className="p-6 rounded-md bg-[#131316] border border-[#2E2A24] hover:border-[#E0B04A] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded bg-[#0C0C0E] border border-[#2E2A24] flex items-center justify-center mb-5">
                    <span className="text-sm font-mono font-semibold text-[#8DB8E8]">
                      {founder.initials}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#F4EFE6] mb-1">
                    {founder.name}
                  </h3>

                  <p className="text-xs font-mono uppercase tracking-wider text-[#E0B04A] mb-3">
                    {founder.role}
                  </p>

                  <p className="text-xs text-[#B9B3A8] leading-relaxed mb-6">
                    {founder.bio}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#2E2A24] mt-auto">
                  {hasLinkedIn ? (
                    <a
                      href={founder.linkedInUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-mono text-[#B9B3A8] hover:text-[#F4EFE6] transition-colors group"
                      aria-label={`${founder.name} on LinkedIn`}
                    >
                      <LinkedInIcon className="w-3.5 h-3.5 text-[#8DB8E8]/80 group-hover:text-[#8DB8E8]" />
                      <span>LinkedIn Profile</span>
                      <ArrowUpRight className="w-3 h-3 text-[#8DB8E8]/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-[#B9B3A8]/50">
                      Profile Link Pending
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
