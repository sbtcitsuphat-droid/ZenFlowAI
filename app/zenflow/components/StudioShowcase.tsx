"use client";

import Image from "next/image";
import { useState } from "react";
import { AI_PROVIDERS, assetUrl, JOB_MODES } from "../content";
import { ChannelIcon, channelName, POST_CHANNELS } from "./ChannelIcon";
import { Icon } from "./Icon";

/** Real output for each mode. "ready-media" is the visitor's own clip, so it shows where the clip goes instead. */
const MODE_IMAGES: Record<string, { src: string; label: string }[]> = {
  reels: [
    { src: "/showcase/reel-bag-vintage-poster.jpg", label: "คลิป 15 วิ" },
    { src: "/showcase/reel-gianxi-tumbler-poster.jpg", label: "คลิป 10 วิ" },
  ],
  photo: [
    { src: "/showcase/ad-poomsoft-wipes.jpg", label: "รูปโฆษณา" },
    { src: "/showcase/ad-crispy-pork-chili.jpg", label: "รูปแบบสินค้าล้วน" },
  ],
  "all-in-one": [
    { src: "/showcase/reel-cat-mat-poster.jpg", label: "คลิป" },
    { src: "/showcase/ad-cat-mat.jpg", label: "รูปโฆษณาของสินค้าเดียวกัน" },
  ],
};

export function StudioShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const mode = JOB_MODES[activeIndex];
  const images = MODE_IMAGES[mode.id];

  return (
    <section id="showcase" className="zf-section">
      <div className="zf-wrap">
        <h2 className="zf-h2">เลือกได้ว่าจะให้โปรแกรมทำอะไร</h2>
        <p className="zf-lead">ทำคลิปอย่างเดียว ทำรูปอย่างเดียว ทำทั้งคู่ หรือเอาคลิปที่ถ่ายเองมาให้คิดแคปชันและโพสต์</p>

        <div role="tablist" aria-label="รูปแบบงาน" className="mt-7 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {JOB_MODES.map((item, idx) => (
            <button
              key={item.id}
              id={`mode-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-controls="mode-panel"
              onClick={() => setActiveIndex(idx)}
              className={`min-h-14 rounded-xl border px-4 py-2.5 text-left text-base font-semibold leading-snug ${
                idx === activeIndex
                  ? "border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] text-[var(--zf-orange-text)]"
                  : "border-[var(--zf-line)] text-[var(--zf-text-2)] hover:border-[var(--zf-line-strong)] hover:text-[var(--zf-text)]"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <div
          key={mode.id}
          id="mode-panel"
          role="tabpanel"
          aria-labelledby={`mode-tab-${mode.id}`}
          className="zf-swap mt-3 grid grid-cols-1 items-start gap-8 rounded-[20px] border border-[var(--zf-line)] bg-[var(--zf-surface)] p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14 lg:p-10"
        >
          <div className="max-w-[640px]">
            <h3 className="text-2xl font-bold leading-snug sm:text-[1.75rem]">{mode.title}</h3>
            <p className="mt-3 text-base text-[var(--zf-text-2)]">{mode.description}</p>
            <ul className="mt-6 space-y-3.5">
              {mode.bullets.map((point) => (
                <li key={point} className="flex items-start gap-3 text-base leading-relaxed text-[var(--zf-text)]">
                  <Icon name="check" className="mt-1 h-5 w-5 text-[var(--zf-ok-text)]" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {images ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {images.map((image) => (
                <figure key={image.src} className="lg:w-[clamp(230px,19vw,290px)]">
                  <Image
                    src={assetUrl(image.src)}
                    alt={image.label}
                    width={576}
                    height={1024}
                    className="aspect-[9/16] w-full rounded-2xl object-cover"
                  />
                  <figcaption className="mt-2 text-sm text-[var(--zf-text-2)]">{image.label}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-bg)] p-5 sm:p-7 lg:w-[clamp(400px,34vw,520px)]">
              <p className="text-base font-semibold">คลิปหรือรูปของคุณ โพสต์ไปที่</p>
              <ul className="mt-4 divide-y divide-[var(--zf-line)]">
                {POST_CHANNELS.map((id) => (
                  <li key={id} className="flex min-h-14 items-center gap-3 text-base">
                    <ChannelIcon id={id} />
                    {channelName(id)}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-baseline lg:gap-8">
          <h3 className="shrink-0 text-lg font-semibold">ใช้ AI คิดบทได้ {AI_PROVIDERS.length} ค่าย</h3>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-base text-[var(--zf-text-2)]">
            {AI_PROVIDERS.map((provider) => (
              <li key={provider}>{provider}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
