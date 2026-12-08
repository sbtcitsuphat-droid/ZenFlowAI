"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TUTORIAL_CHAPTERS, TUTORIAL_VIDEO, TutorialChapter } from "../content";
import { Reveal } from "./Reveal";

const PLAYBACK_RATES = [1, 1.25, 1.5] as const;

type TutorialVideoSectionProps = {
  variant?: "home" | "manual";
};

function findActiveChapterIndex(currentTime: number): number {
  let active = 0;
  for (let i = 0; i < TUTORIAL_CHAPTERS.length; i++) {
    if (currentTime + 0.35 >= TUTORIAL_CHAPTERS[i].startSec) {
      active = i;
    } else {
      break;
    }
  }
  return active;
}

export function TutorialVideoSection({ variant = "home" }: TutorialVideoSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<(typeof PLAYBACK_RATES)[number]>(1);
  const [captionsOn, setCaptionsOn] = useState(false);

  const sourceId = `tutorial-video-${variant}`;
  const activeChapter: TutorialChapter = TUTORIAL_CHAPTERS[activeIdx] ?? TUTORIAL_CHAPTERS[0];

  // Pause automatically when another reel/video on the page starts playing with audio
  useEffect(() => {
    const onMediaAudio = (e: Event) => {
      const otherId = (e as CustomEvent<{ sourceId?: string }>).detail?.sourceId;
      if (otherId !== sourceId && videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
    };
    window.addEventListener("zf:media-audio", onMediaAudio);
    return () => window.removeEventListener("zf:media-audio", onMediaAudio);
  }, [sourceId]);

  // Sync WebVTT text track mode cleanly
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !vid.textTracks || vid.textTracks.length === 0) return;
    for (let i = 0; i < vid.textTracks.length; i++) {
      vid.textTracks[i].mode = captionsOn ? "showing" : "hidden";
    }
  }, [captionsOn, hasStarted]);

  function startOrResume(seekToSec?: number) {
    const vid = videoRef.current;
    if (!vid) return;
    window.dispatchEvent(new CustomEvent("zf:media-audio", { detail: { sourceId } }));
    setHasStarted(true);
    if (typeof seekToSec === "number") {
      try {
        vid.currentTime = seekToSec;
      } catch {
        // Metadata may still be loading; seek once loadedmetadata fires
        const onMeta = () => {
          vid.currentTime = seekToSec;
          vid.removeEventListener("loadedmetadata", onMeta);
        };
        vid.addEventListener("loadedmetadata", onMeta);
      }
      setActiveIdx(findActiveChapterIndex(seekToSec));
    }
    vid.playbackRate = playbackRate;
    void vid.play().catch(() => {});
  }

  function handleRateChange(rate: (typeof PLAYBACK_RATES)[number]) {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  }

  function handleToggleCaptions() {
    setCaptionsOn((prev) => !prev);
  }

  const isManual = variant === "manual";

  return (
    <section
      id={isManual ? "video-tutorial" : "tutorial"}
      className={
        isManual
          ? "scroll-mt-28 mt-10"
          : "scroll-mt-24 border-t border-[var(--zf-line)] bg-[var(--zf-bg)]"
      }
    >
      <div className={isManual ? "" : "mx-auto max-w-[1160px] px-5 py-16 sm:px-6 md:py-24"}>
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <Reveal index={0}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--zf-orange-hi)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--zf-orange-hi)]" />
                <span>
                  วิดีโอสอนใช้งานจริง · {TUTORIAL_VIDEO.chapterCount} บท ({TUTORIAL_VIDEO.durationLabel} นาที)
                </span>
              </span>
            </Reveal>
            <Reveal index={1}>
              <h2
                className={
                  isManual
                    ? "mt-3 text-2xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-3xl"
                    : "mt-3 text-3xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-4xl"
                }
              >
                {TUTORIAL_VIDEO.title}
              </h2>
            </Reveal>
            <Reveal index={2}>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--zf-text-2)] sm:text-base">
                {TUTORIAL_VIDEO.subtitle}
              </p>
            </Reveal>
          </div>

          {!isManual && (
            <Reveal index={2}>
              <Link
                href="/manual"
                className="group inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold sm:text-sm zf-ghost-btn"
              >
                <span>อ่านคู่มือฉบับเต็ม (47 หน้า)</span>
                <span aria-hidden="true" className="zf-arrow-nudge text-[var(--zf-orange-hi)]">
                  →
                </span>
              </Link>
            </Reveal>
          )}
        </div>

        {/* Main 16:9 Video Stage + Interactive 9-Chapter Jump Panel */}
        <div className="mt-8 grid items-start gap-5 lg:grid-cols-12">
          {/* Left: 16:9 HD Player */}
          <div className="lg:col-span-8">
            <div className="zf-conic-card overflow-hidden rounded-3xl p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-video w-full overflow-hidden rounded-[20px] bg-black">
                <video
                  ref={videoRef}
                  src={TUTORIAL_VIDEO.videoSrc}
                  poster={TUTORIAL_VIDEO.posterSrc}
                  preload="metadata"
                  playsInline
                  controls={hasStarted}
                  onPlay={() => {
                    window.dispatchEvent(
                      new CustomEvent("zf:media-audio", { detail: { sourceId } })
                    );
                    setHasStarted(true);
                    setIsPlaying(true);
                  }}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  onTimeUpdate={(e) => {
                    const nextIdx = findActiveChapterIndex(e.currentTarget.currentTime);
                    if (nextIdx !== activeIdx) setActiveIdx(nextIdx);
                  }}
                  className="h-full w-full bg-black object-contain"
                >
                  <track
                    kind="subtitles"
                    src={TUTORIAL_VIDEO.vttSrc}
                    srcLang="th"
                    label="ภาษาไทย"
                  />
                </video>

                {/* Studio Cover & Play CTA Overlay (before first Play) */}
                {!hasStarted && (
                  <button
                    type="button"
                    onClick={() => startOrResume(0)}
                    aria-label="เล่นวิดีโอสอนใช้งาน ZenFlowAI ฉบับสมบูรณ์"
                    className="group absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/90 via-black/40 to-black/30 p-3.5 text-left transition-colors hover:via-black/30 sm:p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--zf-orange-line)] bg-black/75 px-2.5 py-1 text-[10px] font-semibold text-[var(--zf-orange-hi)] backdrop-blur-md sm:px-3 sm:text-[11px]">
                        <span>Full HD 1080p</span>
                        <span className="hidden opacity-45 sm:inline">·</span>
                        <span className="hidden sm:inline">เมาส์นำทางตามเสียงพากย์ไทย</span>
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-md sm:px-3 sm:text-[11px]">
                        {TUTORIAL_VIDEO.durationLabel}
                      </span>
                    </div>

                    <div className="my-auto flex flex-col items-center justify-center py-1">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange)] text-[#09090b] shadow-[0_0_38px_rgba(255,107,0,0.65)] transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                        <svg
                          className="ml-1 h-6 w-6 sm:h-8 sm:w-8"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                      <span className="mt-2.5 rounded-full border border-white/15 bg-black/75 px-3.5 py-1 text-[11px] font-bold text-white backdrop-blur-md sm:mt-3 sm:px-4 sm:py-1.5 sm:text-sm">
                        คลิกเพื่อเริ่มดูวิดีโอสอนใช้งาน ({TUTORIAL_VIDEO.chapterCount} บท)
                      </span>
                    </div>

                    <div className="hidden flex-wrap items-end justify-between gap-2 sm:flex">
                      <div>
                        <p className="text-sm font-extrabold text-white md:text-base">
                          ติดตั้ง · เชื่อมบัญชี AI · สร้างคลิปและ Batch · ตั้งตารางโพสต์ · รายงานยอดขาย
                        </p>
                        <p className="mt-0.5 text-xs text-white/75">
                          รองรับการกดข้ามไปแต่ละบทได้ทันที และเปิดซับไตเติลภาษาไทยได้ในตัวเล่น
                        </p>
                      </div>
                    </div>
                  </button>
                )}
              </div>
            </div>

            {/* Player Utility Bar: Now Playing Chapter + Speed + Thai Subtitles */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)] px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    isPlaying
                      ? "animate-pulse bg-[var(--zf-ok)] shadow-[0_0_8px_var(--zf-ok)]"
                      : "bg-[var(--zf-orange-hi)]"
                  }`}
                />
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-[var(--zf-text)] sm:text-sm">
                    <span className="font-mono text-[var(--zf-orange-hi)]">
                      บทที่ {activeChapter.no}
                    </span>{" "}
                    · {activeChapter.title}
                  </p>
                  <p className="truncate text-[11px] text-[var(--zf-text-3)]">
                    {activeChapter.summary}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <div
                  className="inline-flex items-center rounded-xl border border-[var(--zf-line)] bg-[var(--zf-bg)] p-0.5"
                  role="group"
                  aria-label="ความเร็ววิดีโอ"
                >
                  {PLAYBACK_RATES.map((rate) => {
                    const selected = playbackRate === rate;
                    return (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => handleRateChange(rate)}
                        className={`rounded-lg px-2 py-1 font-mono text-[11px] font-semibold transition-colors ${
                          selected
                            ? "bg-[var(--zf-orange)] text-[#09090b]"
                            : "text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
                        }`}
                      >
                        {rate}x
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleToggleCaptions}
                  aria-pressed={captionsOn}
                  className={`rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition-colors ${
                    captionsOn
                      ? "border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] text-[var(--zf-orange-hi)]"
                      : "border-[var(--zf-line)] bg-[var(--zf-bg)] text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
                  }`}
                >
                  CC ซับไทย {captionsOn ? "เปิด" : "ปิด"}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Interactive 9-Chapter Jump List */}
          <div className="zf-rim-card rounded-2xl p-4 lg:col-span-4">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--zf-line)] pb-3">
              <div>
                <h3 className="text-sm font-bold text-[var(--zf-text)]">
                  เลือกดูตามบทเรียน ({TUTORIAL_CHAPTERS.length} บท)
                </h3>
                <p className="mt-0.5 text-[11px] text-[var(--zf-text-3)]">
                  คลิกที่บทที่ต้องการเพื่อข้ามวิดีโอไปจุดนั้นทันที
                </p>
              </div>
              <span className="rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--zf-orange-hi)]">
                {TUTORIAL_VIDEO.durationLabel}
              </span>
            </div>

            <ol className="mt-3 max-h-[380px] space-y-1.5 overflow-y-auto pr-1 lg:max-h-[430px]">
              {TUTORIAL_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      onClick={() => startOrResume(chapter.startSec)}
                      className={`group flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition-all ${
                        isActive
                          ? "border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] shadow-[0_0_16px_rgba(255,107,0,0.12)]"
                          : "border-transparent bg-[var(--zf-bg)]/60 hover:border-[var(--zf-line-strong)] hover:bg-[var(--zf-surface-2)]/70"
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex shrink-0 items-center justify-center rounded-md px-1.5 py-0.5 font-mono text-[11px] font-bold ${
                          isActive
                            ? "bg-[var(--zf-orange)] text-[#09090b]"
                            : "border border-[var(--zf-line)] bg-[var(--zf-surface)] text-[var(--zf-text-2)] group-hover:text-[var(--zf-orange-hi)]"
                        }`}
                      >
                        {chapter.timeLabel}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-xs font-bold leading-snug ${
                            isActive ? "text-[var(--zf-text)]" : "text-[var(--zf-silver)] group-hover:text-[var(--zf-text)]"
                          }`}
                        >
                          {chapter.no}. {chapter.title}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-[var(--zf-text-3)]">
                          {chapter.summary}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
