"use client";

import { useEffect, useState } from "react";
import { fetchNavigation } from "@/services/portfolioService";

const DEFAULT_NAVIGATION = {
  brandName: "Sneha Tekbahadur Acharya",
  cta: { label: "Let's Talk!", href: "#contact" },
  links: [],
  footerLinks: [],
};

/**
 * Fetches header and footer navigation links from GET /api/portfolio/navigation.
 */
function useNavigationData() {
  const [navigation, setNavigation] = useState(DEFAULT_NAVIGATION);

  useEffect(() => {
    let isMounted = true;

    fetchNavigation()
      .then((apiNav) => {
        if (isMounted && apiNav) {
          setNavigation(apiNav);
        }
      })
      .catch(() => {
        // Keep minimal header/footer shell if backend is offline so error banner remains visible.
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return navigation;
}

export default useNavigationData;
