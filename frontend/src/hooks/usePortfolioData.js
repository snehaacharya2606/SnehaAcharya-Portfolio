"use client";

import { useCallback, useEffect, useState } from "react";
import {
  fetchHero,
  fetchPhilosophy,
  fetchProjects,
  fetchExperience,
  fetchContact,
} from "@/services/portfolioService";

/**
 * Fetches each portfolio section from its individual NestJS endpoint in parallel
 * using Promise.all, tracking loading and error states cleanly without static fallbacks.
 */
function usePortfolioData() {
  const [portfolio, setPortfolio] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  const reload = useCallback(() => {
    setIsLoading(true);
    setError("");
    setReloadCount((count) => count + 1);
  }, []);

  useEffect(() => {
    let isMounted = true;

    Promise.all([
      fetchHero(),
      fetchPhilosophy(),
      fetchProjects(),
      fetchExperience(),
      fetchContact(),
    ])
      .then(([hero, philosophy, selectedWorks, experience, contact]) => {
        if (!isMounted) {
          return;
        }
        setPortfolio({
          hero,
          philosophy,
          selectedWorks,
          experience,
          contact,
        });
        setError("");
      })
      .catch((err) => {
        if (!isMounted) {
          return;
        }
        setError(
          err?.message ||
            "Could not load portfolio data from the NestJS backend."
        );
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [reloadCount]);

  return { portfolio, isLoading, error, reload };
}

export default usePortfolioData;
