"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { assetUrl, HIGHLIGHT_CARDS } from "../content";
import { Icon } from "./Icon";
import { useModalFocusTrap } from "./useModalFocusTrap";

export function FeatureHighlightGallery() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(activeIdx !== null, dialogRef);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      else if (e.key === "ArrowRight") setActiveIdx((prev) => (prev === null ? null : (prev + 1) % HIGHLIGHT_CARDS.length));
      else if (e.key === "ArrowLeft")
        setActiveIdx((prev) => (prev === null ? null : (prev - 1 + HIGHLIGHT_CARDS.length) % HIGHLIGHT_CARDS.length));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx]);

  const activeCard = activeIdx !== null ? HIGHLIGHT_CARDS[activeIdx] ?? null : null;

  return (
    <div className="mt-8">
      <div className="zf-snap sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHT_CARDS.map((card, idx) => (
          <article
            key={card.id}
            className="group flex flex-col overflow-hidden rounded-[20px] border border-[var(--zf-orange-line)]/55 bg-[var(--zf-bg)] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--zf-orange)] hover:shadow-[0_14px_34px_rgba(249,115,22,0.14)]"
          >
            <button
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`ขยายดูภาพจุดเด่น: ${card.title}`}
              className="relative block aspect-square w-full cursor-pointer overflow-hidden bg-[var(--zf-surface)] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--zf-orange)]"
            >
              <Image
                src={assetUrl(card.imageSrc)}
                alt={card.alt}
                width={1024}
                height={1024}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-semibold text-white opacity-90 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Icon name="search" className="h-3.5 w-3.5" />
                ขยายภาพ
              </span>
            </button>

            <div className="flex flex-1 flex-col p-4">
              <span className="text-xs font-bold text-[var(--zf-orange-text)]">{card.badge}</span>
              <h3 className="mt-1 text-base font-bold leading-snug text-[var(--zf-text)]">{card.title}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[var(--zf-text-2)]">{card.summary}</p>
              <a
                href={card.ctaHref}
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--zf-orange-text)] underline-offset-4 hover:underline"
              >
                {card.ctaLabel}
                <Icon name="right" className="h-4 w-4" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Carousel */}
      {activeCard && activeIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`ภาพจุดเด่น ZenFlowAI: ${activeCard.title}`}
          onClick={() => setActiveIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-2xl flex-col rounded-3xl border border-[var(--zf-orange-line)] bg-[var(--zf-surface)] p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[var(--zf-orange-text)]">
                  {activeCard.badge} · ภาพที่ {activeIdx + 1} / {HIGHLIGHT_CARDS.length}
                </p>
                <p className="mt-0.5 text-base font-bold text-[var(--zf-text)]">{activeCard.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label="ปิดหน้าต่างขยายภาพ"
                className="zf-ghost-btn inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
              >
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>

            <div className="relative overflow-y-auto rounded-2xl border border-[var(--zf-line)]">
              <Image
                src={assetUrl(activeCard.imageSrc)}
                alt={activeCard.alt}
                width={1024}
                height={1024}
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveIdx((activeIdx - 1 + HIGHLIGHT_CARDS.length) % HIGHLIGHT_CARDS.length)}
                  aria-label="ดูภาพก่อนหน้า"
                  className="zf-ghost-btn inline-flex h-10 items-center gap-1 rounded-xl px-3 text-sm font-semibold"
                >
                  <Icon name="left" className="h-4 w-4" />
                  ก่อนหน้า
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((activeIdx + 1) % HIGHLIGHT_CARDS.length)}
                  aria-label="ดูภาพถัดไป"
                  className="zf-ghost-btn inline-flex h-10 items-center gap-1 rounded-xl px-3 text-sm font-semibold"
                >
                  ถัดไป
                  <Icon name="right" className="h-4 w-4" />
                </button>
              </div>

              <a
                href={activeCard.ctaHref}
                onClick={() => setActiveIdx(null)}
                className="zf-btn zf-glow-btn min-h-10! px-4! py-2! text-sm!"
              >
                {activeCard.ctaLabel}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
