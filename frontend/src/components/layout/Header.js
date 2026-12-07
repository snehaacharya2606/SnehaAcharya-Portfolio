"use client";

import { useState } from "react";
import Link from "next/link";
import useNavigationData from "@/hooks/useNavigationData";
import Icon from "@/components/ui/Icon";
import useScrollProgress from "@/hooks/useScrollProgress";

const SECTION_IDS = ["vision", "selected-works", "resume", "contact"];

/**
 * Sticky top navigation bar with live scroll progress indicator,
 * active section highlighting, and a responsive mobile/tablet drawer.
 */
function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { progress, activeSectionId } = useScrollProgress(SECTION_IDS);
  const { brandName, cta, links } = useNavigationData();

  const handleCloseMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-marshmallow/90 backdrop-blur-xl border-b-2 border-outline-variant transition-all">
      <div className="h-16 max-w-7xl mx-auto px-margin-mobile md:px-margin flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="#"
          className="flex items-center gap-2 group cursor-pointer shrink-0"
          onClick={handleCloseMenu}
        >
          <span className="font-display font-extrabold text-lg sm:text-[22px] tracking-tight text-on-surface group-hover:text-primary transition-colors">
            {brandName}
          </span>
        </Link>

        {/* Desktop Links + Primary CTA */}
        <div className="flex items-center gap-3 md:gap-space-lg">
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-4"
          >
            {links.map((link) => {
              const targetId = link.href.replace("#", "");
              const isActive = activeSectionId === targetId;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-label-md text-xs uppercase tracking-wider font-bold flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? "bg-bubblegum-light text-bubblegum-hot"
                      : "text-on-surface-variant hover:text-bubblegum-pink hover:bg-bubblegum-light/60"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-bubblegum-pink inline-block"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <Link
            href={cta.href}
            className="px-3.5 sm:px-4 py-2 rounded-full bg-bubblegum-pink text-white font-label-md text-xs font-bold flex items-center gap-1.5 pop-shadow-sm hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[1px] active:translate-y-[1px] transition-all shrink-0"
          >
            <span>{cta.label}</span>
          </Link>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            aria-expanded={isMobileMenuOpen}
            aria-label={
              isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-full bg-white border-2 border-outline-variant flex items-center justify-center text-on-surface hover:border-bubblegum-pink transition-colors cursor-pointer"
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
          {links.map((link) => {
            const targetId = link.href.replace("#", "");
            const isActive = activeSectionId === targetId;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleCloseMenu}
                className={`font-label-md text-sm uppercase tracking-wider font-bold px-4 py-2.5 rounded-full transition-colors flex items-center justify-between ${
                  isActive
                    ? "bg-bubblegum-light text-bubblegum-hot"
                    : "text-on-surface hover:text-bubblegum-pink hover:bg-bubblegum-light/60"
                }`}
              >
                <span>{link.label}</span>
                {isActive ? (
                  <span className="w-2 h-2 rounded-full bg-bubblegum-pink inline-block" />
                ) : null}
              </Link>
            );
          })}
        </nav>
      ) : null}

      {/* Scroll Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="w-full h-[3px] bg-transparent overflow-hidden"
      >
        <div
          className="h-full bg-bubblegum-pink transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}

export default Header;
