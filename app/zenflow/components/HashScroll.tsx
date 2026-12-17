"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollToHash(hash: string): boolean {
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
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    });
  });
  return true;
}

export function HashScroll() {
  const pathname = usePathname();
  const initialMountRef = useRef(true);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    let timerId: number | null = null;
    if (initialMountRef.current) {
      initialMountRef.current = false;
      const navEntry = performance.getEntriesByType("navigation")[0] as
        | PerformanceNavigationTiming
        | undefined;
      const isReload = navEntry?.type === "reload";

      if (isReload) {
        if (window.location.hash) {
          window.history.replaceState(
            null,
            "",
            window.location.pathname + window.location.search
          );
        }
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      } else if (window.location.hash) {
        timerId = window.setTimeout(() => {
          scrollToHash(window.location.hash);
        }, 60);
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      }
    } else if (window.location.hash) {
      timerId = window.setTimeout(() => {
        scrollToHash(window.location.hash);
      }, 60);
    }

    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [pathname]);

  useEffect(() => {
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

    const handleHashChange = () => {
      if (window.location.hash) {
        scrollToHash(window.location.hash);
      }
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  return null;
}
