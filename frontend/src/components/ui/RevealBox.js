"use client";

import useRevealOnScroll from "@/hooks/useRevealOnScroll";

/**
 * Wrapper component that animates its children into view on scroll
 * using our custom useRevealOnScroll hook.
 */
function RevealBox({ children, className = "", delayMs = 0 }) {
  const { elementRef, isVisible } = useRevealOnScroll();

  return (
    <div
      ref={elementRef}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default RevealBox;
