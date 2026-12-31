"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  assetUrl,
  CHRISTMAS_THEME_ENABLED,
  PROMO_END_ISO,
  PROMO_END_LABEL,
  SHOP_URL,
} from "../content";
import { Icon } from "./Icon";
import { useModalFocusTrap } from "./useModalFocusTrap";
import { usePromoDaysLeft } from "./usePromoDaysLeft";

const PROMO_CODE = "ZFA100";

export function PromoSpotlight() {
  const daysLeft = usePromoDaysLeft(PROMO_END_ISO);
  const [productTab, setProductTab] = useState<"desktop" | "mobile">("desktop");
  const [copied, setCopied] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(lightboxOpen, lightboxRef);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  if (daysLeft === 0) return null;

  const plan3m = productTab === "mobile" ? "m3m" : "3m";
  const planLife = productTab === "mobile" ? "mlife" : "life";
  const lifePromoPrice = "฿899";

  function handleCopy() {
    navigator.clipboard?.writeText(PROMO_CODE).catch(() => {});
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2000);
  }

  return (
    <section id="promo-zfa100" className="zf-section zf-band scroll-mt-20">
      <div className="zf-wrap">
        <div className="zf-gift overflow-hidden rounded-[24px] border-2 border-[var(--zf-orange-line)] bg-[var(--zf-bg)] p-5 shadow-[0_20px_55px_rgba(249,115,22,0.12)] sm:p-7 lg:p-8">
          <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,480px)_minmax(0,1fr)] lg:gap-10">
            {/* Poster visual highlight */}
            <div className="mx-auto w-full max-w-[460px] lg:max-w-none">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="ขยายดูโปสเตอร์โปรเด็ด ZenFlowAI โค้ดส่วนลด ZFA100"
                className="group relative block w-full cursor-pointer overflow-hidden rounded-[20px] border border-[var(--zf-orange-line)] bg-[var(--zf-surface)] text-left shadow-md transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zf-orange)]"
              >
                <Image
                  src={assetUrl("/showcase/promo-zfa100.jpg")}
                  alt="โปรพิเศษรับปีใหม่ 2027 ZenFlowAI ขยายเวลาโค้ดลูกค้าใหม่ ZFA100 ลดทันที ฿100 แพ็ก 3 เดือนเหลือ ฿290 หรือขายขาดตลอดชีพ ฿899 รองรับ Windows และ Android ใช้ได้ถึง 31 ม.ค. 2570"
                  width={1024}
                  height={1024}
                  priority
                  className="aspect-square h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                  <Icon name="search" className="h-3.5 w-3.5" />
                  กดขยายดูภาพเต็ม
                </span>
              </button>
            </div>

            {/* Promo details & 1-click checkout */}
            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={
                    CHRISTMAS_THEME_ENABLED
                      ? "inline-flex items-center rounded-full bg-[#f6c667] px-3.5 py-1 text-xs font-bold text-[#3a0a12]"
                      : "inline-flex items-center rounded-full bg-[var(--zf-orange)] px-3.5 py-1 text-xs font-bold text-white"
                  }
                >
                  {CHRISTMAS_THEME_ENABLED ? "โปรคริสต์มาส & ส่งท้ายปี" : "โปรต้อนรับปีใหม่"} · ลดทันที ฿100
                </span>
                <span className="inline-flex items-center rounded-full border border-[var(--zf-orange-line)] px-3 py-1 text-xs font-semibold">
                  {PROMO_END_LABEL}
                  {daysLeft !== null && ` · เหลือ ${daysLeft} วัน`}
                </span>
              </div>

              <h2 className="mt-4 text-[clamp(1.625rem,1.25rem+1.6vw,2.5rem)] font-bold leading-[1.24] text-[var(--zf-text)]">
                ใช้โค้ด{" "}
                <span className="text-[var(--zf-orange-text)]">{PROMO_CODE}</span>{" "}
                ซื้อขายขาดตลอดชีพ{" "}
                <span className="text-[var(--zf-orange-text)]">{lifePromoPrice}</span>{" "}
                จ่ายครั้งเดียวจบ
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--zf-text-2)]">
                ไม่มีค่าบริการรายเดือน อัปเดตเวอร์ชันใหม่ฟรีตลอดชีพ รองรับทั้ง{" "}
                <strong className="font-semibold text-[var(--zf-text)]">คอม Windows</strong> และ{" "}
                <strong className="font-semibold text-[var(--zf-text)]">แอปมือถือ Android</strong>{" "}
                กดสมัครจากปุ่มด้านล่าง ระบบใส่โค้ดส่วนลดให้อัตโนมัติทันทีบนหน้าชำระเงิน
              </p>

              {/* Device switcher */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div role="group" aria-label="เลือกอุปกรณ์รับสิทธิ์โค้ดส่วนลด" className="zf-segment">
                  <button
                    type="button"
                    aria-pressed={productTab === "desktop"}
                    onClick={() => setProductTab("desktop")}
                  >
                    คอม Windows
                  </button>
                  <button
                    type="button"
                    aria-pressed={productTab === "mobile"}
                    onClick={() => setProductTab("mobile")}
                  >
                    มือถือ Android
                  </button>
                </div>
                <span className="text-xs text-[var(--zf-text-3)]">คีย์คอมและคีย์มือถือแยกกัน</span>
              </div>

              {/* Two highlighted price cards: Lifetime leads */}
              <div className="mt-5 grid gap-3.5 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)]">
                <div className="zf-card-featured rounded-2xl border-2 border-[var(--zf-orange)] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-base font-bold text-[var(--zf-text)]">ขายขาด (ตลอดชีพ)</span>
                    <span className="rounded-full bg-[var(--zf-orange)] px-2.5 py-0.5 text-xs font-bold text-[#17120d]">
                      คุ้มที่สุด · แนะนำ
                    </span>
                  </div>
                  <p className="mt-2.5 flex flex-wrap items-baseline gap-2.5">
                    <span className="text-4xl font-extrabold tabular-nums text-[var(--zf-orange-text)]">
                      {lifePromoPrice}
                    </span>
                    <span className="text-base text-[var(--zf-text-2)]">
                      จาก <s>฿999</s>
                    </span>
                    <span className="rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2 py-0.5 text-xs font-bold text-[var(--zf-orange-text)]">
                      ประหยัด ฿100
                    </span>
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--zf-text-2)]">
                    <li className="flex items-start gap-2">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--zf-orange-text)]" />
                      <span><strong className="font-semibold text-[var(--zf-text)]">จ่ายครั้งเดียวจบ</strong> ไม่มีรายเดือนอีกต่อไป</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--zf-orange-text)]" />
                      <span>อัปเดตเวอร์ชันใหม่และฟีเจอร์ใหม่ฟรีตลอดชีพ</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--zf-orange-text)]" />
                      <span>เพิ่มจากแพ็ก 6 เดือนแค่ ฿209 ใช้ได้ตลอดไป</span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[var(--zf-line-strong)] bg-[var(--zf-surface)] p-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[var(--zf-text)]">แพ็ก 3 เดือน</span>
                      <span className="rounded-full border border-[var(--zf-line-strong)] bg-[var(--zf-surface-2)] px-2.5 py-0.5 text-xs font-semibold text-[var(--zf-text-2)]">
                        เริ่มลอง 90 วัน
                      </span>
                    </div>
                    <p className="mt-2.5 flex items-baseline gap-2">
                      <span className="text-3xl font-extrabold tabular-nums text-[var(--zf-text)]">
                        ฿290
                      </span>
                      <span className="text-sm text-[var(--zf-text-2)]">
                        จาก <s>฿390</s>
                      </span>
                    </p>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--zf-text-2)]">
                    จ่ายเท่าแพ็ก 1 เดือน ใช้ยาว 90 วัน (เฉลี่ย ฿97/เดือน) ครบทุกฟีเจอร์
                  </p>
                </div>
              </div>

              {/* Coupon code copy bar */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-[var(--zf-orange-line)] bg-[var(--zf-surface)] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-semibold text-[var(--zf-text-2)]">โค้ดส่วนลดลูกค้าใหม่:</span>
                  <code className="rounded-lg border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2.5 py-1 font-mono text-base font-bold tracking-wider text-[var(--zf-orange-text)]">
                    {PROMO_CODE}
                  </code>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="zf-ghost-btn inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] px-3.5 text-sm font-semibold"
                >
                  <Icon name={copied ? "check" : "copy"} className="h-4 w-4" />
                  <span aria-live="polite">{copied ? "คัดลอกแล้ว" : "คัดลอกโค้ด"}</span>
                </button>
              </div>

              {/* Direct checkout buttons: Lifetime leads */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`${SHOP_URL}/buy?plan=${planLife}&promo=${PROMO_CODE}`}
                  rel="noopener noreferrer"
                  className="zf-btn zf-glow-btn flex-1"
                >
                  ซื้อขายขาดตลอดชีพ {lifePromoPrice} (ลดแล้ว)
                </a>
                <a
                  href={`${SHOP_URL}/buy?plan=${plan3m}&promo=${PROMO_CODE}`}
                  rel="noopener noreferrer"
                  className="zf-btn zf-ghost-btn sm:w-auto"
                >
                  สมัคร 3 เดือน ฿290
                </a>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--zf-text-2)]">
                <span>ชำระผ่าน QR พร้อมเพย์หรือบัตร · รับ License Key บนหน้าจอทันที</span>
                <a href="#pricing" className="font-semibold text-[var(--zf-orange-text)] underline underline-offset-4">
                  เปรียบเทียบทุกแพ็กเกจ ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen poster lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="โปสเตอร์โปรเด็ด ZenFlowAI โค้ดส่วนลด ZFA100"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            ref={lightboxRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-2xl flex-col rounded-3xl border border-[var(--zf-orange-line)] bg-[var(--zf-surface)] p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-base font-bold text-[var(--zf-text)]">
                  โปรเด็ด ZenFlowAI · โค้ด {PROMO_CODE} ลดทันที ฿100
                </p>
                <p className="text-xs text-[var(--zf-text-2)]">
                  แพ็ก 3 เดือนเหลือ ฿290 หรือขายขาดเหลือ {lifePromoPrice} ({PROMO_END_LABEL})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="ปิดหน้าต่างโปสเตอร์โปรโมชั่น"
                className="zf-ghost-btn inline-flex h-10 w-10 items-center justify-center rounded-full"
              >
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto rounded-2xl border border-[var(--zf-line)]">
              <Image
                src={assetUrl("/showcase/promo-zfa100.jpg")}
                alt="โปสเตอร์โปรพิเศษรับปีใหม่ 2027 ZenFlowAI โค้ดลูกค้าใหม่ ZFA100 ลดทันที ฿100 ใช้ได้ถึง 31 ม.ค. 2570"
                width={1024}
                height={1024}
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={`${SHOP_URL}/buy?plan=${planLife}&promo=${PROMO_CODE}`}
                rel="noopener noreferrer"
                className="zf-btn zf-glow-btn flex-1"
              >
                ซื้อขายขาดตลอดชีพ {lifePromoPrice} ({productTab === "mobile" ? "Android" : "Windows"})
              </a>
              <a
                href={`${SHOP_URL}/buy?plan=${plan3m}&promo=${PROMO_CODE}`}
                rel="noopener noreferrer"
                className="zf-btn zf-ghost-btn sm:w-auto"
              >
                สมัคร 3 เดือน ฿290 ({productTab === "mobile" ? "Android" : "Windows"})
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
