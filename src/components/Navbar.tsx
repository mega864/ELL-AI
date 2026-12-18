"use client";

import React, { useState, useEffect, useCallback } from "react";
import Logo from "./Logo";
import { NAV_ITEMS } from "@/data/navigation";
import { SITE_CONFIG } from "@/lib/constants";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen, handleKeyDown]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0C0C0E]/95 backdrop-blur-md py-3.5 border-b border-[#2E2A24]"
            : "bg-[#0C0C0E]/85 md:bg-transparent py-4 sm:py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between">
            <Logo size="md" />

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-7">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-[#B9B3A8] hover:text-[#F4EFE6] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4EFE6] hover:text-[#C8A96A] transition-colors pl-2 border-l border-[#2E2A24]"
              >
                <span>Talk to us</span>
                <ArrowUpRight className="w-4 h-4 text-[#C8A96A]" />
              </a>
            </nav>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md bg-[#131316] border border-[#2E2A24] text-[#B9B3A8] hover:text-[#F4EFE6]"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#C8A96A]" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 flex flex-col bg-[#0C0C0E] overflow-y-auto h-dvh"
          style={{ paddingTop: "76px" }}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="flex flex-col flex-1 px-6 py-8 justify-between">
            <div className="flex flex-col divide-y divide-[#2E2A24]">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="flex items-center justify-between py-4 text-base font-medium text-[#F4EFE6] hover:text-[#C8A96A] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#9A7F4F]" />
                </a>
              ))}
              <a
                href="#contact"
                onClick={closeMenu}
                className="flex items-center justify-between py-4 text-base font-medium text-[#F4EFE6] hover:text-[#C8A96A] transition-colors"
              >
                <span>Talk to us</span>
                <ArrowUpRight className="w-4 h-4 text-[#C8A96A]" />
              </a>
            </div>

            <div className="pt-6 border-t border-[#2E2A24]">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#C8A96A] text-sm font-semibold text-[#0C0C0E] hover:bg-[#d6b97d] transition-colors"
              >
                Talk to us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
