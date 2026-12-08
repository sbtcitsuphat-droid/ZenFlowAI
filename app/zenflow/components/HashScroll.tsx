"use client";

import { useEffect } from "react";

export function HashScroll() {
  useEffect(() => {
    // Always start at the very top on reload (prevent browser scroll restoration & stale #hash jump)
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const navEntry = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    const isReload = navEntry?.type === "reload";

    if (isReload || !window.location.hash) {
      if (isReload && window.location.hash) {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      const raf = window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      });
      // Clean up if unmounted quickly
      window.setTimeout(() => window.cancelAnimationFrame(raf), 200);
    }

    const prefersReduced = () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function scrollToHash(hash: string) {
      if (!hash || hash === "#" || hash.length > 128) return false;
      let targetId = "";
      try {
        targetId = decodeURIComponent(hash.slice(1)).trim();
      } catch {
        return false;
      }
      if (!targetId) return false;
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return false;

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          targetEl.scrollIntoView({
            behavior: prefersReduced() ? "auto" : "smooth",
            block: "start",
          });
        });
      });
      return true;
    }

    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = (event.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || !href.includes("#")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname) return;
      if (!url.hash) return;

      if (scrollToHash(url.hash)) {
        event.preventDefault();
        if (window.location.hash !== url.hash) {
          window.history.pushState(null, "", url.hash);
        }
      }
    }

    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  return null;
}
