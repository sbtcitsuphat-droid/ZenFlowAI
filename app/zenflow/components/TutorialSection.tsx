"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { assetUrl, TUTORIAL_VIDEOS, type TutorialVideoSpec } from "../content";
import { Icon, type IconName } from "./Icon";

interface TutorialSectionProps {
  compact?: boolean;
}

type VideoCategory = "all" | "start" | "pc" | "android";

interface VideoCardMeta {
  category: Exclude<VideoCategory, "all">;
  badge: string;
  badgeTone: "orange" | "green" | "blue" | "amber" | "neutral";
  badgeIcon?: IconName;
  shortTitle: string;
  shortHint: string;
}

const CATEGORY_TABS: { id: VideoCategory; label: string }[] = [
  { id: "all", label: "ทั้งหมด" },
  { id: "start", label: "เริ่มต้น & ติดตั้ง" },
  { id: "pc", label: "ทำคลิป & โพสต์จริง" },
  { id: "android", label: "แอปมือถือ Android" },
];

const VIDEO_META: Record<string, VideoCardMeta> = {
  "beginner-v1.9.0": {
    category: "start",
    badge: "เริ่มจากคลิปนี้",
    badgeTone: "orange",
    badgeIcon: "bulb",
    shortTitle: "มือใหม่เริ่มใช้: จนโพสต์คลิปแรก",
    shortHint: "เปิดโปรแกรม เชื่อมบัญชี สร้างคลิป 3 ขั้น ตรวจก่อนโพสต์",
  },
  "full-manual-v1.9.0": {
    category: "pc",
    badge: "ฉบับเต็ม 12 บท",
    badgeTone: "neutral",
    badgeIcon: "computer",
    shortTitle: "สอนครบทุกเมนู 12 บท",
    shortHint: "เจาะลึกทุกเมนูบนคอม ตั้งแต่หาสินค้าจนดูยอดขาย",
  },
  "live-demo-v1.9.0": {
    category: "pc",
    badge: "ตัวอย่างจริง",
    badgeTone: "neutral",
    badgeIcon: "computer",
    shortTitle: "โพสต์จริงให้ดูตั้งแต่ต้นจนจบ",
    shortHint: "จาก 1 ลิงก์สินค้า จนคลิปขึ้น TikTok, Shorts และ Shopee",
  },
  "schedule-demo-v1.9.0": {
    category: "pc",
    badge: "คอม Windows",
    badgeTone: "neutral",
    badgeIcon: "computer",
    shortTitle: "ตั้งเวลาโพสต์ล่วงหน้า",
    shortHint: "จัดปฏิทินโพสต์ทั้งสัปดาห์ และตั้งรอบลงประจำทุกวัน",
  },
  "android-guide-v0.9.27": {
    category: "android",
    badge: "มือถือ Android",
    badgeTone: "green",
    badgeIcon: "phone",
    shortTitle: "แอป Android: ติดตั้งจนโพสต์จริง",
    shortHint: "ผ่าน Play Protect ทดลองฟรี 3 วัน สร้างคลิปและปักสินค้า",
  },
  "setup-gemini-v1.9.0": {
    category: "start",
    badge: "ติดตั้งครั้งแรก",
    badgeTone: "blue",
    badgeIcon: "shield",
    shortTitle: "ติดตั้ง Windows + ขอคีย์ Gemini ฟรี",
    shortHint: "ผ่านหน้าจอฟ้า SmartScreen ขอคีย์ฟรี และเชื่อม Google Flow",
  },
  "creative-studio-v1.9.0": {
    category: "pc",
    badge: "ตัดต่อในเครื่อง",
    badgeTone: "neutral",
    badgeIcon: "computer",
    shortTitle: "Creative Studio & ตัดต่อ",
    shortHint: "ให้ AI ตัดต่อทั้งคลิป หรือใส่เสียง เพลง ซับ โลโก้เอง ไม่มีลายน้ำ",
  },
  "batch-shopee-v1.9.0": {
    category: "pc",
    badge: "สายปั่นหลายคลิป",
    badgeTone: "neutral",
    badgeIcon: "computer",
    shortTitle: "หลายสินค้า + ปัก Shopee 6 ชิ้น",
    shortHint: "สั่งสร้างคลิปทั้งชุด ต่อมือถือ Android ปักตะกร้า 6 ชิ้น",
  },
  "license-move-v1.9.0": {
    category: "start",
    badge: "คีย์ & ย้ายเครื่อง",
    badgeTone: "amber",
    shortTitle: "ซื้อคีย์ เช็กวันหมดอายุ & ย้ายเครื่อง",
    shortHint: "จ่ายพร้อมเพย์รับคีย์ทันที กู้คืนคีย์ และย้ายเครื่องเอง",
  },
};

const BADGE_TONE_CLASS: Record<VideoCardMeta["badgeTone"], string> = {
  orange: "bg-[var(--zf-orange)] text-[#17120d]",
  green: "bg-emerald-500/15 text-[var(--zf-ok-text)] border border-emerald-500/35",
  blue: "bg-sky-500/15 text-[var(--zf-text)] border border-sky-500/35",
  amber: "bg-[var(--zf-orange-soft)] text-[var(--zf-orange-text)] border border-[var(--zf-orange-line)]",
  neutral: "bg-[var(--zf-ink)]/6 text-[var(--zf-text-2)] border border-[var(--zf-line)]",
};

const SPEED_OPTIONS = [1, 1.25, 1.5] as const;

function extractDurationChip(vid: TutorialVideoSpec): string {
  const m = vid.durationLabel.match(/\d{2}:\d{2}/) || vid.tabLabel.match(/\d{2}:\d{2}/);
  return m ? m[0] : "";
}

function getVideoMeta(vid: TutorialVideoSpec): VideoCardMeta {
  return (
    VIDEO_META[vid.id] ?? {
      category: "pc",
      badge: "วิดีโอสอน",
      badgeTone: "neutral",
      shortTitle: vid.tabLabel.replace(/\s*\(\d{2}:\d{2}\)\s*$/, ""),
      shortHint: vid.subtitle,
    }
  );
}

export function TutorialSection({ compact = false }: TutorialSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerStageRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<VideoCategory>("all");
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

  function handleSelectVideo(idx: number, scrollToPlayer = false) {
    const safeIdx = Math.max(0, Math.min(TUTORIAL_VIDEOS.length - 1, idx));
    if (safeIdx !== activeVideoIdx) {
      const vid = videoRef.current;
      if (vid && !vid.paused) {
        vid.pause();
      }
      setActiveVideoIdx(safeIdx);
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
    if (scrollToPlayer) {
      playerStageRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function handleSelectCategory(cat: VideoCategory) {
    setActiveCategory(cat);
    if (cat === "all") return;
    const currentCat = getVideoMeta(activeVideo).category;
    if (currentCat !== cat) {
      const firstMatchIdx = TUTORIAL_VIDEOS.findIndex((v) => getVideoMeta(v).category === cat);
      if (firstMatchIdx >= 0) {
        handleSelectVideo(firstMatchIdx, false);
      }
    }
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

  const visibleItems = TUTORIAL_VIDEOS.map((vid, idx) => ({ vid, idx, meta: getVideoMeta(vid) })).filter(
    (item) => activeCategory === "all" || item.meta.category === activeCategory,
  );

  const activeChapter = activeVideo.chapters[activeChapterIdx] ?? activeVideo.chapters[0];
  const activeMeta = getVideoMeta(activeVideo);

  return (
    <section id={compact ? "video-tutorial" : "tutorial"} className={compact ? "scroll-mt-24" : "zf-section"}>
      <div className={compact ? undefined : "zf-wrap"}>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="zf-h2">วิดีโอสอนใช้งาน</h2>
            <p className="zf-lead">
              ครบ {TUTORIAL_VIDEOS.length} คลิป แยกหมวดชัดทั้งคอม Windows และแอป Android · เลือกดูเรื่องที่ต้องการได้ทันที
            </p>
          </div>
          {!compact && (
            <Link href="/manual" className="zf-link">
              อ่านคู่มือพร้อมภาพประกอบ
            </Link>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div role="tablist" aria-label="หมวดวิดีโอสอนใช้งาน" className="mt-5 flex flex-wrap items-center gap-2">
          {CATEGORY_TABS.map((tab) => {
            const count =
              tab.id === "all"
                ? TUTORIAL_VIDEOS.length
                : TUTORIAL_VIDEOS.filter((v) => getVideoMeta(v).category === tab.id).length;
            const isSelected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectCategory(tab.id)}
                className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold transition-all ${
                  isSelected
                    ? "border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] text-[var(--zf-orange-text)]"
                    : "border-[var(--zf-line)] bg-[var(--zf-surface)] text-[var(--zf-text-2)] hover:border-[var(--zf-line-strong)] hover:text-[var(--zf-text)]"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-xs font-bold ${
                    isSelected ? "bg-[var(--zf-orange)] text-[#17120d]" : "bg-[var(--zf-ink)]/8 text-[var(--zf-text-3)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Visual 3x3 Video Picker Cards */}
        <div
          role="group"
          aria-label="เลือกวิดีโอสอนใช้งาน"
          className="mt-3.5 mb-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleItems.map(({ vid, idx, meta }) => {
            const isSelected = idx === activeVideoIdx;
            const durationChip = extractDurationChip(vid);
            return (
              <button
                key={vid.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelectVideo(idx, true)}
                className={`group flex cursor-pointer items-center gap-3 rounded-xl border p-2.5 text-left transition-all ${
                  isSelected
                    ? "border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] ring-1 ring-[var(--zf-orange-line)]"
                    : "border-[var(--zf-line)] bg-[var(--zf-surface)] hover:border-[var(--zf-line-strong)] hover:bg-[var(--zf-surface-2)]/70"
                }`}
              >
                {/* 16:9 Mini Poster Thumbnail */}
                <div className="relative aspect-video w-[104px] shrink-0 overflow-hidden rounded-lg bg-black sm:w-[112px]">
                  <Image
                    src={assetUrl(vid.posterSrc)}
                    alt=""
                    width={224}
                    height={126}
                    unoptimized
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    className={`absolute inset-0 flex items-center justify-center transition-colors ${
                      isSelected ? "bg-black/30" : "bg-black/15 group-hover:bg-black/30"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full shadow-sm ${
                        isSelected
                          ? "bg-[var(--zf-orange)] text-[#17120d]"
                          : "bg-black/70 text-white group-hover:bg-[var(--zf-orange)] group-hover:text-[#17120d]"
                      }`}
                    >
                      <Icon name="play" className="ml-0.5 h-3.5 w-3.5" />
                    </span>
                  </span>
                  {durationChip && (
                    <span className="absolute right-1 bottom-1 rounded bg-black/80 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                      {durationChip}
                    </span>
                  )}
                </div>

                {/* Clear Badge + Title + 1-Line Hint */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-bold leading-none ${BADGE_TONE_CLASS[meta.badgeTone]}`}
                    >
                      {meta.badgeIcon && <Icon name={meta.badgeIcon} className="h-3 w-3" />}
                      <span>{meta.badge}</span>
                    </span>
                    <span className="text-[11px] font-medium text-[var(--zf-text-3)]">
                      {vid.chapters.length} บท
                    </span>
                    {isSelected && (
                      <span className="ml-auto text-[11px] font-bold text-[var(--zf-orange-text)]">
                        กำลังเลือก
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-1 line-clamp-1 text-sm font-bold leading-snug ${
                      isSelected ? "text-[var(--zf-text)]" : "text-[var(--zf-text)]"
                    }`}
                  >
                    {meta.shortTitle}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-xs leading-snug text-[var(--zf-text-3)]">
                    {meta.shortHint}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main 16:9 Video Player + Interactive Chapters */}
        <div ref={playerStageRef} className="scroll-mt-24 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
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
                      new CustomEvent("zf:media-audio", { detail: { sourceId: "tutorial" } }),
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
                    className="zf-stage group absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-3 bg-gradient-to-t from-black/50 to-transparent p-4 text-center"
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

            {/* Player Controls Bar: Active Chapter, Prev/Next Video & Playback Speed */}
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

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={activeVideoIdx <= 0}
                    onClick={() => handleSelectVideo(activeVideoIdx - 1, false)}
                    aria-label="คลิปก่อนหน้า"
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-[10px] border border-[var(--zf-line)] px-2.5 text-xs font-semibold text-[var(--zf-text-2)] hover:border-[var(--zf-line-strong)] hover:text-[var(--zf-text)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Icon name="left" className="h-4 w-4" />
                    <span className="hidden sm:inline">ก่อนหน้า</span>
                  </button>
                  <span className="px-1 text-xs font-semibold text-[var(--zf-text-3)]">
                    {activeVideoIdx + 1}/{TUTORIAL_VIDEOS.length}
                  </span>
                  <button
                    type="button"
                    disabled={activeVideoIdx >= TUTORIAL_VIDEOS.length - 1}
                    onClick={() => handleSelectVideo(activeVideoIdx + 1, false)}
                    aria-label="คลิปถัดไป"
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-[10px] border border-[var(--zf-line)] px-2.5 text-xs font-semibold text-[var(--zf-text-2)] hover:border-[var(--zf-line-strong)] hover:text-[var(--zf-text)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span className="hidden sm:inline">ถัดไป</span>
                    <Icon name="right" className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <span className="text-xs text-[var(--zf-text-3)]">ความเร็ว:</span>
                  {SPEED_OPTIONS.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => handleSpeedChange(rate)}
                      className={`min-h-10 min-w-11 cursor-pointer rounded-[10px] px-2.5 text-sm font-semibold ${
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
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold ${BADGE_TONE_CLASS[activeMeta.badgeTone]}`}
              >
                {activeMeta.badgeIcon && <Icon name={activeMeta.badgeIcon} className="h-3.5 w-3.5" />}
                <span>{activeMeta.badge}</span>
              </span>
              <h3 className="text-lg font-semibold leading-snug">{activeVideo.title}</h3>
            </div>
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
                <span className="text-xs font-medium text-[var(--zf-text-3)]">กดเพื่อข้ามทันที</span>
              </div>

              <div className="max-h-[min(560px,60vh)] space-y-1.5 overflow-y-auto pr-1">
                {activeVideo.chapters.map((chapter, idx) => {
                  const isActive = idx === activeChapterIdx;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => handleJumpToChapter(idx)}
                      className={`w-full cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-all ${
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
                            isActive ? "text-[var(--zf-orange-text)]" : "text-[var(--zf-text-3)]"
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
