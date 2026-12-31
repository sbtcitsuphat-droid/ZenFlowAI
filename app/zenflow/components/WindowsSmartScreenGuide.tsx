"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { assetUrl, LINE_SUPPORT_URL } from "../content";
import { Icon } from "./Icon";

interface SmartScreenShot {
  step: string;
  caption: string;
  src: string;
  alt: string;
}

const SMARTSCREEN_SHOTS: SmartScreenShot[] = [
  {
    step: "1",
    caption: "กดคำว่า More info (ข้อมูลเพิ่มเติม)",
    src: "/windows/smartscreen/step1_more_info.jpg",
    alt: "หน้าต่างสีฟ้า Windows Defender SmartScreen แสดงตำแหน่งคำว่า More info (ข้อมูลเพิ่มเติม)",
  },
  {
    step: "2",
    caption: "กดปุ่ม Run anyway (เรียกใช้ต่อไป) ที่มุมขวาล่างเพื่อติดตั้ง",
    src: "/windows/smartscreen/step2_run_anyway.jpg",
    alt: "หน้าต่าง Windows Defender SmartScreen หลังกด More info แสดงปุ่ม Run anyway (เรียกใช้ต่อไป)",
  },
];

export function WindowsSmartScreenGuide() {
  const [zoomed, setZoomed] = useState<SmartScreenShot | null>(null);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomed]);

  return (
    <>
      <details className="zf-fold mt-5 border-t border-[var(--zf-line)]">
        <summary>
          ถ้า Windows ขึ้นหน้าจอสีฟ้า SmartScreen (มีภาพทีละขั้น)
          <Icon name="down" />
        </summary>

        <div className="space-y-4 pb-2 text-sm leading-relaxed text-[var(--zf-text-2)]">
          <ol className="list-decimal space-y-1.5 pl-5 text-sm text-[var(--zf-text-2)]">
            <li>
              กดคำว่า <strong className="text-[var(--zf-text)]">More info (ข้อมูลเพิ่มเติม)</strong>
            </li>
            <li>
              กดปุ่ม <strong className="text-[var(--zf-orange-text)]">Run anyway (เรียกใช้ต่อไป)</strong> ที่มุมขวาล่างเพื่อติดตั้ง
            </li>
          </ol>

          <div>
            <p className="text-xs text-[var(--zf-text-3)]">
              แตะที่ภาพเพื่อขยาย
            </p>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
              {SMARTSCREEN_SHOTS.map((shot) => (
                <button
                  key={shot.step}
                  type="button"
                  onClick={() => setZoomed(shot)}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface)] text-left transition-colors hover:border-[var(--zf-orange-line)]"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#0f172a]">
                    <Image
                      src={assetUrl(shot.src)}
                      alt={shot.alt}
                      width={960}
                      height={640}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-3">
                    <span className="inline-block rounded bg-[var(--zf-orange-soft)] px-1.5 py-0.5 font-mono text-xs font-bold text-[var(--zf-orange-text)]">
                      ขั้นที่ {shot.step}
                    </span>
                    <p className="mt-1 text-xs leading-snug text-[var(--zf-text-2)]">
                      {shot.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-[var(--zf-text-3)]">
            ติดปัญหาติดตั้งไม่ได้ ทัก{" "}
            <a
              href={LINE_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--zf-orange-text)] underline underline-offset-2"
            >
              LINE @845lmspf
            </a>
          </p>
        </div>
      </details>

      {zoomed &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={zoomed.caption}
            onClick={() => setZoomed(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--zf-orange-line)] bg-[var(--zf-surface)] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[var(--zf-line)] px-4 py-2.5">
                <span className="text-xs font-bold text-[var(--zf-orange-text)]">
                  ขั้นที่ {zoomed.step}
                </span>
                <button
                  type="button"
                  onClick={() => setZoomed(null)}
                  className="min-h-11 rounded-[10px] border border-[var(--zf-line)] px-4 text-sm font-semibold text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
                >
                  ปิด
                </button>
              </div>
              <div className="overflow-y-auto bg-[var(--zf-sunk)]/50 p-3">
                <Image
                  src={assetUrl(zoomed.src)}
                  alt={zoomed.alt}
                  width={960}
                  height={640}
                  className="mx-auto h-auto max-h-[72vh] w-full rounded-lg object-contain"
                />
              </div>
              <p className="border-t border-[var(--zf-line)] px-4 py-2.5 text-center text-xs text-[var(--zf-text)]">
                {zoomed.caption}
              </p>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
