"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { assetUrl, TUTORIAL_VIDEOS } from "../content";
import { Reveal } from "./Reveal";

interface TutorialSectionProps {
  compact?: boolean;
}

const SPEED_OPTIONS = [1, 1.25, 1.5] as const;

export function TutorialSection({ compact = false }: TutorialSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);

  const activeVideo = TUTORIAL_VIDEOS[activeVideoIdx] ?? TUTORIAL_VIDEOS[0];

  useEffect(() => {
    const onMediaAudio = (e: Event) => {
      const sourceId = (e as CustomEvent<{ sourceId?: string }>).detail?.sourceId;
      if (sourceId !== "tutorial" && videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
    };
    window.addEventListener("zf:media-audio", onMediaAudio);
    return () => window.removeEventListener("zf:media-audio", onMediaAudio);
  }, []);

  function syncChapterFromTime(timeSec: number) {
    const chapters = activeVideo.chapters;
    let found = 0;
    for (let i = 0; i < chapters.length; i++) {
      if (timeSec + 0.4 >= chapters[i].startSec) {
        found = i;
      }
    }
    setActiveChapterIdx(found);
  }

  function handleSelectVideo(idx: number) {
    if (idx === activeVideoIdx) return;
    const vid = videoRef.current;
    if (vid && !vid.paused) {
      vid.pause();
    }
    setActiveVideoIdx(idx);
    setHasStarted(false);
    setIsPlaying(false);
    setActiveChapterIdx(0);
    window.requestAnimationFrame(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.load();
      }
    });
  }

  function handleJumpToChapter(idx: number) {
    const chapter = activeVideo.chapters[idx];
    const vid = videoRef.current;
    if (!chapter || !vid) return;

    setActiveChapterIdx(idx);
    setHasStarted(true);
    window.dispatchEvent(new CustomEvent("zf:media-audio", { detail: { sourceId: "tutorial" } }));
    vid.currentTime = chapter.startSec;
    vid.playbackRate = playbackRate;
    void vid.play().catch(() => {});
  }

  function handleStartOrResume() {
    const vid = videoRef.current;
    if (!vid) return;
    setHasStarted(true);
    window.dispatchEvent(new CustomEvent("zf:media-audio", { detail: { sourceId: "tutorial" } }));
    vid.playbackRate = playbackRate;
    void vid.play().catch(() => {});
  }

  function handleSpeedChange(rate: number) {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  }

  const activeChapter = activeVideo.chapters[activeChapterIdx] ?? activeVideo.chapters[0];

  return (
    <section
      id={compact ? "video-tutorial" : "tutorial"}
      className={
        compact
          ? "scroll-mt-28 rounded-3xl border border-[var(--zf-orange-line)] bg-[var(--zf-surface)] p-5 sm:p-7"
          : "scroll-mt-24 mx-auto max-w-[1160px] px-5 py-16 sm:px-6 md:py-24"
      }
    >
      <div className={compact ? "mb-6" : "mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end"}>
        <div className="max-w-2xl">
          <Reveal index={0}>
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-3 py-1 text-xs font-semibold text-[var(--zf-orange-text)]">
                ▶ วิดีโอสอนใช้งานจริง
              </span>
              <span className="rounded-full border border-[var(--zf-line-strong)] bg-[var(--zf-surface-2)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--zf-text-2)]">
                {activeVideo.durationLabel} · {activeVideo.resolutionLabel}
              </span>
            </div>
          </Reveal>
          <Reveal index={1}>
            <h2
              className={
                compact
                  ? "mt-3 text-2xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-3xl"
                  : "mt-3 text-3xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-4xl"
              }
            >
              {activeVideo.title}
            </h2>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--zf-text-2)] sm:text-base">
              {activeVideo.subtitle}
            </p>
          </Reveal>
        </div>

        {!compact && (
          <Reveal index={2} className="shrink-0">
            <Link
              href="/manual"
              className="group inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full px-5 text-sm font-semibold zf-ghost-btn"
            >
              <span>เปิดคู่มือพร้อมภาพประกอบ</span>
              <span aria-hidden="true" className="zf-arrow-nudge">
                →
              </span>
            </Link>
          </Reveal>
        )}
      </div>

      {/* Video Track Switcher Tabs */}
      {TUTORIAL_VIDEOS.length > 1 && (
        <div
          role="tablist"
          aria-label="เลือกชุดวิดีโอสอนใช้งาน"
          className="mb-6 flex flex-wrap gap-2.5"
        >
          {TUTORIAL_VIDEOS.map((vid, idx) => {
            const selected = idx === activeVideoIdx;
            return (
              <button
                key={vid.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectVideo(idx)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  selected
                    ? "border-[var(--zf-orange)] bg-[var(--zf-orange-soft)] text-[var(--zf-text)] shadow-[0_0_20px_rgba(255,107,0,0.18)]"
                    : "border-[var(--zf-line)] bg-[var(--zf-surface-2)]/70 text-[var(--zf-text-2)] hover:border-[var(--zf-line-strong)] hover:text-[var(--zf-text)]"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    selected ? "bg-[var(--zf-orange-hi)]" : "bg-[var(--zf-text-3)]"
                  }`}
                />
                <span>{vid.tabLabel}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Left: 16:9 HD Player */}
        <div className="lg:col-span-7 xl:col-span-8">
          <div className="zf-conic-card overflow-hidden rounded-2xl p-1.5 shadow-[0_18px_50px_rgba(0,0,0,calc(0.45*var(--zf-shade)))]">
            <div className="zf-stage relative aspect-video w-full overflow-hidden rounded-xl bg-black">
              <video
                key={activeVideo.id}
                ref={videoRef}
                src={assetUrl(activeVideo.videoSrc)}
                poster={assetUrl(activeVideo.posterSrc)}
                controls
                controlsList="nodownload"
                disablePictureInPicture
                playsInline
                preload="metadata"
                onPlay={() => {
                  setHasStarted(true);
                  setIsPlaying(true);
                  window.dispatchEvent(
                    new CustomEvent("zf:media-audio", { detail: { sourceId: "tutorial" } })
                  );
                }}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                onTimeUpdate={(e) => syncChapterFromTime(e.currentTarget.currentTime)}
                className="h-full w-full bg-black object-contain"
              />

              {!hasStarted && (
                <button
                  type="button"
                  onClick={handleStartOrResume}
                  aria-label={`เล่น${activeVideo.title}`}
                  className="zf-stage group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-t from-black/75 via-black/35 to-black/20 p-4 text-center transition-colors hover:bg-black/45"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[var(--zf-orange)] to-[var(--zf-orange-hi)] text-[#09090b] shadow-[0_0_32px_rgba(255,107,0,0.65)] transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
                    <svg className="ml-1 h-7 w-7 sm:h-8 sm:w-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5.14v14l11-7-11-7z" />
                    </svg>
                  </span>
                  <div className="zf-stage rounded-full border border-[var(--zf-ink)]/15 bg-black/70 px-4 py-1.5 backdrop-blur-md">
                    <span className="text-xs font-bold text-[var(--zf-strong)] sm:text-sm">
                      กดดูวิดีโอ ({activeVideo.durationLabel})
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Player Controls Bar: Active Chapter & Playback Speed */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface-2)]/70 px-4 py-2.5 text-xs">
            <div className="flex min-w-0 items-center gap-2">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  isPlaying ? "animate-pulse bg-[var(--zf-orange-hi)]" : "bg-[var(--zf-text-3)]"
                }`}
              />
              <span className="truncate font-semibold text-[var(--zf-text)]">
                บทที่ {activeChapter.number}: {activeChapter.title}
              </span>
              <span className="shrink-0 font-mono text-[11px] text-[var(--zf-orange-text)]">
                ({activeChapter.timeLabel})
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-[var(--zf-text-3)]">ความเร็ว:</span>
              {SPEED_OPTIONS.map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => handleSpeedChange(rate)}
                  className={`rounded-lg px-2 py-1 font-mono text-[11px] font-bold transition-colors ${
                    playbackRate === rate
                      ? "bg-[var(--zf-orange)] text-[#09090b]"
                      : "bg-[var(--zf-ink)]/5 text-[var(--zf-text-2)] hover:bg-[var(--zf-ink)]/10 hover:text-[var(--zf-text)]"
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Interactive Chapter Jump List */}
        <div className="lg:col-span-5 xl:col-span-4">
          <div className="rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-4">
            <div className="mb-3 flex items-center justify-between border-b border-[var(--zf-line)] pb-2.5">
              <h3 className="text-sm font-bold text-[var(--zf-text)]">
                เลือกดูตามช่วง ({activeVideo.chapters.length} ช่วง)
              </h3>
              <span className="text-[11px] font-medium text-[var(--zf-text-3)]">
                คลิกเพื่อข้ามช่วงทันที
              </span>
            </div>

            <div className="max-h-[410px] space-y-1.5 overflow-y-auto pr-1">
              {activeVideo.chapters.map((chapter, idx) => {
                const isActive = idx === activeChapterIdx;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleJumpToChapter(idx)}
                    className={`w-full rounded-xl border px-3 py-2.5 text-left transition-all ${
                      isActive
                        ? "border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] shadow-[0_0_16px_rgba(255,107,0,0.12)]"
                        : "border-transparent bg-[var(--zf-surface-2)]/45 hover:border-[var(--zf-line-strong)] hover:bg-[var(--zf-surface-2)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className={`inline-flex h-5 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold ${
                            isActive
                              ? "bg-[var(--zf-orange)] text-[#09090b]"
                              : "bg-[var(--zf-ink)]/5 text-[var(--zf-text-3)]"
                          }`}
                        >
                          {chapter.number}
                        </span>
                        <span
                          className={`truncate text-xs font-bold sm:text-[13px] ${
                            isActive ? "text-[var(--zf-text)]" : "text-[var(--zf-silver)]"
                          }`}
                        >
                          {chapter.title}
                        </span>
                      </div>
                      <span
                        className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[11px] font-semibold ${
                          isActive
                            ? "bg-[var(--zf-bg)]/50 text-[var(--zf-orange-text)]"
                            : "text-[var(--zf-text-3)]"
                        }`}
                      >
                        {chapter.timeLabel}
                      </span>
                    </div>
                    <p className="mt-1 pl-8 text-[11px] leading-snug text-[var(--zf-text-3)]">
                      {chapter.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
