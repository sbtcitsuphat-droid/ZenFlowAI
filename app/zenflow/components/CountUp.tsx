"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  target: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  formatLocale?: boolean;
  className?: string;
}

export function CountUp({
  target,
  prefix = "",
  suffix = "",
  durationMs = 900,
  formatLocale = true,
  className = "",
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || startedRef.current) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      startedRef.current = true;
      const frame = window.requestAnimationFrame(() => setValue(target));
      return () => window.cancelAnimationFrame(frame);
    }

    let rafId = 0;

    const startAnimation = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Smooth exponential deceleration matching cubic-bezier(0.32, 0.72, 0, 1)
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(eased * target);
        setValue(current);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setValue(target);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, durationMs]);

  const formatted = formatLocale ? value.toLocaleString("en-US") : String(value);
  const targetLabel = `${prefix}${formatLocale ? target.toLocaleString("en-US") : String(target)}${suffix}`;

  return (
    <span ref={ref} aria-label={targetLabel} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
