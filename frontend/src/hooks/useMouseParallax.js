"use client";

import { useEffect, useState } from "react";
import { useMotion } from "@/context/MotionContext";

/**
 * Tracks pointer movement normalized from -0.5 to +0.5 relative to the viewport
 * so layered elements can drift smoothly at different depths.
 */
function useMouseParallax(depth = 16) {
  const { isMotionPaused } = useMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

    if (isMotionPaused || !hasFinePointer) {
      const resetId = requestAnimationFrame(() => {
        setOffset({ x: 0, y: 0 });
      });
      return () => cancelAnimationFrame(resetId);
    }

    let frameId = null;

    const handlePointerMove = (event) => {
      const normalizedX = event.clientX / window.innerWidth - 0.5;
      const normalizedY = event.clientY / window.innerHeight - 0.5;

      if (frameId) {
        cancelAnimationFrame(frameId);
      }

      frameId = requestAnimationFrame(() => {
        setOffset({
          x: Math.round(normalizedX * depth * 10) / 10,
          y: Math.round(normalizedY * depth * 10) / 10,
        });
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [depth, isMotionPaused]);

  return offset;
}

export default useMouseParallax;
