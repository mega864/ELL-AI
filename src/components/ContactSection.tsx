"use client";

import React from "react";
import { SITE_CONFIG } from "@/lib/constants";
import { MessageSquare, ShieldCheck, ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-12 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pt-10 border-t border-[#262830]">

          {/* Left: Editorial Heading & Copy */}
          <div className="lg:col-span-7">
            <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#D9B36C] mb-3">
              Start a conversation
            </div>
            <h2 className="font-display font-semibold text-lg sm:text-2xl lg:text-3xl text-[#F4EFE6] tracking-tight leading-snug mb-4">
              What&apos;s the one thing you&apos;d like tested?
            </h2>
            <p className="text-base text-[#D9B36C] font-medium mb-3">
              One function. One setup. Clear evidence.
            </p>
            <p className="text-sm sm:text-base text-[#A6AAB4] max-w-xl leading-relaxed">
              Have a product or system you want to check? Message our founders directly and we&apos;ll outline a small pilot together.
            </p>
          </div>

          {/* Right: Single Primary CTA + Subtle Secondary Link */}
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-md bg-[#D9B36C] text-sm font-semibold text-[#111216] transition-colors hover:bg-[#E4C383]"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>{SITE_CONFIG.whatsappLabel}</span>
            </a>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#A6AAB4]/80 lg:justify-end">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D9B36C]" />
                <span>You&apos;ll talk directly to our engineering team.</span>
              </span>
              <a
                href={SITE_CONFIG.companyLinkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#F4EFE6] hover:text-[#D9B36C] transition-colors"
              >
                <span>Follow ELL-AI on LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D9B36C]" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
