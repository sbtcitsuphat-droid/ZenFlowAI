"use client";

import Image from "next/image";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { ANDROID_VERSION, assetUrl, CHRISTMAS_THEME_ENABLED, HERO_METRICS, INSTALLER_VERSION, SAMPLE_REELS } from "../content";
import { ChannelIcon, channelName, POST_CHANNELS } from "./ChannelIcon";
import { DownloadButton } from "./DownloadButton";
import { ClipSnowCap, HeroSky, HeroSnowGround, HeroTree } from "./FestiveDecor";
import { Icon } from "./Icon";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

function announceSound(sourceId: string) {
  window.dispatchEvent(new CustomEvent("zf:media-audio", { detail: { sourceId } }));
}

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByUserRef = useRef(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  const reel = SAMPLE_REELS[activeIdx] ?? SAMPLE_REELS[0];

  // Plays silently while the clip is on screen, unless the visitor paused it or asked for less motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) pausedByUserRef.current = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!pausedByUserRef.current) void video.play().catch(() => {});
      },
      { threshold: 0.2 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onMediaAudio = (e: Event) => {
      const sourceId = (e as CustomEvent<{ sourceId?: string }>).detail?.sourceId;
      if (sourceId !== "hero") setIsMuted(true);
    };
    window.addEventListener("zf:media-audio", onMediaAudio);
    return () => window.removeEventListener("zf:media-audio", onMediaAudio);
  }, []);

  function selectReel(idx: number) {
    pausedByUserRef.current = false;
    setActiveIdx(idx);
    window.requestAnimationFrame(() => {
      void videoRef.current?.play().catch(() => {});
    });
  }

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    pausedByUserRef.current = !video.paused;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  }

  function toggleSound() {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (nextMuted) return;
    announceSound("hero");
    pausedByUserRef.current = false;
    void videoRef.current?.play().catch(() => {});
  }

  const controlClass =
    "inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-black/80";

  return (
    <section className="zf-hero zf-hero-studio relative overflow-x-clip">
      <HeroSky />
      <div className="zf-hero-body zf-wrap relative z-10 grid gap-8 pt-10 pb-10 sm:pt-12 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[2.3fr_1fr] lg:gap-x-14 xl:gap-x-20">
        <div className="lg:self-end">
          {CHRISTMAS_THEME_ENABLED ? (
            <p style={step(0)} className="zf-season zf-season-note zf-hero-step mb-3 text-base font-semibold">
              Christmas &amp; Year-End · Windows {INSTALLER_VERSION} &amp; Android {ANDROID_VERSION}
            </p>
          ) : (
            <p
              style={step(0)}
              className="zf-hero-step mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-3.5 py-1 text-sm font-semibold text-[var(--zf-orange-text)]"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--zf-ok)]" aria-hidden="true" />
              Windows {INSTALLER_VERSION} · Android {ANDROID_VERSION}
            </p>
          )}
          <h1
            style={step(0)}
            className="zf-hero-step text-[clamp(2.125rem,1.3rem+3.1vw,4rem)] font-bold leading-[1.22] tracking-[-0.02em] text-[var(--zf-text)]"
          >
            สร้างคลิปขายของ
            <br />
            แล้วโพสต์ Affiliate
            <br />
            <span className="zf-headline-accent">ให้อัตโนมัติ</span>
          </h1>
          <p
            style={step(1)}
            className="zf-hero-step mt-5 max-w-[56ch] text-lg leading-[1.75] text-[var(--zf-text-2)]"
          >
            เลือกสินค้าจาก Shopee หรือ TikTok Shop แล้ว AI จะเขียนบทพากย์ไทย ทำคลิปแนวตั้งและรูปโฆษณา
            จากนั้นทยอยโพสต์ตามตารางที่คุณตั้งไว้
          </p>

          <div style={step(2)} className="zf-hero-step mt-7 flex flex-col gap-3 sm:flex-row sm:items-start">
            <DownloadButton label="ดาวน์โหลดทดลองฟรี 3 วัน" androidLabel="ดาวน์โหลดแอป Android" className="zf-btn zf-glow-btn w-full sm:w-auto" />
            <a href="#tutorial" className="zf-btn zf-ghost-btn">
              ดูวิดีโอสอนใช้งาน
            </a>
          </div>
          <p style={step(2)} className="zf-hero-step mt-3 text-sm text-[var(--zf-text-3)]">
            สำหรับ Windows 10 / 11 ไม่ต้องผูกบัตร และมีแอป Android ให้ใช้ด้วย
          </p>
        </div>

        {/* The clips are real output, so they get the room: one large player and the others beside it. */}
        <figure className="relative mx-auto w-full max-w-[420px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:w-auto lg:max-w-none">
          <HeroTree />
          <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative">
          <ClipSnowCap />
          <div className="zf-clip zf-clip-frame zf-stage relative aspect-[9/16] w-full overflow-hidden rounded-[22px] bg-black lg:h-[min(680px,calc(100dvh-232px))] lg:min-h-[500px] lg:w-auto">
            <video
              ref={videoRef}
              src={assetUrl(reel.videoSrc)}
              poster={assetUrl(reel.posterSrc)}
              aria-label={`คลิปตัวอย่าง ${reel.title}`}
              muted={isMuted}
              loop
              playsInline
              preload="metadata"
              controlsList="nodownload"
              disablePictureInPicture
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="h-full w-full object-cover"
            />
            <div className="zf-clip-buttons absolute inset-x-3 top-3 flex justify-between gap-2">
              <button type="button" onClick={togglePlay} className={controlClass}>
                <Icon name={isPlaying ? "pause" : "play"} />
                {isPlaying ? "หยุด" : "เล่น"}
              </button>
              <button type="button" onClick={toggleSound} className={controlClass}>
                <Icon name={isMuted ? "muted" : "sound"} />
                {isMuted ? "เปิดเสียง" : "ปิดเสียง"}
              </button>
            </div>
          </div>
          </div>

          <div
            role="group"
            aria-label="เลือกคลิปตัวอย่าง"
            className="zf-clip-list grid grid-cols-5 gap-2.5 lg:h-[min(680px,calc(100dvh-232px))] lg:min-h-[500px] lg:grid-cols-1 lg:grid-rows-5"
          >
            {SAMPLE_REELS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectReel(idx)}
                aria-pressed={idx === activeIdx}
                aria-label={`ดูคลิป ${item.title}`}
                className={`relative min-h-0 overflow-hidden rounded-xl transition-all duration-200 max-lg:aspect-[3/4] lg:aspect-square ${
                  idx === activeIdx
                    ? "scale-[1.03] shadow-lg outline-3 outline-offset-[-3px] outline-[var(--zf-orange)]"
                    : "opacity-70 ring-1 ring-[var(--zf-line)] hover:scale-[1.02] hover:opacity-100"
                }`}
              >
                <Image
                  src={assetUrl(item.posterSrc)}
                  alt=""
                  width={270}
                  height={480}
                  className="absolute inset-0 h-full w-full object-cover object-[50%_35%]"
                />
              </button>
            ))}
          </div>
          </div>
          <figcaption className="zf-clip-caption mt-3 text-base text-[var(--zf-text-2)] lg:max-w-[500px] lg:truncate">
            <span className="font-semibold text-[var(--zf-text)]">คลิปจริงจากโปรแกรม</span> {reel.title}
          </figcaption>
        </figure>

        <div style={step(3)} className="zf-hero-channels zf-hero-step border-t lg:self-start border-[var(--zf-line)] pt-5">
          <p className="text-sm font-medium text-[var(--zf-text-3)]">รองรับโพสต์อัตโนมัติ</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {POST_CHANNELS.map((id) => (
              <li
                key={id}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--zf-line)] bg-[var(--zf-surface)] px-3.5 py-1.5 text-sm font-medium text-[var(--zf-text)] shadow-xs"
              >
                <ChannelIcon id={id} />
                {channelName(id)}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <HeroSnowGround />
      <div className="zf-snowfield zf-band">
        <dl className="zf-wrap grid grid-cols-2 gap-x-6 gap-y-6 py-7 md:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-[var(--zf-line)]">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col last:max-md:col-span-2 lg:px-6 lg:first:pl-0 lg:last:pr-0">
              <dt className="order-2 mt-1 text-base font-semibold text-[var(--zf-text)]">{metric.label}</dt>
              <dd className="order-1 text-3xl font-bold tracking-tight tabular-nums text-[var(--zf-orange-text)]">{metric.value}</dd>
              <dd className="order-3 mt-0.5 text-sm text-[var(--zf-text-2)]">{metric.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
