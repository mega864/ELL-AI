"use client";

import React from "react";
import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
}

export default function Logo({ size = "md", className = "", onClick }: LogoProps) {
  const iconSizes = {
    sm: "w-5 h-5",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-xl",
  };

  return (
    <Link
      href="#hero"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`group flex items-center gap-2.5 transition-opacity hover:opacity-90 focus:outline-none ${className}`}
      aria-label="ELL-AI Home"
    >
      <div className={`relative flex items-center justify-center ${iconSizes[size]}`}>
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect x="2" y="2" width="24" height="24" rx="4" stroke="#2E2A24" strokeWidth="1.5" />
          <path d="M7 8V20H19" stroke="#F4EFE6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="19" cy="8" r="2.75" fill="#8DB8E8" />
        </svg>
      </div>

      <div className="flex items-center gap-1 font-mono tracking-tight font-bold text-[#F4EFE6]">
        <span className={`${textSizes[size]} font-bold tracking-wider text-[#F4EFE6]`}>
          ELL
        </span>
        <span className="text-[#E0B04A] font-bold">.</span>
        <span className={`${textSizes[size]} font-bold tracking-wider text-[#F4EFE6]`}>
          AI
        </span>
      </div>
    </Link>
  );
}
