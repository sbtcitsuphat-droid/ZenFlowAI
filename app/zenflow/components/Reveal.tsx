"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";

interface RevealProps {
  children: ReactNode;
  index?: number;
  delayMs?: number;
  staggerMs?: number;
  className?: string;
}

export function Reveal({
  children,
  index,
  delayMs,
  staggerMs,
  className = "",
}: RevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const style: CSSProperties & Record<string, string | number | undefined> = {};
  if (delayMs !== undefined) {
    style.transitionDelay = `${delayMs}ms`;
  } else if (index !== undefined) {
    style["--i"] = index;
  }
  if (staggerMs !== undefined) {
    style["--stagger"] = `${staggerMs}ms`;
  }

  return (
    <div
      ref={containerRef}
      style={Object.keys(style).length > 0 ? style : undefined}
      className={`zf-reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  staggerMs?: number;
  className?: string;
}

/**
 * Shared IntersectionObserver wrapper so every nested RevealItem
 * bounces in strictly one-by-one according to its index (`--i`).
 */
export function RevealGroup({
  children,
  staggerMs = 115,
  className = "",
}: RevealGroupProps) {
  const groupRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = groupRef.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={groupRef}
      style={{ "--stagger": `${staggerMs}ms` } as CSSProperties}
      className={`zf-reveal-group ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

interface RevealItemProps {
  children: ReactNode;
  index: number;
  className?: string;
}

export function RevealItem({ children, index, className = "" }: RevealItemProps) {
  return (
    <div style={{ "--i": index } as CSSProperties} className={`zf-reveal-item ${className}`}>
      {children}
    </div>
  );
}
