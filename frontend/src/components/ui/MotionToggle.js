"use client";

import { useMotion } from "@/context/MotionContext";
import Icon from "@/components/ui/Icon";

/**
 * Floating accessibility pill (inspired by nepobabymag.com) allowing visitors
 * to pause or resume ambient and pointer-based animations at any time.
 */
function MotionToggle() {
  const { isMotionPaused, toggleMotion } = useMotion();

  return (
    <button
      type="button"
      onClick={toggleMotion}
      aria-pressed={isMotionPaused}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md border-2 border-outline-variant hover:border-bubblegum-pink text-on-surface font-label-sm text-xs font-bold pop-shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
    >
      <Icon
        name={isMotionPaused ? "play" : "pause"}
        className="w-3.5 h-3.5 text-bubblegum-pink shrink-0"
      />
      <span>{isMotionPaused ? "Resume motion" : "Pause motion"}</span>
    </button>
  );
}

export default MotionToggle;
