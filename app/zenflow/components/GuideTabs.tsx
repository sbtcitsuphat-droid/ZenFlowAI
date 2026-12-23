"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GUIDE_STEPS } from "../content";
import { Reveal } from "./Reveal";

const STEP_TAGS = ["ขั้นที่ 01", "ขั้นที่ 02", "ขั้นที่ 03", "ขั้นที่ 04", "ขั้นที่ 05"];

export function GuideTabs() {
  const listRef = useRef<HTMLOListElement>(null);
  const lineFillRef = useRef<HTMLSpanElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [revealedSteps, setRevealedSteps] = useState<boolean[]>(() =>
    GUIDE_STEPS.map(() => false)
  );

  // Scroll-drawn vertical orange timeline fill (MeowFair #process signature)
  useEffect(() => {
    const listEl = listRef.current;
    const fillEl = lineFillRef.current;
    if (!listEl || !fillEl) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const updateLine = () => {
      rafId = 0;
      if (reducedMotion.matches) {
        fillEl.style.transform = "scaleY(1)";
        return;
      }
      const rect = listEl.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.68;
      const progress = Math.max(0, Math.min(1, (triggerY - rect.top) / Math.max(1, rect.height)));
      fillEl.style.transform = `scaleY(${progress.toFixed(4)})`;
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateLine);
    };

    updateLine();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Individual per-step IntersectionObserver so each STEP 1..5 pops in one-by-one as you scroll to it
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() =>
        setRevealedSteps(GUIDE_STEPS.map(() => true))
      );
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idxAttr = entry.target.getAttribute("data-step-idx");
          const idx = idxAttr ? Number(idxAttr) : -1;
          if (idx >= 0) {
            setRevealedSteps((prev) => {
              if (prev[idx]) return prev;
              const next = [...prev];
              next[idx] = true;
              return next;
            });
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -14% 0px" }
    );

    stepRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="guide" className="scroll-mt-24 mx-auto max-w-[1160px] px-5 py-16 sm:px-6 md:py-24">
      <div className="mb-12 max-w-2xl">
        <Reveal index={0}>
          <span className="text-xs font-semibold tracking-wider text-[var(--zf-orange-text)]">
            วิธีใช้งานทีละขั้น · 5 ขั้นตอน
          </span>
        </Reveal>
        <Reveal index={1}>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--zf-text)] sm:text-4xl">
            สร้างงานใน 5 ขั้นตอน ตั้งแต่เลือกสินค้าจนโพสต์
          </h2>
        </Reveal>
        <Reveal index={2}>
          <p className="mt-3 text-base text-[var(--zf-text-2)]">
            กดปุ่มส้ม “+ สร้างงานใหม่” แล้วทำตามแถบ 5 ขั้นตอน ตั้งแต่เลือกสินค้าจนส่งงานเข้าคิว ระบบโพสต์และปักลิงก์ขายให้อัตโนมัติ
          </p>
        </Reveal>
        <Reveal index={3}>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <a
              href="#tutorial"
              className="inline-flex text-sm font-semibold text-[var(--zf-orange-text)] hover:underline"
            >
              ↑ ดูวิดีโอสอนใช้งาน 9 บท (10:31 นาที)
            </a>
            <span className="text-xs text-[var(--zf-text-3)]">·</span>
            <Link
              href="/manual#create"
              className="inline-flex text-sm font-semibold text-[var(--zf-text-2)] hover:text-[var(--zf-text)] hover:underline"
            >
              ดูคู่มือพร้อมภาพประกอบ →
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Vertical Scroll-Drawn 5-Step Pipeline */}
      <ol ref={listRef} className="relative space-y-8 pl-8 sm:space-y-10 sm:pl-12">
        {/* Background rail */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-3 top-4 w-[2px] rounded-full bg-[var(--zf-line-strong)] sm:left-4"
        />
        {/* Active scroll-drawn orange line */}
        <span
          ref={lineFillRef}
          aria-hidden="true"
          style={{ transform: "scaleY(0)", transformOrigin: "top center" }}
          className="pointer-events-none absolute bottom-6 left-3 top-4 w-[2px] rounded-full bg-gradient-to-b from-[var(--zf-orange)] via-[var(--zf-orange-hi)] to-[var(--zf-orange)] shadow-[0_0_12px_rgba(255,107,0,0.55)] sm:left-4"
        />

        {GUIDE_STEPS.map((step, idx) => {
          const isVisible = revealedSteps[idx];
          return (
            <li
              key={step.id}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              data-step-idx={idx}
              className="relative"
            >
              {/* Timeline Numbered Node Dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-8 top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 font-mono text-[10px] font-bold transition-all duration-500 [transition-timing-function:var(--ease-pop)] sm:-left-12 sm:h-8 sm:w-8 sm:text-xs ${
                  isVisible
                    ? "scale-100 border-[var(--zf-orange-hi)] bg-[var(--zf-orange)] text-[#09090b] shadow-[0_0_18px_rgba(255,107,0,0.65)]"
                    : "scale-75 border-[var(--zf-line-strong)] bg-[var(--zf-bg)] text-[var(--zf-text-3)]"
                }`}
              >
                {idx + 1}
              </span>

              {/* Step 2-column Card (Left: description, Right: checklist) */}
              <div
                className={`zf-reveal grid items-start gap-6 lg:grid-cols-12 ${
                  isVisible ? "is-visible" : ""
                }`}
              >
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--zf-orange-text)]">
                      {STEP_TAGS[idx] ?? `step(0${idx + 1})`}
                    </span>
                    <span className="text-xs font-medium text-[var(--zf-text-3)]">
                      {step.tabLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold leading-snug text-[var(--zf-text)] sm:text-2xl">
                    {step.heading}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--zf-text-2)] sm:text-base">
                    {step.summary}
                  </p>
                </div>

                <div className="zf-rim-card rounded-2xl p-5 sm:p-6 lg:col-span-7">
                  <p className="text-xs font-semibold text-[var(--zf-text-3)]">
                    สิ่งที่ระบบทำให้ในขั้นนี้
                  </p>
                  <ul className="mt-3.5 space-y-2.5">
                    {step.checklist.map((point, pointIdx) => (
                      <li
                        key={point}
                        style={
                          isVisible
                            ? ({ "--i": pointIdx + 1 } as CSSProperties)
                            : undefined
                        }
                        className={`flex items-start gap-3 rounded-xl border border-[var(--zf-line)] bg-[var(--zf-bg)] p-3.5 text-sm leading-relaxed text-[var(--zf-silver)] ${
                          isVisible ? "zf-pop-item" : "opacity-0"
                        }`}
                      >
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-[var(--zf-orange-hi)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
