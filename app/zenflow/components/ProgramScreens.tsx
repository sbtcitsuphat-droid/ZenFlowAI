"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { assetUrl, PROGRAM_SCREENS } from "../content";
import { Icon } from "./Icon";
import { useModalFocusTrap } from "./useModalFocusTrap";

const THEMES = ["dark", "light"] as const;

export function ProgramScreens() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const screen = PROGRAM_SCREENS[activeIndex];

  useModalFocusTrap(isOpen, dialogRef);

  return (
    <section id="program" className="zf-section">
      <div className="zf-wrap">
        <h2 className="zf-h2">หน้าตาโปรแกรมจริง</h2>
        <p className="zf-lead">เมนูภาษาไทยทั้งหมด เลือกธีมมืดหรือธีมสว่างได้ กดที่ภาพเพื่อดูเต็มจอ</p>

        <div role="tablist" aria-label="หน้าจอโปรแกรม" className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
          {PROGRAM_SCREENS.map((item, idx) => (
            <button
              key={item.id}
              id={`screen-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-controls="screen-panel"
              onClick={() => setActiveIndex(idx)}
              className={`min-h-12 rounded-xl border px-3 py-2 text-base font-semibold leading-snug ${
                idx === activeIndex
                  ? "border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] text-[var(--zf-orange-text)]"
                  : "border-[var(--zf-line)] text-[var(--zf-text-2)] hover:border-[var(--zf-line-strong)] hover:text-[var(--zf-text)]"
              }`}
            >
              {item.tab}
            </button>
          ))}
        </div>

        <div id="screen-panel" role="tabpanel" aria-labelledby={`screen-tab-${screen.id}`} className="mt-5">
          <p className="text-lg text-[var(--zf-text)]">{screen.caption}</p>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={`ดูภาพหน้า${screen.tab}เต็มจอ`}
            className="zf-card-elevated mt-4 block w-full overflow-hidden rounded-2xl border border-[var(--zf-line-strong)] hover:border-[var(--zf-orange)]"
          >
            {THEMES.map((theme) => (
              <span key={`${screen.id}-${theme}`} className={`zf-only-${theme}`}>
                <Image
                  src={assetUrl(`/showcase/app/${screen.id}-${theme}.webp`)}
                  alt={screen.caption}
                  width={2000}
                  height={1125}
                  loading="lazy"
                  className="hidden h-auto w-full md:block"
                />
                <Image
                  src={assetUrl(`/showcase/app/${screen.id}-${theme}-m.webp`)}
                  alt={screen.caption}
                  width={1000}
                  height={800}
                  loading="lazy"
                  className="h-auto w-full md:hidden"
                />
              </span>
            ))}
          </button>
          <p className="mt-3 text-sm text-[var(--zf-text-3)]">
            สินค้า คลิป และตัวเลขในภาพเป็นข้อมูลตัวอย่าง ไม่ใช่รายได้ที่รับประกัน
          </p>
        </div>
      </div>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`หน้า${screen.tab}`}
          onClick={() => setIsOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setIsOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-2 sm:p-6"
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full w-full max-w-[min(1800px,150vh)] flex-col rounded-[20px] bg-[var(--zf-surface)] p-3 text-[var(--zf-text)] sm:p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-base font-semibold leading-snug">
                {screen.tab}
                <span className="block text-sm font-normal text-[var(--zf-text-2)] md:hidden">เลื่อนซ้ายขวาเพื่อดูทั้งภาพ</span>
              </p>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="ปิดภาพหน้าจอ"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-[var(--zf-line-strong)] hover:border-[var(--zf-orange)]"
              >
                <Icon name="close" />
              </button>
            </div>
            <div className="min-h-0 overflow-auto rounded-xl" tabIndex={0} role="group" aria-label="ภาพหน้าจอ">
              {THEMES.map((theme) => (
                <Image
                  key={theme}
                  src={assetUrl(`/showcase/app/${screen.id}-${theme}.webp`)}
                  alt={screen.caption}
                  width={2000}
                  height={1125}
                  loading="lazy"
                  className={`zf-only-${theme} h-auto w-[1100px] max-w-none md:w-full`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
