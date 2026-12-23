"use client";

import Image from "next/image";
import { CSSProperties, useEffect, useRef, useState } from "react";
import {
  assetUrl,
  DOWNLOAD_URL,
  HERO_METRICS,
  SAMPLE_POSTERS,
  SAMPLE_REELS,
} from "../content";
import { CountUp } from "./CountUp";
import { RevealGroup, RevealItem } from "./Reveal";

const TYPEWRITER_PHRASES = [
  "คลิป Reels 9:16",
  "รูปโฆษณา AI",
  "สคริปต์พากย์ไทย",
  "แคปชันตรงสินค้า",
  "ปกคลิป Reels",
];

function parseMetricValue(raw: string): { num: number; suffix: string } {
  const match = raw.match(/^(\d+)(.*)$/);
  if (!match) return { num: 0, suffix: raw };
  return { num: Number(match[1]), suffix: match[2] ?? "" };
}

export function HeroSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState(TYPEWRITER_PHRASES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  const activeReel = SAMPLE_REELS[activeReelIdx] ?? SAMPLE_REELS[0];
  const leftPoster = SAMPLE_POSTERS[(activeReelIdx * 2 + 2) % SAMPLE_POSTERS.length];
  const rightPoster = SAMPLE_POSTERS[(activeReelIdx * 2 + 5) % SAMPLE_POSTERS.length];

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

  // Mute Hero reel automatically when another showcase reel starts playing with audio
  useEffect(() => {
    const onMediaAudio = (e: Event) => {
      const detail = (e as CustomEvent<{ sourceId?: string }>).detail;
      if (detail?.sourceId !== "hero") {
        setIsMuted(true);
        if (videoRef.current) videoRef.current.muted = true;
      }
    };
    window.addEventListener("zf:media-audio", onMediaAudio);
    return () => window.removeEventListener("zf:media-audio", onMediaAudio);
  }, []);

  function handleSelectReel(idx: number) {
    setActiveReelIdx(idx);
    if (!isMuted) {
      window.dispatchEvent(new CustomEvent("zf:media-audio", { detail: { sourceId: "hero" } }));
    }
    window.requestAnimationFrame(() => {
      const vid = videoRef.current;
      if (vid) {
        vid.currentTime = 0;
        vid.muted = isMuted;
        void vid.play().catch(() => {});
      }
    });
  }

  function handleToggleSound() {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      window.dispatchEvent(new CustomEvent("zf:media-audio", { detail: { sourceId: "hero" } }));
    }
    const vid = videoRef.current;
    if (vid) {
      vid.muted = nextMuted;
      if (vid.paused) {
        void vid.play().catch(() => {});
      }
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-[var(--zf-line)]">
      {/* Ambient studio backdrop */}
      <div
        aria-hidden="true"
        className="zf-grid-floor pointer-events-none absolute inset-x-0 top-0 h-[540px] opacity-60"
      />
      <div
        aria-hidden="true"
        className="zf-ambient-glow pointer-events-none absolute inset-x-0 -top-36 mx-auto h-[460px] max-w-4xl rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.22)_0%,rgba(255,107,0,0)_70%)] blur-2xl"
      />

      {/* Hero Stage: 2-Column Editorial Copy + Live 9:16 Reels & Poster Showcase */}
      <div ref={stageRef} className="zf-hero-stage relative pt-10 pb-10 sm:pt-14 md:pt-16 md:pb-12">
        <div className="relative mx-auto w-full max-w-[1160px] px-5 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Brand Pill, Headline, Copy, CTAs */}
            <div className="zf-hero-copy relative z-10 text-center lg:col-span-6 lg:text-left">
              <div className="flex flex-col items-center gap-3.5 lg:items-start">
                <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  <div style={{ "--i": 0 } as CSSProperties} className="zf-hero-step relative">
                    <div
                      aria-hidden="true"
                      className="zf-orbit-ring pointer-events-none absolute -inset-2.5 rounded-full border border-dashed border-[var(--zf-orange-line)]/45"
                    />
                    <div className="zf-float-slow zf-conic-card relative rounded-2xl p-1">
                      <div className="relative h-12 w-12 overflow-hidden rounded-xl sm:h-14 sm:w-14">
                        <Image
                          src={assetUrl("/zenflow-logo.jpg")}
                          alt="ZenFlowAI Brand Icon"
                          width={56}
                          height={56}
                          className="h-full w-full object-cover"
                          priority
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    style={{ "--i": 1 } as CSSProperties}
                    className="zf-hero-step zf-pill-chip inline-flex flex-wrap items-center justify-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold"
                  >
                    <span className="font-bold text-[var(--zf-silver)]">ZenFlowAI Official</span>
                    <span className="opacity-45">·</span>
                    <span className="text-[var(--zf-orange-text)]">สตูดิโอทำคอนเทนต์อัตโนมัติ Windows 10/11</span>
                  </div>
                </div>
              </div>

              <h1
                style={{ "--i": 2 } as CSSProperties}
                className="zf-hero-step mt-5 text-3xl font-extrabold leading-[1.22] tracking-tight text-[var(--zf-text)] sm:text-5xl lg:text-[48px]"
              >
                สร้าง{" "}
                <span className="inline-flex items-center rounded-2xl border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-3 py-0.5 align-baseline">
                  <span className="bg-gradient-to-r from-[var(--zf-orange-ink)] to-[var(--zf-orange-text)] bg-clip-text text-transparent">
                    {typedText || "\u00A0"}
                  </span>
                  <span aria-hidden="true" className="zf-caret" />
                </span>
                <span className="mt-2 block">และโพสต์ขาย Affiliate อัตโนมัติ</span>
              </h1>

              <p
                style={{ "--i": 3 } as CSSProperties}
                className="zf-hero-step mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--zf-text-2)] sm:text-base lg:mx-0"
              >
                โปรแกรมบน Windows 10/11 ที่ดึงสินค้า Shopee &amp; TikTok Shop ให้ AI เขียนบทพากย์ไทย
                สร้างคลิป Reels 10–20 วินาที (หรือโหมดสินค้าล้วน) และรูปโฆษณา 9:16 แล้วทยอยโพสต์ตามตารางรายวันลง
                Facebook, TikTok, Instagram, YouTube Shorts และ Threads พร้อมรายงานยอดขายในตัว
              </p>

              <div
                style={{ "--i": 4 } as CSSProperties}
                className="zf-hero-step mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
              >
                <a
                  href={DOWNLOAD_URL}
                  download
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold sm:text-base zf-glow-btn"
                >
                  <span>ดาวน์โหลดทดลองฟรี 3 วัน</span>
                  <span aria-hidden="true" className="zf-arrow-nudge">
                    →
                  </span>
                </a>
                <a
                  href="#samples"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold sm:text-base zf-ghost-btn"
                >
                  <span>ดูผลงานจริงทั้งหมด</span>
                  <span aria-hidden="true" className="zf-arrow-nudge text-xs text-[var(--zf-orange-text)]">
                    ↓
                  </span>
                </a>
              </div>

              <p
                style={{ "--i": 5 } as CSSProperties}
                className="zf-hero-step mt-4 text-xs text-[var(--zf-text-3)]"
              >
                สำหรับ Windows 10 / 11 · ติดตั้งง่ายใน 5 นาที · อัปเดตเวอร์ชันใหม่ฟรีอัตโนมัติ
              </p>

              <div style={{ "--i": 5 } as CSSProperties} className="zf-hero-step mt-5 flex flex-col gap-2.5 lg:items-start">
                <a
                  href="#promo-zfa100"
                  className="zf-conic-card group relative flex w-full max-w-[490px] items-center gap-3.5 rounded-2xl p-3 text-left shadow-[0_14px_38px_-12px_rgba(255,107,0,0.42)] transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div className="zf-stage relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[var(--zf-orange-line)] bg-black shadow-md sm:h-[72px] sm:w-[72px]">
                    <Image
                      src={assetUrl("/showcase/promo-zfa100.jpg")}
                      alt="โปรลูกค้าใหม่ PC & Android โค้ด ZFA100 ลดทันที ฿100"
                      width={144}
                      height={144}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ffa62b] px-2.5 py-0.5 text-[10px] font-black text-[#09090b] shadow-sm">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#09090b]" />
                        โปรลูกค้าใหม่ PC &amp; Android · โค้ด ZFA100
                      </span>
                      <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-[var(--zf-emerald-300)]">
                        ลดเพิ่ม ฿100 ทันที
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-bold leading-snug text-[var(--zf-strong)] sm:text-sm">
                      3 เดือน{" "}
                      <span className="text-[var(--zf-text-3)] line-through">฿390</span>{" "}
                      <span className="text-[var(--zf-ok-text)]">฿290</span>{" "}
                      <span className="mx-1 text-[var(--zf-strong)]/30">·</span>{" "}
                      ตลอดชีพ{" "}
                      <span className="text-[var(--zf-text-3)] line-through">฿999</span>{" "}
                      <span className="text-[var(--zf-orange-text)]">฿899</span>
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[var(--zf-text-2)]">
                      ใช้โค้ด <code className="rounded bg-[var(--zf-ink)]/10 px-1 font-mono font-bold text-[var(--zf-gold)]">ZFA100</code>{" "}
                      <span className="font-bold text-[var(--zf-orange-text)] group-hover:underline">
                        กดดูรายละเอียด &amp; ซื้อทันที →
                      </span>
                    </p>
                  </div>
                </a>
                <a
                  href="#pricing"
                  className="group inline-flex w-fit flex-wrap items-center justify-center gap-2 rounded-2xl border border-[var(--zf-orange-line)] bg-[linear-gradient(135deg,rgba(255,107,0,0.16),rgba(255,158,0,0.05))] px-3.5 py-2 text-xs transition-all hover:border-[var(--zf-orange-hi)] hover:shadow-[0_0_24px_rgba(255,107,0,0.22)]"
                >
                  <span className="rounded-full bg-gradient-to-r from-[var(--zf-orange)] to-[var(--zf-orange-hi)] px-2 py-0.5 text-[10px] font-black text-[#09090b]">
                    โปรขายขาดตอนนี้
                  </span>
                  <span className="font-bold text-[var(--zf-text)]">
                    ฿999 <span className="font-normal text-[var(--zf-text-2)]">จากปกติ</span>{" "}
                    <span className="font-normal text-[var(--zf-text-3)] line-through">฿1,490</span>
                  </span>
                  <span className="font-semibold text-[var(--zf-orange-text)]">ประหยัด ฿491 →</span>
                </a>
              </div>

              {/* Quick Poster Strip Preview */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                <span className="shrink-0 text-[11px] font-semibold text-[var(--zf-text-3)]">
                  โปสเตอร์ 9:16 จากระบบ:
                </span>
                <div className="flex items-center -space-x-2">
                  {SAMPLE_POSTERS.map((poster) => (
                    <a
                      key={poster.id}
                      href="#samples"
                      title={poster.title}
                      className="relative h-12 w-7 overflow-hidden rounded-md border border-[var(--zf-line-strong)] bg-[var(--zf-surface)] shadow-md transition-transform hover:z-10 hover:-translate-y-1 hover:scale-110 hover:border-[var(--zf-orange)]"
                    >
                      <Image
                        src={assetUrl(poster.imageSrc)}
                        alt={poster.title}
                        width={56}
                        height={96}
                        className="h-full w-full object-cover"
                      />
                    </a>
                  ))}
                </div>
                <a
                  href="#samples"
                  className="text-xs font-semibold text-[var(--zf-orange-text)] hover:underline"
                >
                  ดูครบทั้ง {SAMPLE_POSTERS.length} แบบ →
                </a>
              </div>
            </div>

            {/* Right Column: Fanned 9:16 Reels + Ad Posters Studio Stage */}
            <div className="relative lg:col-span-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 m-auto h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.26)_0%,rgba(255,107,0,0)_70%)] blur-2xl"
              />

              <div className="relative mx-auto flex max-w-[540px] items-center justify-center py-4">
                {/* Back-Left Tilted 9:16 AI Ad Poster */}
                <a
                  href="#samples"
                  title={leftPoster.title}
                  className="zf-stage group relative -mr-10 hidden aspect-[9/16] w-[170px] -rotate-[9deg] translate-y-3 overflow-hidden rounded-2xl border border-[var(--zf-line-strong)] bg-[var(--zf-surface)] shadow-[0_24px_48px_rgba(0,0,0,calc(0.75*var(--zf-shade)))] transition-all duration-500 [transition-timing-function:var(--ease-enter)] hover:z-20 hover:-translate-y-1 hover:-rotate-[4deg] hover:border-[var(--zf-orange-line)] sm:block xl:w-[186px]"
                >
                  <Image
                    src={assetUrl(leftPoster.imageSrc)}
                    alt={leftPoster.title}
                    width={576}
                    height={1024}
                    priority
                    className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
                  />
                  <div className="zf-stage pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-2.5">
                    <span className="zf-stage inline-block rounded-md border border-[var(--zf-orange-line)] bg-black/75 px-1.5 py-0.5 text-[10px] font-semibold text-[var(--zf-orange-text)]">
                      รูปโฆษณา 9:16
                    </span>
                    <p className="mt-1 truncate text-[11px] font-semibold text-[var(--zf-strong)]">
                      {leftPoster.title}
                    </p>
                  </div>
                </a>

                {/* Centerpiece Live 9:16 Reels Video Phone Frame */}
                <div className="zf-conic-card relative z-10 w-[238px] shrink-0 overflow-hidden rounded-[26px] p-1.5 shadow-[0_28px_64px_rgba(0,0,0,calc(0.85*var(--zf-shade)))] sm:w-[264px]">
                  <div className="zf-stage relative aspect-[9/16] w-full overflow-hidden rounded-[20px] bg-black">
                    <video
                      ref={videoRef}
                      key={activeReel.id}
                      src={assetUrl(activeReel.videoSrc)}
                      poster={assetUrl(activeReel.posterSrc)}
                      autoPlay
                      muted={isMuted}
                      loop
                      playsInline
                      controlsList="nodownload"
                      disablePictureInPicture
                      className="h-full w-full object-cover"
                    />

                    {/* Top Live Pill + Sound Toggle */}
                    <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-2">
                      <span className="zf-stage inline-flex items-center gap-1.5 rounded-full border border-[var(--zf-ink)]/15 bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-[var(--zf-strong)] backdrop-blur-md">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--zf-ok)]" />
                        <span>ผลงานจริง · 15 วิ</span>
                      </span>

                      <button
                        type="button"
                        onClick={handleToggleSound}
                        aria-label={isMuted ? "เปิดเสียงคลิปตัวอย่าง" : "ปิดเสียงคลิปตัวอย่าง"}
                        className="zf-stage inline-flex items-center gap-1 rounded-full border border-[var(--zf-orange-line)] bg-black/75 px-2.5 py-1 text-[10px] font-bold text-[var(--zf-orange-text)] backdrop-blur-md hover:bg-[var(--zf-orange)] hover:text-[#09090b]"
                      >
                        <span>{isMuted ? "🔇 เปิดเสียง" : "🔊 เสียงเปิด"}</span>
                      </button>
                    </div>

                    {/* Bottom Info Overlay */}
                    <div className="zf-stage pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-3.5 pt-10">
                      <span className="inline-block rounded-md border border-[var(--zf-orange-line)] bg-[var(--zf-orange)]/90 px-2 py-0.5 text-[10px] font-bold text-[#09090b]">
                        {activeReel.category}
                      </span>
                      <p className="mt-1.5 text-xs font-bold leading-snug text-[var(--zf-strong)] sm:text-sm">
                        {activeReel.title}
                      </p>
                      <p className="mt-0.5 text-[10px] text-[var(--zf-strong)]/75">{activeReel.presenterLabel}</p>
                    </div>
                  </div>
                </div>

                {/* Back-Right Tilted 9:16 AI Ad Poster */}
                <a
                  href="#samples"
                  title={rightPoster.title}
                  className="zf-stage group relative -ml-10 hidden aspect-[9/16] w-[170px] rotate-[9deg] translate-y-3 overflow-hidden rounded-2xl border border-[var(--zf-line-strong)] bg-[var(--zf-surface)] shadow-[0_24px_48px_rgba(0,0,0,calc(0.75*var(--zf-shade)))] transition-all duration-500 [transition-timing-function:var(--ease-enter)] hover:z-20 hover:-translate-y-1 hover:rotate-[4deg] hover:border-[var(--zf-orange-line)] sm:block xl:w-[186px]"
                >
                  <Image
                    src={assetUrl(rightPoster.imageSrc)}
                    alt={rightPoster.title}
                    width={576}
                    height={1024}
                    priority
                    className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
                  />
                  <div className="zf-stage pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-2.5">
                    <span className="zf-stage inline-block rounded-md border border-[var(--zf-orange-line)] bg-black/75 px-1.5 py-0.5 text-[10px] font-semibold text-[var(--zf-orange-text)]">
                      โปสเตอร์ AI 9:16
                    </span>
                    <p className="mt-1 truncate text-[11px] font-semibold text-[var(--zf-strong)]">
                      {rightPoster.title}
                    </p>
                  </div>
                </a>
              </div>

              {/* Interactive Reel Switcher Pills under the Hero Deck */}
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                {SAMPLE_REELS.map((reel, idx) => {
                  const selected = idx === activeReelIdx;
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      onClick={() => handleSelectReel(idx)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                        selected
                          ? "border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] text-[var(--zf-orange-text)] shadow-[0_0_16px_rgba(255,107,0,0.2)]"
                          : "border-[var(--zf-line)] bg-[var(--zf-surface)] text-[var(--zf-text-2)] hover:border-[var(--zf-line-strong)] hover:text-[var(--zf-text)]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          selected ? "bg-[var(--zf-orange-hi)]" : "bg-[var(--zf-text-3)]"
                        }`}
                      />
                      <span>
                        คลิป {idx + 1}: {reel.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Bar sitting snugly right beneath Hero Stage */}
      <div
        id="metrics"
        className="relative mx-auto max-w-[1160px] px-5 pb-14 pt-2 sm:px-6 md:pb-18"
      >
        <RevealGroup staggerMs={110} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {HERO_METRICS.map((metric, idx) => {
            const parsed = parseMetricValue(metric.value);
            return (
              <RevealItem key={metric.label} index={idx} className="h-full">
                <div className="zf-rim-card h-full rounded-2xl p-5">
                  <p className="font-mono text-2xl font-extrabold text-[var(--zf-orange-text)]">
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
