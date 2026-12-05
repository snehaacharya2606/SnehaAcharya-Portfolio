"use client";

import useMouseParallax from "@/hooks/useMouseParallax";

/**
 * Wraps elements so they float smoothly in response to cursor movement,
 * creating layered scrapbook/zine depth without blocking clicks.
 */
function ParallaxLayer({ children, depth = 16, className = "" }) {
  const { x, y } = useMouseParallax(depth);

  return (
    <div
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={{ transform: `translate3d(${x}px, ${y}px, 0)` }}
    >
      {children}
    </div>
  );
}

export default ParallaxLayer;
