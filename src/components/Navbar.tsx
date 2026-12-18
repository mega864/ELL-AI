"use client";

import React, { useState, useEffect, useCallback } from "react";
import Logo from "./Logo";
import { NAV_ITEMS } from "@/data/navigation";
import { SITE_CONFIG } from "@/lib/constants";
import { SectionKey } from "./PageShell";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  activeSection?: SectionKey;
  onNavigate?: (href: string) => void;
}

const HREF_KEY: Record<string, SectionKey> = {
  "#hero": "overview",
  "#problem": "problem",
  "#workflow": "workflow",
  "#demo": "demo",
  "#value": "value",
  "#about": "about",
  "#contact": "contact",
};

export default function Navbar({ activeSection = "overview", onNavigate }: NavbarProps) {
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

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
    closeMenu();
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0C0C0E]/95 backdrop-blur-md py-3.5 border-b border-[#2E2A24]"
            : "bg-[#0C0C0E]/85 md:bg-transparent py-4 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between">
            <Logo size="md" onClick={() => onNavigate?.("#hero")} />

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-7">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === HREF_KEY[item.href];
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`text-sm font-medium transition-colors ${
                      isActive
                        ? "text-[#8DB8E8]"
                        : "text-[#B9B3A8] hover:text-[#F4EFE6]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "#contact")}
                className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors pl-2 border-l border-[#2E2A24] ${
                  activeSection === "contact"
                    ? "text-[#8DB8E8]"
                    : "text-[#F4EFE6] hover:text-[#8DB8E8]"
                }`}
              >
                <span>Talk to us</span>
                <ArrowUpRight className="w-4 h-4 text-[#8DB8E8]" />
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
                <X className="w-5 h-5 text-[#8DB8E8]" />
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
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === HREF_KEY[item.href];
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`flex items-center justify-between py-4 text-base font-medium transition-colors ${
                      isActive
                        ? "text-[#8DB8E8]"
                        : "text-[#F4EFE6] hover:text-[#8DB8E8]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#E0B04A]" />
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "#contact")}
                className={`flex items-center justify-between py-4 text-base font-medium transition-colors ${
                  activeSection === "contact"
                    ? "text-[#8DB8E8]"
                    : "text-[#F4EFE6] hover:text-[#8DB8E8]"
                }`}
              >
                <span>Talk to us</span>
                <ArrowUpRight className="w-4 h-4 text-[#8DB8E8]" />
              </a>
            </div>

            <div className="pt-6 border-t border-[#2E2A24]">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#8DB8E8] text-sm font-semibold text-[#0C0C0E] hover:bg-[#a3c7ee] transition-colors"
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
