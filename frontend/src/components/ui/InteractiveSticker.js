"use client";

import { useState } from "react";
import { useMotion } from "@/context/MotionContext";

/**
 * Interactive sticker wrapper that gives badges a playful spring pop
 * and tilt toggle when clicked, like physical peel-and-stick decals.
 */
function InteractiveSticker({ children, className = "" }) {
  const { isMotionPaused } = useMotion();
  const [isPopping, setIsPopping] = useState(false);
  const [isTiltedRight, setIsTiltedRight] = useState(false);

  const handleClick = () => {
    if (isMotionPaused) {
      return;
    }

    setIsTiltedRight((prev) => !prev);
    setIsPopping(true);
    setTimeout(() => {
      setIsPopping(false);
    }, 380);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      title="Click to pop sticker"
      className={`cursor-pointer select-none bg-transparent border-0 p-0 text-left transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:scale-105 active:scale-95 ${
        isTiltedRight ? "rotate-2" : ""
      } ${isPopping ? "animate-sticker-pop" : ""} ${className}`}
    >
      {children}
    </button>
  );
}

export default InteractiveSticker;
