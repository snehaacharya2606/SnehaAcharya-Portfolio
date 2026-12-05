"use client";

import { createContext, useContext, useEffect, useState } from "react";

const MotionContext = createContext({
  isMotionPaused: false,
  toggleMotion: () => {},
});

/**
 * Provides a global "Pause motion" setting across the portfolio (inspired by nepobabymag.com).
 * Automatically defaults to paused when the user's OS has reduced motion enabled.
 */
export function MotionProvider({ children }) {
  const [isMotionPaused, setIsMotionPaused] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const frameId = requestAnimationFrame(() => {
      if (mediaQuery.matches) {
        setIsMotionPaused(true);
      }
    });

    const handleChange = (event) => {
      setIsMotionPaused(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      cancelAnimationFrame(frameId);
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motionPaused = isMotionPaused
      ? "true"
      : "false";
  }, [isMotionPaused]);

  const toggleMotion = () => {
    setIsMotionPaused((prev) => !prev);
  };

  return (
    <MotionContext.Provider value={{ isMotionPaused, toggleMotion }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  return useContext(MotionContext);
}
