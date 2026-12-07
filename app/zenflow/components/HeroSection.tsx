"use client";

import Image from "next/image";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { APP_VERSION, DOWNLOAD_URL, HERO_METRICS } from "../content";
import { CountUp } from "./CountUp";
import { RevealGroup, RevealItem } from "./Reveal";
import { TepylixBadge } from "./TepylixBadge";

const TYPEWRITER_PHRASES = [
  "คลิป Reels 9:16",
  "รูปโฆษณา AI",
  "สคริปต์พากย์ไทย",
  "แคปชันป้ายยา",
  "ปกคลิป Reels",
];

function parseMetricValue(raw: string): { num: number; suffix: string } {
  const match = raw.match(/^(\d+)(.*)$/);
  if (!match) return { num: 0, suffix: raw };
  return { num: Number(match[1]), suffix: match[2] ?? "" };
}

export function HeroSection() {
  const stageRef = useRef<HTMLDivElement>(null);

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState(TYPEWRITER_PHRASES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter cycling effect (character-by-character typing & backspacing)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const fullPhrase = TYPEWRITER_PHRASES[phraseIndex];
    let delay = isDeleting ? 44 : 78;

    if (!isDeleting && typedText === fullPhrase) {
      delay = 1850;
    } else if (isDeleting && typedText === "") {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === fullPhrase) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % TYPEWRITER_PHRASES.length);
      } else if (isDeleting) {
        setTypedText(fullPhrase.slice(0, typedText.length - 1));
      } else {
        setTypedText(fullPhrase.slice(0, typedText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, phraseIndex]);

  // Subtle natural scroll-linked parallax (--p: 0 -> 1 as hero scrolls out)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      if (reducedMotion.matches || window.innerWidth < 1024) {
        stage.style.setProperty("--p", "0");
        return;
      }

      const rect = stage.getBoundingClientRect();
      const travelDistance = Math.max(360, rect.height * 0.85);
      const progress = Math.max(0, Math.min(1, -rect.top / travelDistance));
      stage.style.setProperty("--p", progress.toFixed(4));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-[var(--zf-line)]">
      {/* Ambient studio backdrop */}
      <div
        aria-hidden="true"
        className="zf-grid-floor pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-60"
      />
      <div
        aria-hidden="true"
        className="zf-ambient-glow pointer-events-none absolute inset-x-0 -top-36 mx-auto h-[420px] max-w-3xl rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.22)_0%,rgba(255,107,0,0)_70%)] blur-2xl"
      />

      {/* Hero Stage (clean centered layout, zero dead space) */}
      <div ref={stageRef} className="zf-hero-stage relative pt-14 pb-10 sm:pt-16 md:pt-20 md:pb-12">
        <div className="relative mx-auto w-full max-w-[1160px] px-5 sm:px-6">
          <div className="zf-hero-copy relative z-10 mx-auto max-w-[760px] text-center">
            {/* Brand Emblem + Pill */}
            <div className="flex flex-col items-center gap-4">
              <div style={{ "--i": 0 } as CSSProperties} className="zf-hero-step relative">
                <div
                  aria-hidden="true"
                  className="zf-orbit-ring pointer-events-none absolute -inset-4 rounded-full border border-dashed border-[var(--zf-orange-line)]/45"
                />
                <div className="zf-float-slow zf-conic-card relative rounded-2xl p-1.5">
                  <div className="relative h-16 w-16 overflow-hidden rounded-xl sm:h-20 sm:w-20">
                    <Image
                      src="/zenflow-logo.jpg"
                      alt="ZenFlowAI Brand Icon"
                      width={80}
                      height={80}
                      className="h-full w-full object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>

              <div
                style={{ "--i": 1 } as CSSProperties}
                className="zf-hero-step tpx-pill-chip inline-flex flex-wrap items-center justify-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold"
              >
                <span className="text-[var(--zf-text-2)]">ผลิตภัณฑ์ในเครือ</span>
                <TepylixBadge size="xs" />
                <span className="hidden opacity-45 sm:inline">·</span>
                <span className="text-[var(--zf-orange-hi)]">
                  เวอร์ชันล่าสุด {APP_VERSION} · AI Affiliate Studio
                </span>
              </div>
            </div>

            <h1
              style={{ "--i": 2 } as CSSProperties}
              className="zf-hero-step mt-5 text-4xl font-extrabold leading-[1.2] tracking-tight text-[var(--zf-text)] sm:text-5xl lg:text-[54px]"
            >
              สร้าง{" "}
              <span className="inline-flex items-center rounded-2xl border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-3 py-0.5 align-baseline">
                <span className="bg-gradient-to-r from-[var(--zf-orange)] to-[var(--zf-orange-hi)] bg-clip-text text-transparent">
                  {typedText || "\u00A0"}
                </span>
                <span aria-hidden="true" className="zf-caret" />
              </span>
              <span className="mt-2 block">และโพสต์ขาย Affiliate อัตโนมัติ</span>
            </h1>

            <p
              style={{ "--i": 3 } as CSSProperties}
              className="zf-hero-step mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--zf-text-2)] sm:text-lg"
            >
              โปรแกรมทำคอนเทนต์ขายของแบบ Affiliate บน Windows 10/11 ดึงสินค้า Shopee &amp; TikTok Shop
              ให้ AI คิดบทพากย์ไทย สร้างคลิป Reels 15 วิ หรือรูปโฆษณา 9:16 แล้วโพสต์ลง
              Facebook, TikTok, Instagram, YouTube Shorts และ Threads พร้อมลิงก์และป้าย AI ให้อัตโนมัติ
            </p>

            <div
              style={{ "--i": 4 } as CSSProperties}
              className="zf-hero-step mt-8 flex flex-wrap items-center justify-center gap-3.5"
            >
              <a
                href={DOWNLOAD_URL}
                download
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-base zf-glow-btn"
              >
                <span>ดาวน์โหลดทดลองฟรี 3 วัน ({APP_VERSION})</span>
                <span aria-hidden="true" className="zf-arrow-nudge">
                  →
                </span>
              </a>
              <a
                href="#pricing"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold zf-ghost-btn"
              >
                <span>ดูแพ็กเกจราคา</span>
                <span aria-hidden="true" className="zf-arrow-nudge text-xs text-[var(--zf-text-2)]">
                  ↓
                </span>
              </a>
            </div>

            <p
              style={{ "--i": 5 } as CSSProperties}
              className="zf-hero-step mt-4 text-xs text-[var(--zf-text-3)]"
            >
              Windows 10/11 (64-bit) · ย้าย License เอง 2 ครั้ง/30 วัน · อัปเดตมีลายเซ็นดิจิทัล · กด Ctrl+K ค้นหาได้ทั้งเมนูและตั้งค่า
            </p>
          </div>
        </div>
      </div>

      {/* Metrics Bar sitting snugly right beneath Hero Copy */}
      <div
        id="metrics"
        className="relative mx-auto max-w-[1160px] px-5 pb-16 pt-2 sm:px-6 md:pb-20"
      >
        <RevealGroup staggerMs={110} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {HERO_METRICS.map((metric, idx) => {
            const parsed = parseMetricValue(metric.value);
            return (
              <RevealItem key={metric.label} index={idx} className="h-full">
                <div className="zf-rim-card h-full rounded-2xl p-5">
                  <p className="font-mono text-2xl font-extrabold text-[var(--zf-orange-hi)]">
                    <CountUp target={parsed.num} suffix={parsed.suffix} durationMs={850 + idx * 90} />
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--zf-text)]">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--zf-text-2)]">
                    {metric.detail}
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
