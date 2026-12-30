"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { assetUrl, SAMPLE_POSTERS, SAMPLE_REELS, SamplePosterSpec } from "../content";
import { Icon } from "./Icon";
import { useModalFocusTrap } from "./useModalFocusTrap";

type FilterTab = "posters" | "reels";

export function SampleGallery() {
  const [tab, setTab] = useState<FilterTab>("posters");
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

  return (
    <section id="samples" className="zf-section">
      <div className="zf-wrap">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="zf-h2">ผลงานที่โปรแกรมทำให้จริง</h2>
            <p className="zf-lead">
              ใส่แค่สินค้า โปรแกรมจัดภาพ ใส่ข้อความจุดขายภาษาไทย และพากย์เสียงให้ กดที่รูปเพื่อดูเต็มขนาด
            </p>
          </div>
          <div role="group" aria-label="เลือกชนิดผลงาน" className="zf-segment self-start lg:self-auto">
            <button type="button" aria-pressed={tab === "posters"} onClick={() => setTab("posters")}>
              รูปโฆษณา {SAMPLE_POSTERS.length} แบบ
            </button>
            <button type="button" aria-pressed={tab === "reels"} onClick={() => setTab("reels")}>
              คลิป {SAMPLE_REELS.length} เรื่อง
            </button>
          </div>
        </div>

        {tab === "posters" ? (
          <ul key="posters" className="zf-snap zf-swap mt-8 md:grid-cols-4 xl:grid-cols-6">
            {SAMPLE_POSTERS.map((poster, idx) => (
              <li key={poster.id}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group block w-full rounded-2xl text-left"
                >
                  <span className="zf-card-elevated block overflow-hidden rounded-2xl border border-[var(--zf-line)]">
                    <Image
                      src={assetUrl(poster.imageSrc)}
                      alt=""
                      width={576}
                      height={1024}
                      loading="lazy"
                      className="aspect-[9/16] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="mt-2.5 line-clamp-2 text-base font-semibold leading-snug group-hover:text-[var(--zf-orange-text)]">
                    {poster.title}
                  </span>
                  <span className="mt-0.5 block text-sm text-[var(--zf-text-3)]">{poster.presenterLabel}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <ul key="reels" className="zf-snap zf-swap mt-8 md:grid-cols-3 xl:grid-cols-5">
            {SAMPLE_REELS.map((reel) => {
              const isPlaying = playingId === reel.id;
              return (
                <li key={reel.id}>
                  <div className="zf-stage relative aspect-[9/16] overflow-hidden rounded-2xl bg-black">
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
                      onEnded={() => setPlayingId(null)}
                      className="h-full w-full object-cover"
                    />
                    {!isPlaying && (
                      <button
                        type="button"
                        onClick={() => handlePlayReel(reel.id)}
                        aria-label={`เล่นคลิป ${reel.title} พร้อมเสียง`}
                        className="group absolute inset-0 flex items-center justify-center"
                      >
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/70 text-white group-hover:bg-[var(--zf-orange)] group-hover:text-[#17120d]">
                          <Icon name="play" className="ml-0.5 h-8 w-8" />
                        </span>
                      </button>
                    )}
                  </div>
                  <h3 className="mt-2.5 line-clamp-2 text-base font-semibold leading-snug">{reel.title}</h3>
                  <p className="mt-0.5 text-sm text-[var(--zf-text-3)]">{reel.durationLabel}</p>
                </li>
              );
            })}
          </ul>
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
            className="relative flex max-h-[92vh] w-full max-w-lg flex-col items-center rounded-[20px] bg-[var(--zf-surface)] p-4 text-[var(--zf-text)] shadow-2xl"
          >
            <div className="mb-3 flex w-full items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-base font-semibold leading-snug text-[var(--zf-text)]">{activePoster.title}</p>
                <p className="text-sm text-[var(--zf-text-2)]">{activePoster.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="ปิดหน้าต่างรูปภาพ"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-[var(--zf-line-strong)] text-[var(--zf-text)] hover:border-[var(--zf-orange)]"
              >
                <Icon name="close" />
              </button>
            </div>

            <div className="relative aspect-[9/16] h-[min(68vh,760px)] max-w-full overflow-hidden rounded-xl border border-[var(--zf-line)]">
              <Image
                src={assetUrl(activePoster.imageSrc)}
                alt={activePoster.title}
                width={576}
                height={1024}
                className="h-full w-full object-contain"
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
                className="inline-flex min-h-11 items-center gap-1 rounded-[10px] border border-[var(--zf-line-strong)] px-4 font-semibold text-[var(--zf-text)] hover:border-[var(--zf-orange)]"
              >
                <Icon name="left" />
                ก่อนหน้า
              </button>
              <span className="text-[var(--zf-text-3)]">
                {(lightboxIndex ?? 0) + 1} / {SAMPLE_POSTERS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % SAMPLE_POSTERS.length))
                }
                className="inline-flex min-h-11 items-center gap-1 rounded-[10px] border border-[var(--zf-line-strong)] px-4 font-semibold text-[var(--zf-text)] hover:border-[var(--zf-orange)]"
              >
                ถัดไป
                <Icon name="right" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
