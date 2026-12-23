"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { assetUrl, SAMPLE_POSTERS, SAMPLE_REELS, SamplePosterSpec } from "../content";
import { Reveal } from "./Reveal";
import { useModalFocusTrap } from "./useModalFocusTrap";

type FilterTab = "all" | "reels" | "posters";

export function SampleGallery() {
  const [tab, setTab] = useState<FilterTab>("all");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const lightboxRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(lightboxIndex !== null, lightboxRef);

  useEffect(() => {
    const onMediaAudio = (e: Event) => {
      const sourceId = (e as CustomEvent<{ sourceId?: string }>).detail?.sourceId;
      Object.entries(videoRefs.current).forEach(([vid, el]) => {
        if (vid !== sourceId && el && !el.paused) {
          el.pause();
        }
      });
    };
    window.addEventListener("zf:media-audio", onMediaAudio);
    return () => window.removeEventListener("zf:media-audio", onMediaAudio);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % SAMPLE_POSTERS.length));
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + SAMPLE_POSTERS.length) % SAMPLE_POSTERS.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  function handlePlayReel(id: string) {
    window.dispatchEvent(new CustomEvent("zf:media-audio", { detail: { sourceId: id } }));
    const target = videoRefs.current[id];
    if (target) {
      void target.play().catch(() => {});
      setPlayingId(id);
    }
  }

  const activePoster: SamplePosterSpec | null =
    lightboxIndex !== null ? SAMPLE_POSTERS[lightboxIndex] ?? null : null;

  const showReels = tab === "all" || tab === "reels";
  const showPosters = tab === "all" || tab === "posters";

  return (
    <section id="samples" className="scroll-mt-24 border-t border-[var(--zf-line)] bg-[var(--zf-bg)]">
      <div className="mx-auto max-w-[1160px] px-5 py-16 sm:px-6 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Reveal index={0}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--zf-orange-text)]">
                ตัวอย่างผลงานจริงจากโปรแกรม
              </span>
            </Reveal>
            <Reveal index={1}>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-4xl">
                คลิป Reels และรูปโฆษณา 9:16 ที่ระบบสร้างให้จริง
              </h2>
            </Reveal>
            <Reveal index={2}>
              <p className="mt-3 text-base text-[var(--zf-text-2)]">
                เลือกสินค้าแล้วระบบจัดการให้ครบทั้งเสียงพากย์ไทย ซับหัวข้อ ป้ายจุดเด่น และจัดวางรูปภาพคมชัดพร้อมโพสต์ลงทุกช่องทาง
              </p>
            </Reveal>
          </div>

          {/* Filter Tabs */}
          <div className="inline-flex shrink-0 flex-wrap gap-1.5 rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-1.5">
            {(
              [
                ["all", `ทั้งหมด (${SAMPLE_REELS.length + SAMPLE_POSTERS.length})`],
                ["reels", `วิดีโอ Reels (${SAMPLE_REELS.length})`],
                ["posters", `รูปโฆษณา AI (${SAMPLE_POSTERS.length})`],
              ] as const
            ).map(([key, label]) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[var(--zf-orange)] text-[#09090b]"
                      : "text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reels Video Samples */}
        {showReels && (
          <div className="mt-10">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-[var(--zf-text)]">
                ตัวอย่างวิดีโอ Reels (10–15 วินาที พร้อมเสียงพากย์ไทย)
              </h3>
              <span className="text-xs text-[var(--zf-text-3)]">กดปุ่มเล่นเพื่อชมคลิปพร้อมเสียงจริง</span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SAMPLE_REELS.map((reel, idx) => {
                const isPlaying = playingId === reel.id;
                return (
                  <Reveal key={reel.id} index={idx} staggerMs={110} className="h-full">
                    <article className="zf-rim-card flex h-full flex-col overflow-hidden rounded-2xl p-4">
                      <div className="zf-stage relative aspect-[9/16] w-full overflow-hidden rounded-xl border border-[var(--zf-line)] bg-black">
                        <video
                          ref={(el) => {
                            videoRefs.current[reel.id] = el;
                          }}
                          src={assetUrl(reel.videoSrc)}
                          poster={assetUrl(reel.posterSrc)}
                          preload="none"
                          playsInline
                          controls={isPlaying}
                          controlsList="nodownload"
                          disablePictureInPicture
                          onPlay={() => {
                            window.dispatchEvent(new CustomEvent("zf:media-audio", { detail: { sourceId: reel.id } }));
                            setPlayingId(reel.id);
                          }}
                          onEnded={() => setPlayingId(null)}
                          className="h-full w-full object-cover"
                        />

                        {!isPlaying && (
                          <button
                            type="button"
                            onClick={() => handlePlayReel(reel.id)}
                            aria-label={`เล่นวิดีโอตัวอย่าง ${reel.title}`}
                            className="zf-stage group absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-black/75 via-black/15 to-transparent transition-opacity hover:from-black/80"
                          >
                            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange)] text-[#09090b] shadow-[0_0_28px_rgba(255,107,0,0.55)] transition-transform group-hover:scale-110">
                              <svg className="ml-0.5 h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </span>
                            <span className="zf-stage mt-2.5 rounded-full border border-[var(--zf-ink)]/15 bg-black/70 px-3 py-1 text-[11px] font-semibold text-[var(--zf-strong)] backdrop-blur-sm">
                              {reel.durationLabel}
                            </span>
                          </button>
                        )}
                      </div>

                      <div className="mt-4 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-md border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--zf-orange-text)]">
                            {reel.category}
                          </span>
                          <span className="text-[11px] text-[var(--zf-text-3)]">{reel.presenterLabel}</span>
                        </div>
                        <h4 className="mt-2 text-base font-bold text-[var(--zf-text)]">{reel.title}</h4>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--zf-text-2)]">{reel.summary}</p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        )}

        {/* AI Ad Poster Samples */}
        {showPosters && (
          <div className={showReels ? "mt-14" : "mt-10"}>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-[var(--zf-text)]">
                ตัวอย่างรูปภาพโฆษณา AI (แนวตั้ง 9:16 พร้อมป้ายจุดขายภาษาไทย)
              </h3>
              <span className="text-xs text-[var(--zf-text-3)]">คลิกที่ภาพเพื่อขยายดูเต็มขนาด</span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SAMPLE_POSTERS.map((poster, idx) => (
                <Reveal key={poster.id} index={idx % 3} staggerMs={100} className="h-full">
                  <article className="zf-rim-card group flex h-full flex-col overflow-hidden rounded-2xl p-4">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="relative aspect-[9/16] w-full overflow-hidden rounded-xl border border-[var(--zf-line)] bg-[var(--zf-bg)] focus-visible:outline-none"
                    >
                      <Image
                        src={assetUrl(poster.imageSrc)}
                        alt={poster.title}
                        width={576}
                        height={1024}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="zf-stage pointer-events-none absolute right-2.5 top-2.5 rounded-full border border-[var(--zf-ink)]/15 bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-[var(--zf-strong)] backdrop-blur-sm">
                        คลิกขยาย 9:16
                      </span>
                    </button>

                    <div className="mt-4 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--zf-orange-text)]">
                          {poster.category}
                        </span>
                        <span className="text-[11px] text-[var(--zf-text-3)]">{poster.presenterLabel}</span>
                      </div>
                      <h4 className="mt-2 text-base font-bold text-[var(--zf-text)]">{poster.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--zf-text-2)]">{poster.summary}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Poster Lightbox Modal */}
      {activePoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePoster.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            ref={lightboxRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-md flex-col items-center rounded-2xl border border-[var(--zf-line-strong)] bg-[var(--zf-surface)] p-4 shadow-2xl"
          >
            <div className="mb-3 flex w-full items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[var(--zf-text)]">{activePoster.title}</p>
                <p className="text-xs text-[var(--zf-text-3)]">{activePoster.presenterLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="ปิดหน้าต่างรูปภาพ"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] text-sm text-[var(--zf-text)] hover:border-[var(--zf-orange)]"
              >
                ✕
              </button>
            </div>

            <div className="relative aspect-[9/16] max-h-[70vh] w-auto overflow-hidden rounded-xl border border-[var(--zf-line)]">
              <Image
                src={assetUrl(activePoster.imageSrc)}
                alt={activePoster.title}
                width={576}
                height={1024}
                className="h-full w-auto object-contain"
              />
            </div>

            <div className="mt-3 flex w-full items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? 0 : (prev - 1 + SAMPLE_POSTERS.length) % SAMPLE_POSTERS.length
                  )
                }
                className="rounded-lg border border-[var(--zf-line-strong)] px-3 py-1.5 font-semibold text-[var(--zf-text)] hover:border-[var(--zf-orange)]"
              >
                ← ภาพก่อนหน้า
              </button>
              <span className="text-[var(--zf-text-3)]">
                {(lightboxIndex ?? 0) + 1} / {SAMPLE_POSTERS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % SAMPLE_POSTERS.length))
                }
                className="rounded-lg border border-[var(--zf-line-strong)] px-3 py-1.5 font-semibold text-[var(--zf-text)] hover:border-[var(--zf-orange)]"
              >
                ภาพถัดไป →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
