"use client";

import Image from "next/image";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { AI_PROVIDERS, assetUrl, JOB_MODES } from "../content";
import { Reveal } from "./Reveal";

const WAVE_HEIGHTS = [16, 28, 22, 34, 18, 30, 24, 14];

const STUDIO_ENGINES: string[] = [
  "ดึงสินค้าอัตโนมัติ",
  "คิดบทพากย์ไทย",
  "สร้างคลิป 10–20 วิ",
  "โหมดสินค้าล้วน",
  "รูปโฆษณา 9:16",
  "ตารางโพสต์รายวัน",
  "ตรวจคลิปเทียบสินค้า",
  "ติดป้าย AI อัตโนมัติ",
  "รายงานยอดขายในตัว",
  "อัปเดตฟรีอัตโนมัติ",
];

const MODE_VISUAL_META: Record<
  string,
  { toastTitle: string; toastSub: string; fileLabel: string; previewImg: string; metrics: [string, string][] }
> = {
  reels: {
    toastTitle: "คลิปแนวตั้งพร้อมโพสต์ · 10–20 วิ",
    toastSub: "เสียงพากย์ตามหมวดสินค้า + สินค้าล้วน + ปกคลิป",
    fileLabel: "โหมดวิดีโอ Reels",
    previewImg: "/showcase/reel-bag-vintage-poster.jpg",
    metrics: [
      ["ความยาว", "10 / 15 / 20 วิ"],
      ["สร้างคลิป", "Flow · Meta AI"],
    ],
  },
  photo: {
    toastTitle: "รูปโฆษณา 9:16 พร้อมป้ายจุดขาย",
    toastSub: "โพสต์ลง Facebook ติดป้าย AI ให้อัตโนมัติ",
    fileLabel: "โหมดรูปโฆษณา AI",
    previewImg: "/showcase/ad-poomsoft-wipes.jpg",
    metrics: [
      ["รูปแบบ", "โปสเตอร์ 9:16"],
      ["แคปชัน", "AI คิดพร้อมลิงก์ขาย"],
    ],
  },
  "all-in-one": {
    toastTitle: "สร้างครบทั้งคลิปและรูปในงานเดียว",
    toastSub: "ตั้งเวลาโพสต์ล่วงหน้าได้สูงสุด 200 งาน",
    fileLabel: "โหมดวิดีโอ + รูป",
    previewImg: "/showcase/ad-cat-mat.jpg",
    metrics: [
      ["ผลลัพธ์", "Reels + Cover + รูป"],
      ["ตั้งเวลา", "เหลื่อมเวลาอัตโนมัติ"],
    ],
  },
  "ready-media": {
    toastTitle: "ใช้คลิปที่ถ่ายเอง + ใส่ลายน้ำ",
    toastSub: "คิดแคปชัน + แปลงลิงก์ขาย + โพสต์ให้ครบ",
    fileLabel: "โหมดใช้สื่อของฉัน",
    previewImg: "/showcase/ad-yuedpao-tee.jpg",
    metrics: [
      ["รองรับ", "หลายไฟล์พร้อมกัน"],
      ["ลายน้ำ", "ใส่จากคลังตั้งต้น"],
    ],
  },
};

export function StudioShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const runwayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressBarRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const bandsRef = useRef<HTMLDivElement>(null);

  // Sticky Scroll-Stepped progression (MeowFair #services signature: 01/04 -> 04/04 on scroll)
  useEffect(() => {
    const runway = runwayRef.current;
    const stage = stageRef.current;
    if (!runway || !stage) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const updateScrollStep = () => {
      rafId = 0;
      if (reducedMotion.matches || window.innerWidth < 1024) {
        progressBarRefs.current.forEach((bar, idx) => {
          if (!bar) return;
          bar.style.transform = `scaleX(${idx === activeIndexRef.current ? 1 : 0})`;
        });
        return;
      }

      const rect = runway.getBoundingClientRect();
      const scrollable = Math.max(1, runway.offsetHeight - stage.offsetHeight);
      const raw = Math.max(0, Math.min(1, -rect.top / scrollable));
      const total = JOB_MODES.length;
      const scaled = raw * total;
      const nextIdx = Math.min(total - 1, Math.floor(scaled));

      if (nextIdx !== activeIndexRef.current) {
        activeIndexRef.current = nextIdx;
        setActiveIndex(nextIdx);
      }

      progressBarRefs.current.forEach((bar, idx) => {
        if (!bar) return;
        let fill = 0;
        if (idx < nextIdx) {
          fill = 1;
        } else if (idx === nextIdx) {
          fill = raw >= 0.999 ? 1 : Math.max(0.06, Math.min(1, scaled - idx));
        }
        bar.style.transform = `scaleX(${fill.toFixed(4)})`;
      });
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScrollStep);
    };

    updateScrollStep();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Scroll-linked --vp (0 -> 1) for opposing dual-row tech/provider pill bands
  useEffect(() => {
    const el = bandsRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const updateViewportProgress = () => {
      rafId = 0;
      if (reducedMotion.matches) {
        el.style.setProperty("--vp", "0.5");
        return;
      }
      const rect = el.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / Math.max(1, total)));
      el.style.setProperty("--vp", progress.toFixed(4));
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateViewportProgress);
    };

    updateViewportProgress();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  function handleSelectMode(idx: number) {
    const runway = runwayRef.current;
    const stage = stageRef.current;

    if (runway && stage && window.innerWidth >= 1024) {
      const scrollable = Math.max(1, runway.offsetHeight - stage.offsetHeight);
      const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
      const targetProgress = (idx + 0.18) / JOB_MODES.length;
      const targetY = runwayTop + targetProgress * scrollable;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: targetY,
        behavior: prefersReduced ? "auto" : "smooth",
      });
      return;
    }

    activeIndexRef.current = idx;
    setActiveIndex(idx);
    progressBarRefs.current.forEach((bar, barIdx) => {
      if (bar) bar.style.transform = `scaleX(${barIdx === idx ? 1 : 0})`;
    });
  }

  const currentMode = JOB_MODES[activeIndex];
  const visualMeta = MODE_VISUAL_META[currentMode.id] ?? MODE_VISUAL_META.reels;
  const stepCounter = `${String(activeIndex + 1).padStart(2, "0")} / ${String(JOB_MODES.length).padStart(2, "0")}`;

  return (
    <section id="showcase" className="scroll-mt-24 mx-auto max-w-[1160px] px-5 py-16 sm:px-6 md:py-24">
      {/* Section Header (centered editorial layout matching MeowFair, no orphan wrap or mono Thai) */}
      <div className="mx-auto mb-6 max-w-3xl text-center lg:mb-2">
        <Reveal index={0}>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--zf-orange-text)]">
            <span>โหมดการทำงาน</span>
            <span className="opacity-50">·</span>
            <span>เลื่อนลงเพื่อดูทีละโหมด</span>
          </span>
        </Reveal>
        <Reveal index={1}>
          <h2 className="mt-3.5 text-3xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-4xl">
            รูปแบบงานที่รองรับ{" "}
            <span className="inline-block whitespace-nowrap rounded-xl border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2.5 py-0.5 text-[var(--zf-orange-text)]">
              ครบทุกโหมด
            </span>
          </h2>
        </Reveal>
        <Reveal index={2}>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[var(--zf-text-2)] sm:text-base">
            เลือกได้ครบทุกสไตล์ — สร้างคลิป Reels 10–20 วิ, รูปโฆษณา 9:16, ทำทั้งสองอย่างพร้อมกัน
            หรือนำคลิปและรูปที่คุณถ่ายเองมาให้ระบบช่วยคิดแคปชันและโพสต์ให้อัตโนมัติ
          </p>
        </Reveal>
      </div>

      {/* Sticky Scroll-Stepped Runway (Desktop pins & flips 01 -> 04 on scroll; Mobile interactive) */}
      <div ref={runwayRef} className="relative lg:h-[310vh]">
        <div
          ref={stageRef}
          className="flex flex-col justify-center lg:sticky lg:top-16 lg:min-h-[calc(100dvh-4.5rem)]"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Column: Counter, Animated Title, Description, Bullets */}
            <div key={`left-${currentMode.id}`} className="lg:col-span-6">
              <div className="zf-pop-item flex items-center gap-3" style={{ "--i": 0 } as CSSProperties}>
                <span className="font-mono text-sm font-bold text-[var(--zf-orange-text)]">
                  {stepCounter}
                </span>
                <span className="rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--zf-orange-text)]">
                  {currentMode.badge}
                </span>
              </div>

              <h3
                style={{ "--i": 1 } as CSSProperties}
                className="zf-pop-item mt-3 text-2xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-4xl"
              >
                {currentMode.title}
              </h3>

              <p
                style={{ "--i": 2 } as CSSProperties}
                className="zf-pop-item mt-3 text-sm leading-relaxed text-[var(--zf-text-2)] sm:text-base"
              >
                {currentMode.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {currentMode.bullets.map((point, bulletIdx) => (
                  <li
                    key={point}
                    style={{ "--i": bulletIdx + 3 } as CSSProperties}
                    className="zf-pop-item flex items-start gap-3 rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-3.5 text-sm leading-relaxed text-[var(--zf-silver)]"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-[var(--zf-orange-hi)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div
                style={{ "--i": 6 } as CSSProperties}
                className="zf-pop-item mt-6 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#download"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-sm zf-glow-btn"
                >
                  <span>ทดลองใช้โหมดนี้ฟรี 3 วัน</span>
                  <span aria-hidden="true" className="zf-arrow-nudge">
                    →
                  </span>
                </a>
                <span className="text-xs text-[var(--zf-text-3)]">
                  รองรับ 10 ค่าย AI สลับคีย์อัตโนมัติ
                </span>
              </div>
            </div>

            {/* Right Column: Tilted Studio UI Mockup with Blur Cross-Fade & Floating Toast */}
            <div className="relative lg:col-span-6">
              <div className="zf-rim-card relative overflow-hidden rounded-3xl p-5 transition-transform duration-700 [transition-timing-function:var(--ease-enter)] lg:-rotate-[1.2deg] lg:hover:rotate-0">
                <div className="flex items-center justify-between gap-3 border-b border-[var(--zf-line)] pb-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--zf-ink)]/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--zf-ink)]/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--zf-orange)]/75" />
                    <span className="ml-2 font-mono text-xs text-[var(--zf-text-2)]">
                      {visualMeta.fileLabel}
                    </span>
                  </div>
                  <span className="rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--zf-orange-text)]">
                    แนวตั้ง 9:16
                  </span>
                </div>

                <div
                  key={`preview-${currentMode.id}`}
                  className="zf-blur-swap mt-5 flex flex-col items-center rounded-2xl border border-[var(--zf-orange-line)]/50 bg-[var(--zf-bg)] p-5 text-center"
                >
                  <div className="flex w-full flex-col items-center gap-4 sm:flex-row sm:text-left">
                    <a
                      href="#samples"
                      className="zf-stage group relative aspect-[9/16] w-36 shrink-0 overflow-hidden rounded-xl border border-[var(--zf-orange-line)] shadow-[0_0_28px_rgba(255,107,0,0.28)]"
                    >
                      <Image
                        src={assetUrl(visualMeta.previewImg)}
                        alt={currentMode.title}
                        width={216}
                        height={384}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="zf-stage absolute inset-x-1.5 bottom-1.5 rounded-full bg-black/75 px-2 py-0.5 text-center text-[10px] font-semibold text-[var(--zf-orange-text)] backdrop-blur-sm">
                        ดูตัวอย่างจริง ↓
                      </span>
                    </a>

                    <div className="flex flex-1 flex-col items-center sm:items-start">
                      <div className="flex h-8 items-center gap-1.5" aria-hidden="true">
                        {WAVE_HEIGHTS.map((barHeight, idx) => (
                          <span
                            key={idx}
                            className="zf-wave-bar w-1.5 rounded-full bg-gradient-to-t from-[var(--zf-orange)] to-[var(--zf-orange-hi)]"
                            style={{
                              height: `${barHeight}px`,
                              animationDelay: `${idx * 0.12}s`,
                            }}
                          />
                        ))}
                      </div>

                      <div className="mt-4 grid w-full grid-cols-2 gap-2.5 text-left">
                        {visualMeta.metrics.map(([label, val]) => (
                          <div
                            key={label}
                            className="rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-3"
                          >
                            <p className="text-[11px] text-[var(--zf-text-3)]">{label}</p>
                            <p className="mt-0.5 text-xs font-bold text-[var(--zf-text)]">{val}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Status Toast Pill (MeowFair signature overlay) */}
              <div
                key={`toast-${currentMode.id}`}
                className="zf-pop-item mt-3 inline-flex items-center gap-2.5 rounded-2xl border border-[var(--zf-line-strong)] bg-[var(--zf-surface-2)]/95 px-4 py-2.5 shadow-[0_14px_32px_rgba(0,0,0,calc(0.65*var(--zf-shade)))] backdrop-blur-md lg:absolute lg:-bottom-4 lg:-left-4 lg:mt-0"
              >
                <span className="flex h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--zf-ok)] shadow-[0_0_10px_var(--zf-ok)]" />
                <div>
                  <p className="text-xs font-bold text-[var(--zf-text)]">{visualMeta.toastTitle}</p>
                  <p className="text-[11px] text-[var(--zf-text-2)]">{visualMeta.toastSub}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Horizontal 4-Mode Tab Strip with Real-Time Scroll Progress Bars */}
          <div className="mt-10 grid grid-cols-2 gap-3 border-t border-[var(--zf-line)] pt-5 lg:grid-cols-4">
            {JOB_MODES.map((mode, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => handleSelectMode(idx)}
                  className={`group relative overflow-hidden rounded-xl border px-3.5 py-3 text-left ${
                    selected
                      ? "border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] text-[var(--zf-text)]"
                      : "border-[var(--zf-line)] bg-[var(--zf-surface)]/70 text-[var(--zf-text-2)] hover:border-[var(--zf-line-strong)] hover:text-[var(--zf-text)]"
                  }`}
                >
                  {/* Top Scroll Progress Track */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-[var(--zf-ink)]/10"
                  >
                    <span
                      ref={(el) => {
                        progressBarRefs.current[idx] = el;
                      }}
                      style={{ transform: `scaleX(${idx === 0 ? 0.15 : 0})`, transformOrigin: "left center" }}
                      className="block h-full w-full bg-gradient-to-r from-[var(--zf-orange)] to-[var(--zf-orange-hi)] transition-opacity"
                    />
                  </span>

                  <span className="block font-mono text-[10px] text-[var(--zf-orange-text)]">
                    0{idx + 1} · {mode.badge}
                  </span>
                  <span className="mt-0.5 block truncate text-xs font-semibold sm:text-sm">
                    {mode.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scroll-Linked Opposing Dual-Row Tech & AI Provider Bands */}
      <div className="mt-16 pt-4 md:mt-20">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <Reveal index={0}>
            <span className="inline-flex items-center rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--zf-orange-text)]">
              เครื่องมือเบื้องหลังทั้งหมด
            </span>
          </Reveal>
          <Reveal index={1}>
            <h3 className="mt-3.5 text-2xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-3xl">
              รองรับ 10 ค่าย AI และงานโพสต์ครบ{" "}
              <span className="inline-block whitespace-nowrap rounded-xl border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2.5 py-0.5 text-[var(--zf-orange-text)]">
                จบในที่เดียว
              </span>
            </h3>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-3 text-sm leading-relaxed text-[var(--zf-text-2)] sm:text-base">
              สลับคีย์และค่ายสำรองอัตโนมัติไม่สะดุด พร้อมระบบสร้างคลิป ทำรูปโฆษณา
              ตัดต่อในตัว และโพสต์ลงทุกช่องทางให้ครบวงจร
            </p>
          </Reveal>
        </div>

        <Reveal index={0}>
          <div className="overflow-hidden rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-5">
            <div ref={bandsRef} className="zf-stack-bands space-y-2.5 overflow-hidden py-1">
              <div className="zf-stack-band" style={{ "--dir": -1 } as CSSProperties}>
                {[...AI_PROVIDERS, ...AI_PROVIDERS, ...AI_PROVIDERS].map((provider, idx) => (
                  <span
                    key={`ai-${provider}-${idx}`}
                    className="shrink-0 rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] px-3.5 py-2 font-mono text-xs text-[var(--zf-silver)] shadow-sm"
                  >
                    {provider}
                  </span>
                ))}
              </div>

              <div className="zf-stack-band" style={{ "--dir": 1 } as CSSProperties}>
                {[...STUDIO_ENGINES, ...STUDIO_ENGINES, ...STUDIO_ENGINES].map((engine, idx) => (
                  <span
                    key={`eng-${engine}-${idx}`}
                    className="shrink-0 rounded-xl border border-[var(--zf-orange-line)]/45 bg-[var(--zf-orange-soft)] px-3.5 py-2 font-mono text-xs text-[var(--zf-orange-text)]"
                  >
                    {engine}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
