"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { assetUrl, LINE_SUPPORT_URL } from "../content";
import { Icon } from "./Icon";

interface GuideShot {
  step: string;
  caption: string;
  src: string;
  alt: string;
}

const STEP1_SHOTS: GuideShot[] = [
  {
    step: "1.1",
    caption: "แตะรูปโปรไฟล์มุมขวาบน",
    src: "/mobile/playprotect/step1_profile.jpg",
    alt: "หน้า Google Play Store แตะรูปโปรไฟล์มุมขวาบน",
  },
  {
    step: "1.2",
    caption: "แตะ Play Protect",
    src: "/mobile/playprotect/step2_menu.jpg",
    alt: "เมนูบัญชี Google Play แตะ Play Protect",
  },
  {
    step: "1.3",
    caption: "แตะรูปเฟือง (การตั้งค่า) มุมขวาบน",
    src: "/mobile/playprotect/step3_gear.jpg",
    alt: "หน้า Play Protect แตะไอคอนฟันเฟืองมุมขวาบน",
  },
  {
    step: "1.4",
    caption: "แตะสวิตช์ “สแกนแอปด้วย Play Protect” ที่เปิดอยู่",
    src: "/mobile/playprotect/step4_toggle_on.jpg",
    alt: "การตั้งค่า Play Protect สวิตช์สแกนแอปเปิดอยู่",
  },
  {
    step: "1.5",
    caption: "แตะ “หยุดชั่วคราว”",
    src: "/mobile/playprotect/step5_pause_confirm.jpg",
    alt: "หน้าต่างยืนยัน แตะปุ่มหยุดชั่วคราว",
  },
  {
    step: "1.6",
    caption: "สวิตช์ปิดแล้ว และจะเปิดกลับเองอัตโนมัติในวันพรุ่งนี้",
    src: "/mobile/playprotect/step6_paused_state.jpg",
    alt: "สถานะการสแกนแอปหยุดชั่วคราวและจะเปิดอีกครั้งในวันพรุ่งนี้",
  },
];

const STEP2_SHOT: GuideShot = {
  step: "2",
  caption: "เปิดไฟล์ติดตั้ง ZenFlowAI แล้วแตะ “ติดตั้ง” (ไอคอนต้องเป็นโลโก้ ZenFlowAI สีส้ม)",
  src: "/mobile/playprotect/step7_install_prompt.jpg",
  alt: "หน้าต่างติดตั้งแอป ZenFlowAI แสดงโลโก้สีส้ม",
};

export function AndroidPlayProtectGuide() {
  const [zoomed, setZoomed] = useState<GuideShot | null>(null);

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
          วิธีติดตั้งเมื่อ Play Protect บล็อก (มีภาพทีละขั้น)
          <Icon name="down" />
        </summary>

        <div className="space-y-4 pb-2 text-sm leading-relaxed text-[var(--zf-text-2)]">
          {/* Step 1: Pause Play Protect */}
          <div>
            <h4 className="font-bold text-[var(--zf-text)]">
              ขั้นที่ 1: หยุดการสแกน Play Protect ชั่วคราว
            </h4>
            <ol className="mt-1.5 list-decimal space-y-1 pl-5">
              <li>เปิด <strong className="text-[var(--zf-text)]">Google Play Store</strong> → แตะรูปโปรไฟล์มุมขวาบน → <strong className="text-[var(--zf-text)]">Play Protect</strong> → ฟันเฟือง</li>
              <li>
                ปิดสวิตช์ <strong className="text-[var(--zf-text)]">“สแกนแอปด้วย Play Protect”</strong> แล้วกด{" "}
                <strong className="text-[var(--zf-orange-text)]">หยุดชั่วคราว</strong> (ระบบจะเปิดกลับเองวันพรุ่งนี้)
              </li>
            </ol>

            <p className="mt-3 text-xs text-[var(--zf-text-3)]">
              แตะที่ภาพเพื่อขยาย
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {STEP1_SHOTS.map((shot) => (
                <button
                  key={shot.step}
                  type="button"
                  onClick={() => setZoomed(shot)}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface)] text-left transition-colors hover:border-[var(--zf-orange-line)]"
                >
                  <div className="relative aspect-[9/16] w-full overflow-hidden bg-[var(--zf-sunk)]/40">
                    <Image
                      src={assetUrl(shot.src)}
                      alt={shot.alt}
                      width={540}
                      height={1170}
                      className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-2.5">
                    <span className="inline-block rounded bg-[var(--zf-orange-soft)] px-1.5 py-0.5 font-mono text-xs font-bold text-[var(--zf-orange-text)]">
                      ขั้น {shot.step}
                    </span>
                    <p className="mt-1 text-xs leading-snug text-[var(--zf-text-2)]">
                      {shot.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Install APK */}
          <div className="grid gap-4 rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface)]/70 p-4 sm:grid-cols-12 sm:items-center">
            <div className="sm:col-span-8">
              <h4 className="font-bold text-[var(--zf-text)]">ขั้นที่ 2: เปิดไฟล์ติดตั้งแอป</h4>
              <ol className="mt-2 list-decimal space-y-1 pl-5">
                <li>เปิดไฟล์ติดตั้ง ZenFlowAI ที่โหลดมา แล้วอนุญาต “ติดตั้งแอปที่ไม่รู้จัก” ถ้าเครื่องถาม</li>
                <li>กด <strong className="text-[var(--zf-text)]">ติดตั้ง</strong> (ถ้าขึ้นแจ้งเตือนให้กด <strong className="text-[var(--zf-orange-text)]">ติดตั้งต่อไป</strong>)</li>
              </ol>
            </div>
            <div className="mx-auto w-36 sm:col-span-4 sm:w-full sm:max-w-[150px]">
              <button
                type="button"
                onClick={() => setZoomed(STEP2_SHOT)}
                className="group block w-full overflow-hidden rounded-xl border border-[var(--zf-line)] bg-[var(--zf-sunk)]/40 transition-colors hover:border-[var(--zf-orange-line)]"
              >
                <div className="relative aspect-[9/16] w-full overflow-hidden">
                  <Image
                    src={assetUrl(STEP2_SHOT.src)}
                    alt={STEP2_SHOT.alt}
                    width={540}
                    height={1170}
                    className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="bg-[var(--zf-surface)] px-2 py-1.5 text-center text-xs font-semibold text-[var(--zf-orange-text)]">
                  แตะเพื่อขยาย
                </div>
              </button>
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

      {/* Click-to-zoom screenshot lightbox */}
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
              className="relative flex max-h-[92vh] max-w-sm flex-col overflow-hidden rounded-2xl border border-[var(--zf-orange-line)] bg-[var(--zf-surface)] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[var(--zf-line)] px-4 py-2.5">
                <span className="text-xs font-bold text-[var(--zf-orange-text)]">
                  ขั้น {zoomed.step}
                </span>
                <button
                  type="button"
                  onClick={() => setZoomed(null)}
                  className="min-h-11 rounded-[10px] border border-[var(--zf-line)] px-4 text-sm font-semibold text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
                >
                  ปิด
                </button>
              </div>
              <div className="overflow-y-auto bg-[var(--zf-sunk)]/50 p-2">
                <Image
                  src={assetUrl(zoomed.src)}
                  alt={zoomed.alt}
                  width={540}
                  height={1170}
                  className="mx-auto h-auto max-h-[72vh] w-auto rounded-lg object-contain"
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
