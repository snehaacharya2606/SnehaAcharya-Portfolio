"use client";

import { useEffect, useState } from "react";

/**
 * Tracks page scroll percentage (0–100) and detects which section
 * is currently near the top of the viewport for active navbar highlighting.
 */
function useScrollProgress(sectionIds = []) {
  const [progress, setProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState("");
  const sectionKey = sectionIds.join(",");

  useEffect(() => {
    const ids = sectionKey ? sectionKey.split(",") : [];
    let frameId = null;

    const updateScrollState = () => {
      const scrollTop = window.scrollY;
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const nextProgress =
        scrollableHeight > 0
          ? Math.min(100, Math.max(0, (scrollTop / scrollableHeight) * 100))
          : 0;

      let currentSection = "";
      let closestTop = -Infinity;
      const offsetTop = 160;

      ids.forEach((id) => {
        const element = document.getElementById(id);
        if (!element) {
          return;
        }
        const rect = element.getBoundingClientRect();
        if (rect.top <= offsetTop && rect.top > closestTop) {
          closestTop = rect.top;
          currentSection = id;
        }
      });

      if (scrollableHeight > 0 && scrollTop >= scrollableHeight - 4 && ids.length > 0) {
        currentSection = ids[ids.length - 1];
      }

      setProgress(nextProgress);
      setActiveSectionId(currentSection);
    };

    const handleScroll = () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
      frameId = requestAnimationFrame(updateScrollState);
    };

    frameId = requestAnimationFrame(updateScrollState);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [sectionKey]);

  return { progress, activeSectionId };
}

export default useScrollProgress;
