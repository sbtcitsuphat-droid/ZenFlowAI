"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { assetUrl, TUTORIAL_VIDEOS } from "../content";
import { Icon } from "./Icon";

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
    <section id={compact ? "video-tutorial" : "tutorial"} className={compact ? "scroll-mt-24" : "zf-section"}>
      <div className={compact ? undefined : "zf-wrap"}>
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="zf-h2">วิดีโอสอนใช้งาน</h2>
          <p className="zf-lead">ครบ {TUTORIAL_VIDEOS.length} คลิป สำหรับคอม Windows และแอป Android · มือใหม่เริ่มจากคลิปแรกแล้วทำตามได้เลย</p>
        </div>
        {!compact && (
          <Link href="/manual" className="zf-link">
            อ่านคู่มือพร้อมภาพประกอบ
          </Link>
        )}
      </div>

      <div role="group" aria-label="เลือกวิดีโอสอนใช้งาน" className="mt-6 mb-4 flex flex-wrap gap-2">
        {TUTORIAL_VIDEOS.map((vid, idx) => (
          <button
            key={vid.id}
            type="button"
            aria-pressed={idx === activeVideoIdx}
            onClick={() => handleSelectVideo(idx)}
            className={`min-h-11 rounded-[10px] border px-4 py-2 text-left text-sm font-semibold ${
              idx === activeVideoIdx
                ? "border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] text-[var(--zf-orange-text)]"
                : "border-[var(--zf-line)] text-[var(--zf-text-2)] hover:border-[var(--zf-line-strong)] hover:text-[var(--zf-text)]"
            }`}
          >
            {vid.tabLabel}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: 16:9 HD Player */}
        <div className="min-w-0 lg:col-span-7 xl:col-span-8">
          <div>
            <div className="zf-stage relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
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
                  className="zf-stage group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-t from-black/50 to-transparent p-4 text-center"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--zf-orange)] text-[#17120d] group-hover:bg-[var(--zf-orange-hi)]">
                    <Icon name="play" className="ml-1 h-10 w-10" />
                  </span>
                  <span className="rounded-[10px] bg-black/75 px-3 py-1.5 text-base font-semibold text-white">
                    {activeVideo.durationLabel}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Player Controls Bar: Active Chapter & Playback Speed */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
            <div className="flex min-w-0 items-center gap-2">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  isPlaying ? "animate-pulse bg-[var(--zf-orange-hi)]" : "bg-[var(--zf-text-3)]"
                }`}
              />
              <span className="truncate font-semibold text-[var(--zf-text)]">
                บทที่ {activeChapter.number}: {activeChapter.title}
              </span>
              <span className="shrink-0 text-xs text-[var(--zf-orange-text)]">
                ({activeChapter.timeLabel})
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs text-[var(--zf-text-3)]">ความเร็ว:</span>
              {SPEED_OPTIONS.map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => handleSpeedChange(rate)}
                  className={`min-h-11 min-w-12 rounded-[10px] px-3 text-sm font-semibold ${
                    playbackRate === rate
                      ? "bg-[var(--zf-orange-soft)] text-[var(--zf-orange-text)]"
                      : "bg-[var(--zf-ink)]/5 text-[var(--zf-text-2)] hover:bg-[var(--zf-ink)]/10 hover:text-[var(--zf-text)]"
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>

          <h3 className="mt-3 text-lg font-semibold leading-snug">{activeVideo.title}</h3>
          <details className="zf-fold">
            <summary className="min-h-11! justify-start! text-sm text-[var(--zf-text-2)]!">
              ในวิดีโอมีอะไรบ้าง
              <Icon name="down" />
            </summary>
            <p className="max-w-[80ch] pb-2 text-base text-[var(--zf-text-2)]">{activeVideo.subtitle}</p>
          </details>
        </div>

        {/* Right: Interactive Chapter Jump List */}
        <div className="min-w-0 lg:col-span-5 xl:col-span-4">
          <div className="rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-4">
            <div className="mb-3 flex items-center justify-between border-b border-[var(--zf-line)] pb-2.5">
              <h3 className="text-sm font-bold text-[var(--zf-text)]">
                เลือกดูตามช่วง ({activeVideo.chapters.length} ช่วง)
              </h3>
            </div>

            <div className="max-h-[min(560px,60vh)] space-y-1.5 overflow-y-auto pr-1">
              {activeVideo.chapters.map((chapter, idx) => {
                const isActive = idx === activeChapterIdx;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleJumpToChapter(idx)}
                    className={`w-full rounded-xl border px-3 py-2.5 text-left transition-all ${
                      isActive
                        ? "border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)]"
                        : "border-transparent bg-[var(--zf-surface-2)]/45 hover:border-[var(--zf-line-strong)] hover:bg-[var(--zf-surface-2)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className={`inline-flex h-7 w-8 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                            isActive
                              ? "bg-[var(--zf-orange)] text-[#17120d]"
                              : "bg-[var(--zf-ink)]/5 text-[var(--zf-text-3)]"
                          }`}
                        >
                          {chapter.number}
                        </span>
                        <span
                          className={`text-sm font-semibold leading-snug ${
                            isActive ? "text-[var(--zf-text)]" : "text-[var(--zf-silver)]"
                          }`}
                        >
                          {chapter.title}
                        </span>
                      </div>
                      <span
                        className={`shrink-0 rounded-md px-1.5 py-0.5 text-xs font-semibold ${
                          isActive
                            ? "text-[var(--zf-orange-text)]"
                            : "text-[var(--zf-text-3)]"
                        }`}
                      >
                        {chapter.timeLabel}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 pl-10 text-sm leading-snug text-[var(--zf-text-3)]">
                      {chapter.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
