"use client";

import { useState } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/data/portfolioData";
import Icon from "@/components/ui/Icon";

/**
 * Sticky top navigation bar.
 * On desktop it shows inline links; on mobile/tablet it provides a collapsible menu
 * controlled with React's useState hook.
 */
function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleCloseMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-marshmallow/90 backdrop-blur-xl border-b-2 border-outline-variant transition-all">
      <div className="h-16 max-w-7xl mx-auto px-margin-mobile md:px-margin flex items-center justify-between gap-4">
        {/* Brand Logo & Role Pill */}
        <Link
          href="#"
          className="flex items-center gap-2 group cursor-pointer shrink-0"
          onClick={handleCloseMenu}
        >
          <span
            aria-hidden="true"
            className="w-9 h-9 rounded-full bg-bubblegum-pink text-white flex items-center justify-center font-bold text-lg pop-shadow-sm group-hover:rotate-12 transition-transform"
          >
            🫧
          </span>
          <div className="flex items-center gap-1.5">
            <span className="font-display font-extrabold text-lg sm:text-[22px] tracking-tight text-on-surface group-hover:text-primary transition-colors">
              Sneha Acharya
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-label-sm font-bold border border-secondary">
              QA ➔ DEV
            </span>
          </div>
        </Link>

        {/* Desktop Links + Primary CTA */}
        <div className="flex items-center gap-3 md:gap-space-lg">
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-label-md text-xs uppercase tracking-wider font-bold flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:text-bubblegum-pink hover:bg-bubblegum-light/60 transition-all ${
                  link.hasPing ? "text-bubble-dark" : "text-on-surface-variant"
                }`}
              >
                <span>
                  {link.emoji} {link.label}
                </span>
                {link.hasPing ? (
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-bubblegum-pink inline-block animate-ping"
                  />
                ) : null}
              </Link>
            ))}
          </nav>

          <Link
            href="#contact"
            className="px-3.5 sm:px-4 py-2 rounded-full bg-bubblegum-pink text-white font-label-md text-xs font-bold flex items-center gap-1.5 pop-shadow-sm hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[1px] active:translate-y-[1px] transition-all shrink-0"
          >
            <span aria-hidden="true">💖</span>
            <span>Let&apos;s Talk!</span>
          </Link>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-full bg-white border-2 border-outline-variant flex items-center justify-center text-on-surface hover:border-bubblegum-pink transition-colors"
          >
            <Icon name={isMobileMenuOpen ? "close" : "menu"} className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Collapsible Mobile / Tablet Drawer */}
      {isMobileMenuOpen ? (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-marshmallow/95 backdrop-blur-xl border-t border-outline-variant px-margin-mobile md:px-margin py-4 flex flex-col gap-2"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={handleCloseMenu}
              className="font-label-md text-sm uppercase tracking-wider font-bold text-on-surface hover:text-bubblegum-pink px-4 py-2.5 rounded-full hover:bg-bubblegum-light/60 transition-colors flex items-center justify-between"
            >
              <span>
                {link.emoji} {link.label}
              </span>
              {link.hasPing ? (
                <span className="w-2 h-2 rounded-full bg-bubblegum-pink inline-block" />
              ) : null}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

export default Header;
